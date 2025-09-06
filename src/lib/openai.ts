import OpenAI from 'openai';
import type { Agent, AgentExecution } from '@/types';

// Initialize OpenAI client
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export interface AgentExecutionRequest {
  agent: Agent;
  input: any;
  bountyId?: string;
  maxTokens?: number;
  temperature?: number;
}

export interface AgentExecutionResult {
  success: boolean;
  output?: any;
  error?: string;
  tokensUsed: number;
  executionTime: number;
}

export class AgentExecutor {
  private static instance: AgentExecutor;

  static getInstance(): AgentExecutor {
    if (!AgentExecutor.instance) {
      AgentExecutor.instance = new AgentExecutor();
    }
    return AgentExecutor.instance;
  }

  async executeAgent(request: AgentExecutionRequest): Promise<AgentExecutionResult> {
    const startTime = Date.now();
    
    try {
      // Prepare the prompt by combining the agent's template with the input
      const prompt = this.buildPrompt(request.agent, request.input);
      
      // Execute the OpenAI API call
      const completion = await openai.chat.completions.create({
        model: 'gpt-4',
        messages: [
          {
            role: 'system',
            content: request.agent.promptTemplate,
          },
          {
            role: 'user',
            content: typeof request.input === 'string' ? request.input : JSON.stringify(request.input),
          },
        ],
        max_tokens: request.maxTokens || 1000,
        temperature: request.temperature || 0.7,
      });

      const executionTime = Date.now() - startTime;
      const output = completion.choices[0]?.message?.content;
      const tokensUsed = completion.usage?.total_tokens || 0;

      if (!output) {
        return {
          success: false,
          error: 'No output generated from agent',
          tokensUsed,
          executionTime,
        };
      }

      // Try to parse JSON output if possible
      let parsedOutput;
      try {
        parsedOutput = JSON.parse(output);
      } catch {
        parsedOutput = output;
      }

      return {
        success: true,
        output: parsedOutput,
        tokensUsed,
        executionTime,
      };
    } catch (error: any) {
      const executionTime = Date.now() - startTime;
      
      return {
        success: false,
        error: error.message || 'Unknown error occurred during agent execution',
        tokensUsed: 0,
        executionTime,
      };
    }
  }

  private buildPrompt(agent: Agent, input: any): string {
    // Combine the agent's prompt template with the specific input
    let prompt = agent.promptTemplate;
    
    // Replace common placeholders in the prompt template
    if (typeof input === 'object') {
      Object.entries(input).forEach(([key, value]) => {
        prompt = prompt.replace(new RegExp(`{{${key}}}`, 'g'), String(value));
      });
    }
    
    return prompt;
  }

  async validatePromptTemplate(template: string): Promise<{ valid: boolean; error?: string }> {
    try {
      // Test the prompt template with a simple input
      const testCompletion = await openai.chat.completions.create({
        model: 'gpt-3.5-turbo',
        messages: [
          {
            role: 'system',
            content: template,
          },
          {
            role: 'user',
            content: 'Test input',
          },
        ],
        max_tokens: 50,
        temperature: 0.1,
      });

      if (testCompletion.choices[0]?.message?.content) {
        return { valid: true };
      } else {
        return { valid: false, error: 'Template did not generate valid output' };
      }
    } catch (error: any) {
      return { valid: false, error: error.message };
    }
  }

  async optimizePromptForSingleTurn(template: string, examples: any[]): Promise<string> {
    try {
      // Use OpenAI to help optimize the prompt for single-turn success
      const optimizationPrompt = `
        Optimize this AI agent prompt template for maximum single-turn success rate:
        
        Original Template:
        ${template}
        
        Example inputs/outputs:
        ${examples.map((ex, i) => `Example ${i + 1}: Input: ${JSON.stringify(ex.input)}, Expected: ${JSON.stringify(ex.output)}`).join('\n')}
        
        Please provide an optimized version that:
        1. Is more specific and clear
        2. Includes better instructions for handling edge cases
        3. Encourages complete responses in a single turn
        4. Maintains the original intent
        
        Return only the optimized prompt template.
      `;

      const completion = await openai.chat.completions.create({
        model: 'gpt-4',
        messages: [
          {
            role: 'user',
            content: optimizationPrompt,
          },
        ],
        max_tokens: 1500,
        temperature: 0.3,
      });

      return completion.choices[0]?.message?.content || template;
    } catch (error) {
      console.error('Error optimizing prompt:', error);
      return template;
    }
  }

