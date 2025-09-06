'use client';

import { useX402Payment } from '@/hooks/useX402Payment';
import { RefreshCw, DollarSign, AlertCircle } from 'lucide-react';
import { useState } from 'react';

interface USDCBalanceDisplayProps {
  variant?: 'compact' | 'detailed';
  showRefresh?: boolean;
  className?: string;
}

export function USDCBalanceDisplay({ 
  variant = 'compact', 
  showRefresh = false,
  className = '' 
}: USDCBalanceDisplayProps) {
  const { 
    usdcBalance, 
    formatAmount, 
    refreshBalance, 
    isReady, 
    error,
    isProcessing 
  } = useX402Payment();
  
  const [isRefreshing, setIsRefreshing] = useState(false);

  const handleRefresh = async () => {
    setIsRefreshing(true);
    try {
      await refreshBalance();
    } finally {
      setIsRefreshing(false);
    }
  };

  if (variant === 'compact') {
    return (
      <div className={`flex items-center gap-2 ${className}`}>
        <div className="flex items-center gap-1">
          <DollarSign className="w-4 h-4 text-green-400" />
          <span className="text-white font-mono">
            {isReady ? `$${formatAmount(usdcBalance)}` : '---'}
          </span>
        </div>
        {showRefresh && (
          <button
            onClick={handleRefresh}
            disabled={!isReady || isRefreshing}
            className="p-1 hover:bg-white hover:bg-opacity-10 rounded transition-colors disabled:opacity-50"
            title="Refresh USDC balance"
          >
            <RefreshCw className={`w-3 h-3 text-white text-opacity-70 ${isRefreshing ? 'animate-spin' : ''}`} />
          </button>
        )}
      </div>
    );
  }

  return (
    <div className={`bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl border border-white border-opacity-10 p-6 ${className}`}>
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center">
            <DollarSign className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white">USDC Balance</h3>
            <p className="text-sm text-white text-opacity-70">Base Network</p>
          </div>
        </div>
        
        {showRefresh && (
          <button
            onClick={handleRefresh}
            disabled={!isReady || isRefreshing}
            className="p-2 hover:bg-white hover:bg-opacity-10 rounded-lg transition-colors disabled:opacity-50"
            title="Refresh balance"
          >
            <RefreshCw className={`w-4 h-4 text-white text-opacity-70 ${isRefreshing ? 'animate-spin' : ''}`} />
          </button>
        )}
      </div>

      <div className="space-y-4">
        {/* Balance Display */}
        <div className="text-center">
          <div className="text-3xl font-bold text-white font-mono">
            {isReady ? `$${formatAmount(usdcBalance)}` : '---'}
          </div>
          <div className="text-sm text-white text-opacity-50">
            USDC on Base
          </div>
        </div>

        {/* Connection Status */}
        <div className="flex items-center justify-center gap-2">
          {isReady ? (
            <>
              <div className="w-2 h-2 bg-green-400 rounded-full"></div>
              <span className="text-green-400 text-sm">Connected</span>
            </>
          ) : (
            <>
              <div className="w-2 h-2 bg-yellow-400 rounded-full animate-pulse"></div>
              <span className="text-yellow-400 text-sm">
                {error ? 'Connection Error' : 'Connecting...'}
              </span>
            </>
          )}
        </div>

        {/* Error Display */}
        {error && (
          <div className="p-3 bg-red-500 bg-opacity-10 border border-red-500 border-opacity-20 rounded-lg">
            <div className="flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-red-500" />
              <span className="text-red-500 text-sm">{error}</span>
            </div>
          </div>
        )}

        {/* Balance Warnings */}
        {isReady && usdcBalance < 5_000000 && (
          <div className="p-3 bg-yellow-500 bg-opacity-10 border border-yellow-500 border-opacity-20 rounded-lg">
            <div className="flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-yellow-500" />
              <div className="text-yellow-500 text-sm">
                <div className="font-medium">Low Balance</div>
                <div className="text-yellow-400 text-opacity-80">
                  You need at least $5 USDC to launch agents
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Payment Info */}
        <div className="space-y-2 text-xs text-white text-opacity-50">
          <div className="flex justify-between">
            <span>Agent Launch:</span>
            <span>$5.00 USDC</span>
          </div>
          <div className="flex justify-between">
            <span>Staking:</span>
            <span>$20.00 USDC</span>
          </div>
        </div>

        {/* Processing Indicator */}
        {isProcessing && (
          <div className="flex items-center justify-center gap-2 p-2 bg-blue-500 bg-opacity-10 rounded-lg">
            <div className="w-4 h-4 border-2 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
            <span className="text-blue-400 text-sm">Processing payment...</span>
          </div>
        )}
      </div>
    </div>
  );
}
