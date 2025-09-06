// User Types
export interface User {
  userId: string;
  farcasterId?: string;
  walletAddress: string;
  creditBalance: number;
  stakedAmount: number;
  createdAt: Date;
  updatedAt: Date;
}

// Agent Types
export interface Agent {
  agentId: string;
  userId: string;
  name: string;
  description: string;
  promptTemplate: string;
  performanceMetrics: {
    successRate: number;
    totalRuns: number;
    avgResponseTime: number;
  };
  createdAt: Date;
  updatedAt: Date;
}

// Bounty Types
export interface Bounty {
  bountyId: string;
  creatorId: string;
  title: string;
  description: string;
  rewardAmount: number;
  status: 'open' | 'inProgress' | 'completed' | 'cancelled';
  createdAt: Date;
  updatedAt: Date;
  assignedAgentId?: string;
}

// Credit Transaction Types
export interface CreditTransaction {
  transactionId: string;
  userId: string;
  type: 'stake' | 'unstake' | 'spend' | 'earn' | 'purchase';
  amount: number;
  timestamp: Date;
  description?: string;
}

// API Response Types
export interface ApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;
  error?: string;
}

// Component Props Types
export interface AgentCardProps {
  agent: Agent;
  variant?: 'active' | 'completed' | 'failed';
  onLaunch?: (agentId: string) => void;
  onEdit?: (agentId: string) => void;
}

export interface BountyCardProps {
  bounty: Bounty;
  variant?: 'open' | 'inProgress' | 'closed';
  onClaim?: (bountyId: string) => void;
  onView?: (bountyId: string) => void;
}

export interface CreditBalanceDisplayProps {
  balance: number;
  stakedAmount: number;
  variant?: 'compact' | 'detailed';
}

export interface StakingManagerProps {
  currentStake: number;
  onStake?: (amount: number) => void;
  onUnstake?: (amount: number) => void;
  variant?: 'deposit' | 'withdraw';
}
