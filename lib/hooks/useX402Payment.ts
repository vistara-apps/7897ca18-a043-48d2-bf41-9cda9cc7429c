import { useState, useCallback, useEffect } from 'react';
import { useAccount } from 'wagmi';
import { 
  useX402Client, 
  X402PaymentProcessor, 
  X402PaymentResponse, 
  X402PaymentStatus,
  formatUSDCAmount,
  paymentEventEmitter,
  PaymentEvent
} from '../x402';

export interface UseX402PaymentReturn {
  // Payment functions
  processAgentLaunchPayment: (recipientAddress: string, agentId: string) => Promise<X402PaymentResponse>;
  processStakingPayment: (recipientAddress: string, userId: string) => Promise<X402PaymentResponse>;
  checkPaymentStatus: (transactionHash: string) => Promise<X402PaymentStatus>;
  getUSDCBalance: () => Promise<number>;
  
  // State
  isProcessing: boolean;
  lastPaymentResult: X402PaymentResponse | null;
  usdcBalance: number;
  isReady: boolean;
  error: string | null;
  
  // Utilities
  formatAmount: (amount: number) => string;
  clearError: () => void;
}

export function useX402Payment(): UseX402PaymentReturn {
  const { address } = useAccount();
  const { createClient, isReady: clientReady } = useX402Client();
  
  const [isProcessing, setIsProcessing] = useState(false);
  const [lastPaymentResult, setLastPaymentResult] = useState<X402PaymentResponse | null>(null);
  const [usdcBalance, setUsdcBalance] = useState(0);
  const [error, setError] = useState<string | null>(null);

  // Initialize payment processor
  const getProcessor = useCallback(() => {
    if (!clientReady) {
      throw new Error('Wallet client not ready');
    }
    const client = createClient();
    return new X402PaymentProcessor(client);
  }, [createClient, clientReady]);

  // Process agent launch payment
  const processAgentLaunchPayment = useCallback(async (
    recipientAddress: string, 
    agentId: string
  ): Promise<X402PaymentResponse> => {
    setIsProcessing(true);
    setError(null);
    
    try {
      const processor = getProcessor();
      
      // Emit payment initiated event
      paymentEventEmitter.emit({
        type: 'payment_initiated',
        paymentId: `agent_launch_${agentId}_${Date.now()}`,
        amount: 5, // $5 USD
        timestamp: Date.now(),
        metadata: { agentId, type: 'agent_launch' }
      });
      
      const result = await processor.processAgentLaunchPayment(recipientAddress, agentId);
      setLastPaymentResult(result);
      
      if (result.success && result.transactionHash) {
        // Emit payment confirmed event
        paymentEventEmitter.emit({
          type: 'payment_confirmed',
          paymentId: result.paymentId || `agent_launch_${agentId}_${Date.now()}`,
          transactionHash: result.transactionHash,
          amount: 5,
          timestamp: Date.now(),
          metadata: { agentId, type: 'agent_launch' }
        });
      } else {
        // Emit payment failed event
        paymentEventEmitter.emit({
          type: 'payment_failed',
          paymentId: `agent_launch_${agentId}_${Date.now()}`,
          amount: 5,
          timestamp: Date.now(),
          metadata: { agentId, type: 'agent_launch', error: result.error }
        });
        setError(result.error || 'Payment failed');
      }
      
      return result;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Payment failed';
      setError(errorMessage);
      
      const failedResult: X402PaymentResponse = {
        success: false,
        error: errorMessage
      };
      
      setLastPaymentResult(failedResult);
      return failedResult;
    } finally {
      setIsProcessing(false);
    }
  }, [getProcessor]);

  // Process staking payment
  const processStakingPayment = useCallback(async (
    recipientAddress: string, 
    userId: string
  ): Promise<X402PaymentResponse> => {
    setIsProcessing(true);
    setError(null);
    
    try {
      const processor = getProcessor();
      
      // Emit payment initiated event
      paymentEventEmitter.emit({
        type: 'payment_initiated',
        paymentId: `staking_${userId}_${Date.now()}`,
        amount: 20, // $20 USD
        timestamp: Date.now(),
        metadata: { userId, type: 'staking' }
      });
      
      const result = await processor.processStakingPayment(recipientAddress, userId);
      setLastPaymentResult(result);
      
      if (result.success && result.transactionHash) {
        // Emit payment confirmed event
        paymentEventEmitter.emit({
          type: 'payment_confirmed',
          paymentId: result.paymentId || `staking_${userId}_${Date.now()}`,
          transactionHash: result.transactionHash,
          amount: 20,
          timestamp: Date.now(),
          metadata: { userId, type: 'staking' }
        });
      } else {
        // Emit payment failed event
        paymentEventEmitter.emit({
          type: 'payment_failed',
          paymentId: `staking_${userId}_${Date.now()}`,
          amount: 20,
          timestamp: Date.now(),
          metadata: { userId, type: 'staking', error: result.error }
        });
        setError(result.error || 'Payment failed');
      }
      
      return result;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Payment failed';
      setError(errorMessage);
      
      const failedResult: X402PaymentResponse = {
        success: false,
        error: errorMessage
      };
      
      setLastPaymentResult(failedResult);
      return failedResult;
    } finally {
      setIsProcessing(false);
    }
  }, [getProcessor]);

  // Check payment status
  const checkPaymentStatus = useCallback(async (
    transactionHash: string
  ): Promise<X402PaymentStatus> => {
    try {
      const processor = getProcessor();
      return await processor.checkPaymentStatus(transactionHash);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Status check failed';
      setError(errorMessage);
      return {
        status: 'failed',
        error: errorMessage
      };
    }
  }, [getProcessor]);

  // Get USDC balance
  const getUSDCBalance = useCallback(async (): Promise<number> => {
    if (!address || !clientReady) {
      return 0;
    }
    
    try {
      const processor = getProcessor();
      const balance = await processor.getUSDCBalance(address);
      setUsdcBalance(balance);
      return balance;
    } catch (err) {
      console.error('Failed to get USDC balance:', err);
      return 0;
    }
  }, [address, clientReady, getProcessor]);

  // Format amount utility
  const formatAmount = useCallback((amount: number): string => {
    return formatUSDCAmount(amount);
  }, []);

  // Clear error
  const clearError = useCallback(() => {
    setError(null);
  }, []);

  // Load USDC balance on mount and when address changes
  useEffect(() => {
    if (address && clientReady) {
      getUSDCBalance();
    }
  }, [address, clientReady, getUSDCBalance]);

  // Listen to payment events for balance updates
  useEffect(() => {
    const handlePaymentConfirmed = (event: PaymentEvent) => {
      if (event.type === 'payment_confirmed') {
        // Refresh balance after successful payment
        setTimeout(() => {
          getUSDCBalance();
        }, 2000); // Wait 2 seconds for blockchain confirmation
      }
    };

    paymentEventEmitter.on('payment_confirmed', handlePaymentConfirmed);
    
    return () => {
      paymentEventEmitter.off('payment_confirmed', handlePaymentConfirmed);
    };
  }, [getUSDCBalance]);

  return {
    // Payment functions
    processAgentLaunchPayment,
    processStakingPayment,
    checkPaymentStatus,
    getUSDCBalance,
    
    // State
    isProcessing,
    lastPaymentResult,
    usdcBalance,
    isReady: clientReady,
    error,
    
    // Utilities
    formatAmount,
    clearError,
  };
}
