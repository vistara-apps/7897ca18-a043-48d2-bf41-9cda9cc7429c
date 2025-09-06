'use client';

import { useState, useEffect } from 'react';
import { X, CreditCard, Loader2, CheckCircle, AlertCircle, ExternalLink } from 'lucide-react';
import { useX402Payment } from '@/lib/hooks/useX402Payment';
import { X402PaymentResponse } from '@/lib/x402';

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  paymentType: 'agent_launch' | 'staking';
  agentId?: string;
  userId?: string;
  recipientAddress: string;
  onSuccess?: (result: X402PaymentResponse) => void;
  onError?: (error: string) => void;
}

export function PaymentModal({
  isOpen,
  onClose,
  paymentType,
  agentId,
  userId,
  recipientAddress,
  onSuccess,
  onError,
}: PaymentModalProps) {
  const {
    processAgentLaunchPayment,
    processStakingPayment,
    checkPaymentStatus,
    isProcessing,
    usdcBalance,
    formatAmount,
    error,
    clearError,
  } = useX402Payment();

  const [paymentStep, setPaymentStep] = useState<'confirm' | 'processing' | 'success' | 'error'>('confirm');
  const [transactionHash, setTransactionHash] = useState<string | null>(null);
  const [confirmations, setConfirmations] = useState(0);

  const paymentAmount = paymentType === 'agent_launch' ? 5 : 20;
  const paymentTitle = paymentType === 'agent_launch' ? 'Launch Agent' : 'Stake for Credits';
  const paymentDescription = paymentType === 'agent_launch' 
    ? 'Pay $5 USDC to launch your agent'
    : 'Stake $20 USDC to earn credits and better rates';

  // Reset modal state when opened
  useEffect(() => {
    if (isOpen) {
      setPaymentStep('confirm');
      setTransactionHash(null);
      setConfirmations(0);
      clearError();
    }
  }, [isOpen, clearError]);

  // Handle payment processing
  const handlePayment = async () => {
    if (!recipientAddress) {
      onError?.('Recipient address not provided');
      return;
    }

    setPaymentStep('processing');

    try {
      let result: X402PaymentResponse;

      if (paymentType === 'agent_launch' && agentId) {
        result = await processAgentLaunchPayment(recipientAddress, agentId);
      } else if (paymentType === 'staking' && userId) {
        result = await processStakingPayment(recipientAddress, userId);
      } else {
        throw new Error('Invalid payment parameters');
      }

      if (result.success && result.transactionHash) {
        setTransactionHash(result.transactionHash);
        setPaymentStep('success');
        onSuccess?.(result);
        
        // Start monitoring transaction confirmations
        monitorTransaction(result.transactionHash);
      } else {
        setPaymentStep('error');
        onError?.(result.error || 'Payment failed');
      }
    } catch (err) {
      setPaymentStep('error');
      const errorMessage = err instanceof Error ? err.message : 'Payment failed';
      onError?.(errorMessage);
    }
  };

  // Monitor transaction confirmations
  const monitorTransaction = async (txHash: string) => {
    const checkStatus = async () => {
      try {
        const status = await checkPaymentStatus(txHash);
        if (status.confirmations) {
          setConfirmations(status.confirmations);
        }
        
        if (status.status === 'confirmed') {
          // Transaction confirmed, stop monitoring
          return;
        } else if (status.status === 'failed') {
          setPaymentStep('error');
          onError?.(status.error || 'Transaction failed');
          return;
        }
        
        // Continue monitoring if still pending
        setTimeout(checkStatus, 3000);
      } catch (err) {
        console.error('Error checking transaction status:', err);
      }
    };

    checkStatus();
  };

  const handleClose = () => {
    if (!isProcessing) {
      onClose();
    }
  };

  const getExplorerUrl = (txHash: string) => {
    return `https://basescan.org/tx/${txHash}`;
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl border border-white border-opacity-10 max-w-md w-full">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-white border-opacity-10">
          <h2 className="text-xl font-semibold text-white">{paymentTitle}</h2>
          <button
            onClick={handleClose}
            disabled={isProcessing}
            className="text-white text-opacity-70 hover:text-white transition-colors disabled:opacity-50"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          {paymentStep === 'confirm' && (
            <div className="space-y-6">
              <div className="text-center space-y-2">
                <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center mx-auto">
                  <CreditCard className="w-8 h-8 text-white" />
                </div>
                <p className="text-white text-opacity-80">{paymentDescription}</p>
              </div>

              {/* Payment Details */}
              <div className="bg-black bg-opacity-20 rounded-lg p-4 space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-white text-opacity-70">Amount</span>
                  <span className="text-white font-semibold">${paymentAmount} USDC</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-white text-opacity-70">Your Balance</span>
                  <span className="text-white">{formatAmount(usdcBalance)} USDC</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-white text-opacity-70">Network</span>
                  <span className="text-white">Base</span>
                </div>
              </div>

              {/* Balance Warning */}
              {usdcBalance < paymentAmount * 1_000000 && (
                <div className="bg-yellow-500 bg-opacity-10 border border-yellow-500 border-opacity-20 rounded-lg p-3">
                  <div className="flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 text-yellow-500" />
                    <span className="text-yellow-500 text-sm">
                      Insufficient USDC balance. You need ${paymentAmount} USDC to complete this payment.
                    </span>
                  </div>
                </div>
              )}

              {/* Error Display */}
              {error && (
                <div className="bg-red-500 bg-opacity-10 border border-red-500 border-opacity-20 rounded-lg p-3">
                  <div className="flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 text-red-500" />
                    <span className="text-red-500 text-sm">{error}</span>
                  </div>
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex gap-3">
                <button
                  onClick={handleClose}
                  className="flex-1 px-4 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded-lg transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handlePayment}
                  disabled={usdcBalance < paymentAmount * 1_000000}
                  className="flex-1 px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white rounded-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Pay ${paymentAmount} USDC
                </button>
              </div>
            </div>
          )}

          {paymentStep === 'processing' && (
            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center mx-auto">
                <Loader2 className="w-8 h-8 text-white animate-spin" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-white mb-2">Processing Payment</h3>
                <p className="text-white text-opacity-70">
                  Please confirm the transaction in your wallet and wait for blockchain confirmation.
                </p>
              </div>
            </div>
          )}

          {paymentStep === 'success' && (
            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle className="w-8 h-8 text-white" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-white mb-2">Payment Successful!</h3>
                <p className="text-white text-opacity-70 mb-4">
                  Your payment has been processed successfully.
                </p>
                
                {transactionHash && (
                  <div className="bg-black bg-opacity-20 rounded-lg p-3 space-y-2">
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-white text-opacity-70">Transaction</span>
                      <a
                        href={getExplorerUrl(transactionHash)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-purple-400 hover:text-purple-300 flex items-center gap-1"
                      >
                        View on Explorer
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                    {confirmations > 0 && (
                      <div className="flex justify-between items-center text-sm">
                        <span className="text-white text-opacity-70">Confirmations</span>
                        <span className="text-green-400">{confirmations}</span>
                      </div>
                    )}
                  </div>
                )}
              </div>
              
              <button
                onClick={handleClose}
                className="w-full px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white rounded-lg transition-all"
              >
                Continue
              </button>
            </div>
          )}

          {paymentStep === 'error' && (
            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-red-500 rounded-full flex items-center justify-center mx-auto">
                <AlertCircle className="w-8 h-8 text-white" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-white mb-2">Payment Failed</h3>
                <p className="text-white text-opacity-70">
                  {error || 'An error occurred while processing your payment. Please try again.'}
                </p>
              </div>
              
              <div className="flex gap-3">
                <button
                  onClick={handleClose}
                  className="flex-1 px-4 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded-lg transition-colors"
                >
                  Close
                </button>
                <button
                  onClick={() => setPaymentStep('confirm')}
                  className="flex-1 px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white rounded-lg transition-all"
                >
                  Try Again
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
