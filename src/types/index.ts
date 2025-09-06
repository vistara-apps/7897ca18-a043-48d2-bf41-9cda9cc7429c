// Core data model types based on the specification

export interface User {
  userId: string;
  farcasterId?: string;
  walletAddress: string;
  creditBalance: number;
  stakedAmount: number;
  createdAt: string;
  updatedAt: string;
}

export interface Agent {
  agentId: string;
  userId: string;
  name: string;
  description: string;
  promptTemplate: string;
  performanceMetrics: {
    successRate: number;
    totalRuns: number;
    averageExecutionTime: number;
    lastRunAt?: string;
  };
  createdAt: string;
  updatedAt: string;
}

export interface Bounty {
  bountyId: string;
  creatorId: string;
  title: string;
  description: string;
  rewardAmount: number;
  status: 'open' | 'inProgress' | 'completed' | 'cancelled';
  createdAt: string;
  updatedAt: string;
  assignedAgentId?: string;
  completedAt?: string;
  resultData?: any;
}

export interface CreditTransaction {
  transactionId: string;
  userId: string;
  type: 'purchase' | 'stake' | 'reward' | 'spend' | 'unstake';
  amount: number;
  timestamp: string;
  description?: string;
  relatedBountyId?: string;
  relatedAgentId?: string;
}

// UI Component variant types
export type AgentCardVariant = 'active' | 'completed' | 'failed';
export type BountyCardVariant = 'open' | 'inProgress' | 'closed';
export type CreditBalanceVariant = 'compact' | 'detailed';
export type StakingManagerVariant = 'deposit' | 'withdraw';
export type ButtonVariant = 'default' | 'destructive' | 'outline' | 'secondary' | 'ghost' | 'link';
export type InputVariant = 'default' | 'area';

// API Response types
export interface ApiResponse<T> {
  data?: T;
  error?: string;
  success: boolean;
}

// Wallet and transaction types
export interface WalletConnection {
  address: string;
  isConnected: boolean;
  chainId: number;
}

export interface TransactionRequest {
  to: string;
  value: string;
  data?: string;
  gasLimit?: string;
}

// Agent execution types
export interface AgentExecution {
  executionId: string;
  agentId: string;
  bountyId?: string;
  status: 'pending' | 'running' | 'completed' | 'failed';
  input: any;
  output?: any;
  error?: string;
  startedAt: string;
  completedAt?: string;
  creditsUsed: number;
}

// Farcaster Frame types
export interface FrameAction {
  type: 'launch_agent' | 'stake_credits' | 'claim_bounty';
  payload: any;
}

export interface FrameMetadata {
  title: string;
  image: string;
  buttons: Array<{
    label: string;
    action: string;
  }>;
}

// Form types
export interface CreateAgentForm {
  name: string;
  description: string;
  promptTemplate: string;
}

export interface CreateBountyForm {
  title: string;
  description: string;
  rewardAmount: number;
}

export interface StakeForm {
  amount: number;
  type: 'stake' | 'unstake';
}

// Analytics types
export interface UserAnalytics {
  totalCreditsSpent: number;
  totalCreditsEarned: number;
  agentSuccessRate: number;
  bountiesCompleted: number;
  bountiesCreated: number;
  stakingRewards: number;
}

export interface PlatformAnalytics {
  totalUsers: number;
  totalAgents: number;
  totalBounties: number;
  totalVolumeProcessed: number;
  averageSuccessRate: number;
}
