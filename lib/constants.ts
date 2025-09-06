export const STAKING_RATES = {
  DIRECT_LAUNCH_FEE: 5.00,
  STAKE_FOR_CREDITS: 20.00,
  CREDIT_MULTIPLIER: 4, // $20 stake = 80 credits
  PLATFORM_FEE_PERCENTAGE: 0.05, // 5% platform fee
};

export const AGENT_TYPES = {
  CONTENT_CREATOR: 'content_creator',
  CODE_ASSISTANT: 'code_assistant',
  DATA_ANALYST: 'data_analyst',
  SOCIAL_MANAGER: 'social_manager',
} as const;

export const BOUNTY_CATEGORIES = {
  CONTENT: 'content',
  DEVELOPMENT: 'development',
  ANALYSIS: 'analysis',
  SOCIAL: 'social',
  OTHER: 'other',
} as const;

export const TRANSACTION_TYPES = {
  STAKE: 'stake',
  UNSTAKE: 'unstake',
  SPEND: 'spend',
  EARN: 'earn',
  PURCHASE: 'purchase',
} as const;

export const PERFORMANCE_THRESHOLDS = {
  EXCELLENT: 0.9,
  GOOD: 0.75,
  AVERAGE: 0.6,
  POOR: 0.4,
};

export const CHART_COLORS = {
  PRIMARY: '#8B5CF6',
  SECONDARY: '#06B6D4',
  SUCCESS: '#10B981',
  WARNING: '#F59E0B',
  ERROR: '#EF4444',
};
