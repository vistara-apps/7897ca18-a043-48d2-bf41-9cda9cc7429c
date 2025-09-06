import { useState, useEffect, useCallback } from 'react';
import { useWalletClient } from 'wagmi';
import { 
  createX402Processor, 
  X402PaymentProcessor, 
  X402PaymentResponse, 
  PaymentStatus,
  X402_EVENTS 
} from '@/lib/x402';

export interface UseX402PaymentReturn {
  // Payment functions
  processAgentLaunchPayment: (recipientAddress: string, agentId: string) => Promise<X402PaymentResponse>;
  processStakingPayment: (recipientAddress: string, userId: string) => Promise<X402PaymentResponse>;
  checkPaymentStatus: (transactionHash: string) => Promise<PaymentStatus>;
  getUSDCBalance: () => Promise<number>;
  
  // State
  isProcessing: boolean;
  usdcBalance: number;
  isReady: boolean;
  error: string | null;
  lastPaymentResult: X402PaymentResponse | null;
  
  // Utilities
  formatAmount: (amount: number) => string;
  refreshBalance: () => Promise<void>;
}

export function useX402Payment(): UseX402PaymentReturn {
  const { data: walletClient } = useWalletClient();
  const [processor, setProcessor] = useState<X402PaymentProcessor | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [usdcBalance, setUsdcBalance] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [lastPaymentResult, setLastPaymentResult] = useState<X402PaymentResponse | null>(null);

  // Initialize processor when wallet client is available
  useEffect(() => {
    if (walletClient) {
      const newProcessor = createX402Processor(walletClient);
      setProcessor(newProcessor);
      setError(null);
    } else {
      setProcessor(null);
      setError('Wallet not connected');
    }
  }, [walletClient]);

  // Load initial balance when processor is ready
  useEffect(() => {
    if (processor) {
      refreshBalance();
    }
  }, [processor]);

  // Set up event listeners for payment events
  useEffect(() => {
    const handlePaymentSuccess = (event: CustomEvent) => {
      console.log('Payment successful:', event.detail);
      refreshBalance(); // Refresh balance after successful payment
    };

    const handlePaymentError = (event: CustomEvent) => {
      console.error('Payment error:', event.detail);
      setError(event.detail.error);
    };

    const handleBalanceUpdate = (event: CustomEvent) => {
      console.log('Balance updated:', event.detail);
      setUsdcBalance(event.detail.balance);
    };

    // Add event listeners
    window.addEventListener(X402_EVENTS.PAYMENT_SUCCESS, handlePaymentSuccess as EventListener);
    window.addEventListener(X402_EVENTS.PAYMENT_ERROR, handlePaymentError as EventListener);
    window.addEventListener(X402_EVENTS.BALANCE_UPDATE, handleBalanceUpdate as EventListener);

    // Cleanup
    return () => {
      window.removeEventListener(X402_EVENTS.PAYMENT_SUCCESS, handlePaymentSuccess as EventListener);
      window.removeEventListener(X402_EVENTS.PAYMENT_ERROR, handlePaymentError as EventListener);
      window.removeEventListener(X402_EVENTS.BALANCE_UPDATE, handleBalanceUpdate as EventListener);
    };
  }, []);

  // Refresh USDC balance
  const refreshBalance = useCallback(async () => {
    if (!processor) return;

    try {
      const balance = await processor.getUSDCBalance();
      setUsdcBalance(balance);
      setError(null);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to fetch balance';
      setError(errorMessage);
      console.error('Error refreshing balance:', err);
    }
  }, [processor]);

  // Process agent launch payment
  const processAgentLaunchPayment = useCallback(async (
    recipientAddress: string,
    agentId: string
  ): Promise<X402PaymentResponse> => {
    if (!processor) {
      const error = { success: false, error: 'Payment processor not initialized' };
      setLastPaymentResult(error);
      return error;
    }

    setIsProcessing(true);
    setError(null);

    try {
      const result = await processor.processAgentLaunchPayment(recipientAddress, agentId);
      setLastPaymentResult(result);
      
      if (result.success) {
        // Refresh balance after successful payment
        await refreshBalance();
      } else {
        setError(result.error || 'Payment failed');
      }
      
      return result;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Payment processing failed';
      const error = { success: false, error: errorMessage };
      setLastPaymentResult(error);
      setError(errorMessage);
      return error;
    } finally {
      setIsProcessing(false);
    }
  }, [processor, refreshBalance]);

  // Process staking payment
  const processStakingPayment = useCallback(async (
    recipientAddress: string,
    userId: string
  ): Promise<X402PaymentResponse> => {
    if (!processor) {
      const error = { success: false, error: 'Payment processor not initialized' };
      setLastPaymentResult(error);
      return error;
    }

    setIsProcessing(true);
    setError(null);

    try {
      const result = await processor.processStakingPayment(recipientAddress, userId);
      setLastPaymentResult(result);
      
      if (result.success) {
        // Refresh balance after successful payment
        await refreshBalance();
      } else {
        setError(result.error || 'Payment failed');
      }
      
      return result;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Payment processing failed';
      const error = { success: false, error: errorMessage };
      setLastPaymentResult(error);
      setError(errorMessage);
      return error;
    } finally {
      setIsProcessing(false);
    }
  }, [processor, refreshBalance]);

  // Check payment status
  const checkPaymentStatus = useCallback(async (transactionHash: string): Promise<PaymentStatus> => {
    if (!processor) {
      throw new Error('Payment processor not initialized');
    }

    return processor.checkPaymentStatus(transactionHash);
  }, [processor]);

  // Get USDC balance
  const getUSDCBalance = useCallback(async (): Promise<number> => {
    if (!processor) {
      throw new Error('Payment processor not initialized');
    }

    const balance = await processor.getUSDCBalance();
    setUsdcBalance(balance);
    return balance;
  }, [processor]);

  // Format amount for display
  const formatAmount = useCallback((amount: number): string => {
    if (!processor) return '0.00';
    return processor.formatAmount(amount);
  }, [processor]);

  return {
    // Payment functions
    processAgentLaunchPayment,
    processStakingPayment,
    checkPaymentStatus,
    getUSDCBalance,
    
    // State
    isProcessing,
    usdcBalance,
    isReady: !!processor && !!walletClient,
    error,
    lastPaymentResult,
    
    // Utilities
    formatAmount,
    refreshBalance,
  };
}
