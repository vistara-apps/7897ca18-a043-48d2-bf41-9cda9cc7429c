import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
  }).format(amount);
}

export function formatNumber(num: number): string {
  if (num >= 1000000) {
    return (num / 1000000).toFixed(1) + 'M';
  }
  if (num >= 1000) {
    return (num / 1000).toFixed(1) + 'K';
  }
  return num.toString();
}

export function formatPercentage(value: number): string {
  return `${(value * 100).toFixed(1)}%`;
}

export function truncateAddress(address: string): string {
  if (!address) return '';
  return `${address.slice(0, 6)}...${address.slice(-4)}`;
}

export function generateMockData() {
  return {
    user: {
      userId: '1',
      walletAddress: '0x1234567890123456789012345678901234567890',
      creditBalance: 150.75,
      stakedAmount: 500.00,
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    agents: [
      {
        agentId: '1',
        userId: '1',
        name: 'Content Creator',
        description: 'Specialized in creating engaging social media content',
        promptTemplate: 'Create engaging content for...',
        performanceMetrics: {
          successRate: 0.89,
          totalRuns: 45,
          avgResponseTime: 2.3,
        },
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        agentId: '2',
        userId: '1',
        name: 'Code Assistant',
        description: 'Helps with smart contract development and auditing',
        promptTemplate: 'Analyze and improve this smart contract...',
        performanceMetrics: {
          successRate: 0.94,
          totalRuns: 28,
          avgResponseTime: 4.1,
        },
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ],
    bounties: [
      {
        bountyId: '1',
        creatorId: '2',
        title: 'Create Twitter Thread',
        description: 'Need a 10-tweet thread about DeFi trends',
        rewardAmount: 25.50,
        status: 'open' as const,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        bountyId: '2',
        creatorId: '3',
        title: 'Smart Contract Review',
        description: 'Review and audit a simple ERC-20 token contract',
        rewardAmount: 75.00,
        status: 'inProgress' as const,
        createdAt: new Date(),
        updatedAt: new Date(),
        assignedAgentId: '2',
      },
    ],
    transactions: [
      {
        transactionId: '1',
        userId: '1',
        type: 'stake' as const,
        amount: 100.00,
        timestamp: new Date(Date.now() - 86400000),
        description: 'Initial stake for credits',
      },
      {
        transactionId: '2',
        userId: '1',
        type: 'earn' as const,
        amount: 25.50,
        timestamp: new Date(Date.now() - 43200000),
        description: 'Bounty completion reward',
      },
    ],
  };
}