  calculateCreditCost(tokensUsed: number, model: string = 'gpt-4'): number {
    // Credit cost calculation based on token usage
    // These rates are examples and should be adjusted based on actual costs
    const rates = {
      'gpt-4': 0.03, // per 1K tokens
      'gpt-3.5-turbo': 0.002, // per 1K tokens
    };

    const rate = rates[model as keyof typeof rates] || rates['gpt-4'];
    return Math.ceil((tokensUsed / 1000) * rate * 100); // Convert to credits (1 credit = $0.01)
  }

  async generateAgentSuggestions(taskDescription: string): Promise<string[]> {
    try {
      const prompt = `
        Based on this task description: "${taskDescription}"
        
        Generate 3 different AI agent prompt templates that could effectively complete this task.
        Each template should be optimized for single-turn execution and include:
        - Clear instructions
        - Expected output format
        - Error handling guidance
        
        Return as a JSON array of strings.
      `;

      const completion = await openai.chat.completions.create({
        model: 'gpt-4',
        messages: [
          {
            role: 'user',
            content: prompt,
          },
        ],
        max_tokens: 1500,
        temperature: 0.8,
      });

      const response = completion.choices[0]?.message?.content;
      if (response) {
        try {
          return JSON.parse(response);
        } catch {
          // If JSON parsing fails, return the response as a single suggestion
          return [response];
        }
      }

      return [];
    } catch (error) {
      console.error('Error generating agent suggestions:', error);
      return [];
    }
  }
}

// Utility functions for agent management
export const agentUtils = {
  // Estimate execution cost before running
  estimateExecutionCost(promptLength: number, inputLength: number, model: string = 'gpt-4'): number {
    const estimatedTokens = Math.ceil((promptLength + inputLength) / 4); // Rough token estimation
    return AgentExecutor.getInstance().calculateCreditCost(estimatedTokens, model);
  },

  // Validate input format for agent
  validateInput(input: any, expectedFormat?: string): { valid: boolean; error?: string } {
    if (!input) {
      return { valid: false, error: 'Input is required' };
    }

    // Add more specific validation based on expected format
    if (expectedFormat === 'json' && typeof input !== 'object') {
      return { valid: false, error: 'Input must be a valid JSON object' };
    }

    if (expectedFormat === 'string' && typeof input !== 'string') {
      return { valid: false, error: 'Input must be a string' };
    }

    return { valid: true };
  },

  // Extract key metrics from execution results
  analyzePerformance(executions: AgentExecution[]): {
    successRate: number;
    averageExecutionTime: number;
    averageTokensUsed: number;
    totalCreditsSpent: number;
  } {
    if (executions.length === 0) {
      return {
        successRate: 0,
        averageExecutionTime: 0,
        averageTokensUsed: 0,
        totalCreditsSpent: 0,
      };
    }

    const successful = executions.filter(e => e.status === 'completed');
    const successRate = (successful.length / executions.length) * 100;
    
    const totalExecutionTime = executions.reduce((sum, e) => {
      const start = new Date(e.startedAt).getTime();
      const end = e.completedAt ? new Date(e.completedAt).getTime() : start;
      return sum + (end - start);
    }, 0);
    
    const averageExecutionTime = totalExecutionTime / executions.length;
    const totalCreditsSpent = executions.reduce((sum, e) => sum + e.creditsUsed, 0);
    
    // Note: We don't have tokensUsed in AgentExecution type, so we'll estimate
    const averageTokensUsed = totalCreditsSpent / executions.length * 33; // Rough estimation

    return {
      successRate,
      averageExecutionTime,
      averageTokensUsed,
      totalCreditsSpent,
    };
  },
};

export default AgentExecutor;
