import { NextRequest, NextResponse } from 'next/server';
import { agentService } from '@/lib/supabase';
import { validationUtils, errorUtils } from '@/lib/utils';
import type { CreateAgentRequest } from '@/types';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('userId');
    const limit = parseInt(searchParams.get('limit') || '10');
    const offset = parseInt(searchParams.get('offset') || '0');

    if (!userId) {
      return NextResponse.json(
        { error: 'User ID is required' },
        { status: 400 }
      );
    }

    const agents = await agentService.getUserAgents(userId, limit, offset);
    
    return NextResponse.json({
      success: true,
      data: agents,
    });
  } catch (error) {
    console.error('Error fetching agents:', error);
    return NextResponse.json(
      { 
        success: false, 
        error: errorUtils.getErrorMessage(error) 
      },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body: CreateAgentRequest = await request.json();
    
    // Validate required fields
    if (!body.userId || !body.name || !body.promptTemplate) {
      return NextResponse.json(
        { error: 'Missing required fields: userId, name, promptTemplate' },
        { status: 400 }
      );
    }

    // Validate prompt template
    const promptValidation = validationUtils.isValidPromptTemplate(body.promptTemplate);
    if (!promptValidation.valid) {
      return NextResponse.json(
        { error: promptValidation.error },
        { status: 400 }
      );
    }

    // Create agent
    const agent = await agentService.createAgent({
      userId: body.userId,
      name: body.name.trim(),
      description: body.description?.trim() || '',
      promptTemplate: body.promptTemplate.trim(),
      performanceMetrics: {
        totalRuns: 0,
        successfulRuns: 0,
        failedRuns: 0,
        successRate: 0,
        averageExecutionTime: 0,
        totalCreditsEarned: 0,
        lastRunAt: null,
      },
    });

    return NextResponse.json({
      success: true,
      data: agent,
    }, { status: 201 });
  } catch (error) {
    console.error('Error creating agent:', error);
    return NextResponse.json(
      { 
        success: false, 
        error: errorUtils.getErrorMessage(error) 
      },
      { status: 500 }
    );
  }
}
