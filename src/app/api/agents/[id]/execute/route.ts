import { NextRequest, NextResponse } from 'next/server';
import { agentService, userService, creditTransactionService } from '@/lib/supabase';
import { AgentExecutor } from '@/lib/openai';
import { errorUtils, CONSTANTS } from '@/lib/utils';

export async function POST(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json();
    const { userId, input, bountyId } = body;

    if (!userId || !input) {
      return NextResponse.json(
        { error: 'Missing required fields: userId, input' },
        { status: 400 }
      );
    }

    // Get agent
    const agent = await agentService.getAgent(params.id);
    if (!agent) {
      return NextResponse.json(
        { error: 'Agent not found' },
        { status: 404 }
      );
    }

    // Check if user owns the agent
    if (agent.userId !== userId) {
      return NextResponse.json(
        { error: 'Unauthorized: You do not own this agent' },
        { status: 403 }
      );
    }

    // Get user and check credits
    const user = await userService.getUser(userId);
    if (!user) {
      return NextResponse.json(
        { error: 'User not found' },
        { status: 404 }
      );
    }

    const executionCost = CONSTANTS.CREDIT_COSTS.AGENT_LAUNCH;
    if (user.creditBalance < executionCost) {
      return NextResponse.json(
        { error: 'Insufficient credits' },
        { status: 400 }
      );
    }

    // Execute agent
    const executor = new AgentExecutor();
    const startTime = Date.now();
    
    try {
      const result = await executor.execute(agent, input);
      const executionTime = Date.now() - startTime;

      // Deduct credits
      await userService.updateUser(userId, {
        creditBalance: user.creditBalance - executionCost,
      });

      // Record credit transaction
      await creditTransactionService.createTransaction({
        userId,
        type: 'debit',
        amount: executionCost,
        description: `Agent execution: ${agent.name}`,
        relatedEntityId: agent.agentId,
        relatedEntityType: 'agent',
      });

      // Update agent performance metrics
      const newMetrics = {
        ...agent.performanceMetrics,
        totalRuns: agent.performanceMetrics.totalRuns + 1,
        successfulRuns: agent.performanceMetrics.successfulRuns + 1,
        averageExecutionTime: Math.round(
          (agent.performanceMetrics.averageExecutionTime * agent.performanceMetrics.totalRuns + executionTime) /
          (agent.performanceMetrics.totalRuns + 1)
        ),
        lastRunAt: new Date().toISOString(),
      };
      newMetrics.successRate = (newMetrics.successfulRuns / newMetrics.totalRuns) * 100;

      await agentService.updateAgent(params.id, {
        performanceMetrics: newMetrics,
      });

      return NextResponse.json({
        success: true,
        data: {
          result,
          executionTime,
          creditsUsed: executionCost,
          remainingCredits: user.creditBalance - executionCost,
        },
      });
    } catch (executionError) {
      // Update failed run metrics
      const newMetrics = {
        ...agent.performanceMetrics,
        totalRuns: agent.performanceMetrics.totalRuns + 1,
        failedRuns: agent.performanceMetrics.failedRuns + 1,
        lastRunAt: new Date().toISOString(),
      };
      newMetrics.successRate = (newMetrics.successfulRuns / newMetrics.totalRuns) * 100;

      await agentService.updateAgent(params.id, {
        performanceMetrics: newMetrics,
      });

      // Still deduct credits for failed execution
      await userService.updateUser(userId, {
        creditBalance: user.creditBalance - executionCost,
      });

      await creditTransactionService.createTransaction({
        userId,
        type: 'debit',
        amount: executionCost,
        description: `Agent execution (failed): ${agent.name}`,
        relatedEntityId: agent.agentId,
        relatedEntityType: 'agent',
      });

      throw executionError;
    }
  } catch (error) {
    console.error('Error executing agent:', error);
    return NextResponse.json(
      { 
        success: false, 
        error: errorUtils.getErrorMessage(error) 
      },
      { status: 500 }
    );
  }
}
