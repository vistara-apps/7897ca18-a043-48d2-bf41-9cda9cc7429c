import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || process.env.OPENROUTER_API_KEY,
  baseURL: "https://openrouter.ai/api/v1",
  dangerouslyAllowBrowser: true,
});

export async function generateAgentResponse(prompt: string, context?: string) {
  try {
    const completion = await openai.chat.completions.create({
      model: 'google/gemini-2.0-flash-001',
      messages: [
        {
          role: 'system',
          content: context || 'You are a helpful AI agent designed to complete on-chain tasks and bounties efficiently.',
        },
        {
          role: 'user',
          content: prompt,
        },
      ],
      max_tokens: 1000,
      temperature: 0.7,
    });

    return {
      success: true,
      response: completion.choices[0]?.message?.content || '',
      usage: completion.usage,
    };
  } catch (error) {
    console.error('OpenAI API error:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error occurred',
    };
  }
}

export async function optimizeAgentPrompt(originalPrompt: string, performanceData: any) {
  try {
    const completion = await openai.chat.completions.create({
      model: 'google/gemini-2.0-flash-001',
      messages: [
        {
          role: 'system',
          content: 'You are an AI prompt optimization expert. Analyze the given prompt and performance data to suggest improvements for better single-turn success rates.',
        },
        {
          role: 'user',
          content: `Original prompt: ${originalPrompt}\n\nPerformance data: ${JSON.stringify(performanceData)}\n\nPlease suggest an optimized version of this prompt that would improve success rates.`,
        },
      ],
      max_tokens: 800,
      temperature: 0.3,
    });

    return {
      success: true,
      optimizedPrompt: completion.choices[0]?.message?.content || '',
    };
  } catch (error) {
    console.error('Prompt optimization error:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Optimization failed',
    };
  }
}
