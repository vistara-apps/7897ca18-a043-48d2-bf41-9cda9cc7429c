import { WalletClient } from 'viem';
import { base } from 'viem/chains';

// USDC contract address on Base
export const USDC_CONTRACT_ADDRESS = '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913';

// Payment amounts in USDC (6 decimals)
export const PAYMENT_AMOUNTS = {
  AGENT_LAUNCH: 5_000000, // $5 USDC
  STAKING: 20_000000, // $20 USDC
} as const;

export interface X402PaymentResponse {
  success: boolean;
  transactionHash?: string;
  error?: string;
  amount?: number;
  recipient?: string;
}

export interface PaymentStatus {
  status: 'pending' | 'confirmed' | 'failed';
  confirmations: number;
  transactionHash: string;
  blockNumber?: number;
}

export class X402PaymentProcessor {
  private walletClient: WalletClient;

  constructor(walletClient: WalletClient) {
    this.walletClient = walletClient;
  }

  /**
   * Process agent launch payment ($5 USDC)
   */
  async processAgentLaunchPayment(
    recipientAddress: string,
    agentId: string
  ): Promise<X402PaymentResponse> {
    return this.processPayment(
      recipientAddress,
      PAYMENT_AMOUNTS.AGENT_LAUNCH,
      'agent_launch',
      { agentId }
    );
  }

  /**
   * Process staking payment ($20 USDC)
   */
  async processStakingPayment(
    recipientAddress: string,
    userId: string
  ): Promise<X402PaymentResponse> {
    return this.processPayment(
      recipientAddress,
      PAYMENT_AMOUNTS.STAKING,
      'staking',
      { userId }
    );
  }

  /**
   * Core payment processing function
   */
  private async processPayment(
    recipientAddress: string,
    amount: number,
    paymentType: string,
    metadata: Record<string, any>
  ): Promise<X402PaymentResponse> {
    try {
      // Validate inputs
      if (!recipientAddress || !this.isValidAddress(recipientAddress)) {
        throw new Error('Invalid recipient address');
      }

      if (amount <= 0) {
        throw new Error('Invalid payment amount');
      }

      // Check wallet connection
      if (!this.walletClient.account) {
        throw new Error('Wallet not connected');
      }

      // Check USDC balance
      const balance = await this.getUSDCBalance();
      if (balance < amount) {
        throw new Error(`Insufficient USDC balance. Required: ${this.formatAmount(amount)}, Available: ${this.formatAmount(balance)}`);
      }

      // Prepare transaction data
      const transactionData = {
        to: USDC_CONTRACT_ADDRESS as `0x${string}`,
        data: this.encodeTransferData(recipientAddress, amount),
        value: 0n,
      };

      // Send transaction
      const hash = await this.walletClient.sendTransaction(transactionData);

      // Wait for confirmation
      const receipt = await this.walletClient.waitForTransactionReceipt({ hash });

      if (receipt.status === 'success') {
        // Emit payment event
        this.emitPaymentEvent('payment_success', {
          transactionHash: hash,
          amount,
          recipient: recipientAddress,
          paymentType,
          metadata,
        });

        return {
          success: true,
          transactionHash: hash,
          amount,
          recipient: recipientAddress,
        };
      } else {
        throw new Error('Transaction failed');
      }
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';
      
      // Emit payment error event
      this.emitPaymentEvent('payment_error', {
        error: errorMessage,
        amount,
        recipient: recipientAddress,
        paymentType,
        metadata,
      });

      return {
        success: false,
        error: errorMessage,
        amount,
        recipient: recipientAddress,
      };
    }
  }

  /**
   * Get USDC balance for connected wallet
   */
  async getUSDCBalance(): Promise<number> {
    try {
      if (!this.walletClient.account) {
        throw new Error('Wallet not connected');
      }

      const data = this.encodeBalanceOfData(this.walletClient.account.address);
      
      const result = await this.walletClient.call({
        to: USDC_CONTRACT_ADDRESS as `0x${string}`,
        data,
      });

      if (!result.data) {
        throw new Error('Failed to fetch balance');
      }

      // Decode the result (uint256)
      const balance = BigInt(result.data);
      return Number(balance);
    } catch (error) {
      console.error('Error fetching USDC balance:', error);
      return 0;
    }
  }

  /**
   * Check payment status
   */
  async checkPaymentStatus(transactionHash: string): Promise<PaymentStatus> {
    try {
      const receipt = await this.walletClient.getTransactionReceipt({
        hash: transactionHash as `0x${string}`,
      });

      const currentBlock = await this.walletClient.getBlockNumber();
      const confirmations = Number(currentBlock - receipt.blockNumber);

      return {
        status: receipt.status === 'success' ? 'confirmed' : 'failed',
        confirmations,
        transactionHash,
        blockNumber: Number(receipt.blockNumber),
      };
    } catch (error) {
      return {
        status: 'pending',
        confirmations: 0,
        transactionHash,
      };
    }
  }

  /**
   * Format amount for display (convert from 6 decimals to readable format)
   */
  formatAmount(amount: number): string {
    return (amount / 1_000000).toFixed(2);
  }

  /**
   * Validate Ethereum address
   */
  private isValidAddress(address: string): boolean {
    return /^0x[a-fA-F0-9]{40}$/.test(address);
  }

  /**
   * Encode transfer function data for USDC contract
   */
  private encodeTransferData(to: string, amount: number): `0x${string}` {
    // transfer(address,uint256) function signature: 0xa9059cbb
    const functionSignature = '0xa9059cbb';
    
    // Pad address to 32 bytes (remove 0x prefix, pad left with zeros)
    const paddedAddress = to.slice(2).padStart(64, '0');
    
    // Convert amount to hex and pad to 32 bytes
    const paddedAmount = amount.toString(16).padStart(64, '0');
    
    return `${functionSignature}${paddedAddress}${paddedAmount}` as `0x${string}`;
  }

  /**
   * Encode balanceOf function data for USDC contract
   */
  private encodeBalanceOfData(address: string): `0x${string}` {
    // balanceOf(address) function signature: 0x70a08231
    const functionSignature = '0x70a08231';
    
    // Pad address to 32 bytes (remove 0x prefix, pad left with zeros)
    const paddedAddress = address.slice(2).padStart(64, '0');
    
    return `${functionSignature}${paddedAddress}` as `0x${string}`;
  }

  /**
   * Emit payment events for external listeners
   */
  private emitPaymentEvent(eventType: string, data: any) {
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent(`x402_${eventType}`, { detail: data }));
    }
  }
}

/**
 * Create X402 payment processor instance
 */
export function createX402Processor(walletClient: WalletClient): X402PaymentProcessor {
  return new X402PaymentProcessor(walletClient);
}

/**
 * Payment event types for external listeners
 */
export const X402_EVENTS = {
  PAYMENT_SUCCESS: 'x402_payment_success',
  PAYMENT_ERROR: 'x402_payment_error',
  BALANCE_UPDATE: 'x402_balance_update',
} as const;
