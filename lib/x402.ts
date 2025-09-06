import { X402Client } from 'x402-axios';
import { useWalletClient } from 'wagmi';
import { base } from 'wagmi/chains';

// X402 Payment Configuration
export const X402_CONFIG = {
  // USDC on Base contract address
  USDC_CONTRACT: '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913',
  // Payment amounts in USDC (6 decimals)
  AGENT_LAUNCH_COST: 5_000000, // $5 USDC
  STAKING_AMOUNT: 20_000000, // $20 USDC
  // Base chain configuration
  CHAIN_ID: base.id,
  RPC_URL: base.rpcUrls.default.http[0],
};

// X402 Payment Types
export interface X402PaymentRequest {
  amount: number;
  recipient: string;
  description: string;
  metadata?: Record<string, any>;
}

export interface X402PaymentResponse {
  success: boolean;
  transactionHash?: string;
  error?: string;
  paymentId?: string;
}

export interface X402PaymentStatus {
  status: 'pending' | 'confirmed' | 'failed';
  transactionHash?: string;
  confirmations?: number;
  error?: string;
}

// X402 Client Hook
export function useX402Client() {
  const { data: walletClient } = useWalletClient();

  const createClient = () => {
    if (!walletClient) {
      throw new Error('Wallet client not available');
    }

    return new X402Client({
      walletClient,
      chainId: X402_CONFIG.CHAIN_ID,
      tokenAddress: X402_CONFIG.USDC_CONTRACT,
    });
  };

  return { createClient, isReady: !!walletClient };
}

// Payment Processing Functions
export class X402PaymentProcessor {
  private client: X402Client;

  constructor(client: X402Client) {
    this.client = client;
  }

  async processAgentLaunchPayment(
    recipientAddress: string,
    agentId: string
  ): Promise<X402PaymentResponse> {
    try {
      const paymentRequest: X402PaymentRequest = {
        amount: X402_CONFIG.AGENT_LAUNCH_COST,
        recipient: recipientAddress,
        description: `Agent Launch Payment - ${agentId}`,
        metadata: {
          type: 'agent_launch',
          agentId,
          timestamp: Date.now(),
        },
      };

      const result = await this.client.pay(paymentRequest);

      return {
        success: true,
        transactionHash: result.transactionHash,
        paymentId: result.paymentId,
      };
    } catch (error) {
      console.error('Agent launch payment failed:', error);
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Payment failed',
      };
    }
  }

  async processStakingPayment(
    recipientAddress: string,
    userId: string
  ): Promise<X402PaymentResponse> {
    try {
      const paymentRequest: X402PaymentRequest = {
        amount: X402_CONFIG.STAKING_AMOUNT,
        recipient: recipientAddress,
        description: `Staking Payment - ${userId}`,
        metadata: {
          type: 'staking',
          userId,
          timestamp: Date.now(),
        },
      };

      const result = await this.client.pay(paymentRequest);

      return {
        success: true,
        transactionHash: result.transactionHash,
        paymentId: result.paymentId,
      };
    } catch (error) {
      console.error('Staking payment failed:', error);
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Payment failed',
      };
    }
  }

  async checkPaymentStatus(transactionHash: string): Promise<X402PaymentStatus> {
    try {
      const status = await this.client.getPaymentStatus(transactionHash);
      
      return {
        status: status.confirmed ? 'confirmed' : 'pending',
        transactionHash,
        confirmations: status.confirmations,
      };
    } catch (error) {
      console.error('Payment status check failed:', error);
      return {
        status: 'failed',
        error: error instanceof Error ? error.message : 'Status check failed',
      };
    }
  }

  async getUSDCBalance(address: string): Promise<number> {
    try {
      const balance = await this.client.getTokenBalance(address);
      return balance;
    } catch (error) {
      console.error('USDC balance check failed:', error);
      return 0;
    }
  }
}

// Utility Functions
export function formatUSDCAmount(amount: number): string {
  return (amount / 1_000000).toFixed(2);
}

export function parseUSDCAmount(amount: string): number {
  return Math.floor(parseFloat(amount) * 1_000000);
}

export function isValidPaymentAmount(amount: number): boolean {
  return amount > 0 && amount <= 1_000_000_000000; // Max 1M USDC
}

// Error Handling
export class X402PaymentError extends Error {
  constructor(
    message: string,
    public code?: string,
    public details?: any
  ) {
    super(message);
    this.name = 'X402PaymentError';
  }
}

// Payment Event Types
export interface PaymentEvent {
  type: 'payment_initiated' | 'payment_confirmed' | 'payment_failed';
  paymentId: string;
  transactionHash?: string;
  amount: number;
  timestamp: number;
  metadata?: Record<string, any>;
}

// Payment Event Emitter
export class PaymentEventEmitter {
  private listeners: Map<string, ((event: PaymentEvent) => void)[]> = new Map();

  on(eventType: string, callback: (event: PaymentEvent) => void) {
    if (!this.listeners.has(eventType)) {
      this.listeners.set(eventType, []);
    }
    this.listeners.get(eventType)!.push(callback);
  }

  emit(event: PaymentEvent) {
    const listeners = this.listeners.get(event.type) || [];
    listeners.forEach(callback => callback(event));
  }

  off(eventType: string, callback: (event: PaymentEvent) => void) {
    const listeners = this.listeners.get(eventType) || [];
    const index = listeners.indexOf(callback);
    if (index > -1) {
      listeners.splice(index, 1);
    }
  }
}

export const paymentEventEmitter = new PaymentEventEmitter();
