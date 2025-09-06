'use client';

import { useEffect, useState } from 'react';
import { RefreshCw, DollarSign, AlertCircle } from 'lucide-react';
import { useX402Payment } from '@/lib/hooks/useX402Payment';

interface USDCBalanceDisplayProps {
  variant?: 'compact' | 'detailed';
  showRefresh?: boolean;
  className?: string;
}

export function USDCBalanceDisplay({ 
  variant = 'detailed', 
  showRefresh = true,
  className = '' 
}: USDCBalanceDisplayProps) {
  const {
    usdcBalance,
    getUSDCBalance,
    formatAmount,
    isReady,
    error,
  } = useX402Payment();

  const [isRefreshing, setIsRefreshing] = useState(false);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);

  // Auto-refresh balance on mount
  useEffect(() => {
    if (isReady) {
      refreshBalance();
    }
  }, [isReady]);

  const refreshBalance = async () => {
    if (!isReady) return;
    
    setIsRefreshing(true);
    try {
      await getUSDCBalance();
      setLastUpdated(new Date());
    } catch (err) {
      console.error('Failed to refresh USDC balance:', err);
    } finally {
      setIsRefreshing(false);
    }
  };

  const formatLastUpdated = (date: Date) => {
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffSeconds = Math.floor(diffMs / 1000);
    const diffMinutes = Math.floor(diffSeconds / 60);
    
    if (diffSeconds < 60) {
      return 'Just now';
    } else if (diffMinutes < 60) {
      return `${diffMinutes}m ago`;
    } else {
      return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    }
  };

  if (variant === 'compact') {
    return (
      <div className={`metric-card ${className}`}>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center">
            <DollarSign className="w-5 h-5 text-white" />
          </div>
          <div className="flex-1">
            <p className="text-sm text-white text-opacity-70">USDC Balance</p>
            <div className="flex items-center gap-2">
              <p className="text-lg font-semibold text-white">
                {isReady ? `$${formatAmount(usdcBalance)}` : '---'}
              </p>
              {showRefresh && (
                <button
                  onClick={refreshBalance}
                  disabled={isRefreshing || !isReady}
                  className="text-white text-opacity-50 hover:text-white text-opacity-70 transition-colors disabled:opacity-30"
                  title="Refresh balance"
                >
                  <RefreshCw className={`w-3 h-3 ${isRefreshing ? 'animate-spin' : ''}`} />
                </button>
              )}
            </div>
          </div>
        </div>
        
        {error && (
          <div className="mt-2 flex items-center gap-1">
            <AlertCircle className="w-3 h-3 text-red-400" />
            <span className="text-xs text-red-400">Failed to load balance</span>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className={`bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl border border-white border-opacity-10 p-6 ${className}`}>
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center">
            <DollarSign className="w-6 h-6 text-white" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white">USDC Balance</h3>
            <p className="text-sm text-white text-opacity-70">Base Network</p>
          </div>
        </div>
        
        {showRefresh && (
          <button
            onClick={refreshBalance}
            disabled={isRefreshing || !isReady}
            className="p-2 text-white text-opacity-50 hover:text-white hover:text-opacity-70 transition-colors disabled:opacity-30 rounded-lg hover:bg-white hover:bg-opacity-5"
            title="Refresh balance"
          >
            <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : ''}`} />
          </button>
        )}
      </div>

      {/* Balance Display */}
      <div className="space-y-4">
        <div className="text-center">
          <div className="text-3xl font-bold text-white mb-1">
            {isReady ? `$${formatAmount(usdcBalance)}` : '---'}
          </div>
          <div className="text-sm text-white text-opacity-70">
            {isReady ? `${formatAmount(usdcBalance)} USDC` : 'Loading...'}
          </div>
        </div>

        {/* Status Indicators */}
        <div className="space-y-2">
          {!isReady && (
            <div className="flex items-center gap-2 text-sm text-yellow-400">
              <div className="w-2 h-2 bg-yellow-400 rounded-full animate-pulse"></div>
              <span>Connecting to wallet...</span>
            </div>
          )}
          
          {error && (
            <div className="flex items-center gap-2 text-sm text-red-400">
              <AlertCircle className="w-4 h-4" />
              <span>Failed to load balance</span>
            </div>
          )}
          
          {isReady && !error && (
            <div className="flex items-center gap-2 text-sm text-green-400">
              <div className="w-2 h-2 bg-green-400 rounded-full"></div>
              <span>Connected to Base</span>
            </div>
          )}
        </div>

        {/* Last Updated */}
        {lastUpdated && (
          <div className="text-xs text-white text-opacity-50 text-center">
            Last updated: {formatLastUpdated(lastUpdated)}
          </div>
        )}

        {/* Payment Info */}
        <div className="bg-black bg-opacity-20 rounded-lg p-3 space-y-2">
          <div className="text-xs text-white text-opacity-70 font-medium">Payment Options</div>
          <div className="space-y-1 text-xs">
            <div className="flex justify-between">
              <span className="text-white text-opacity-60">Agent Launch</span>
              <span className="text-white">$5.00 USDC</span>
            </div>
            <div className="flex justify-between">
              <span className="text-white text-opacity-60">Staking</span>
              <span className="text-white">$20.00 USDC</span>
            </div>
          </div>
        </div>

        {/* Low Balance Warning */}
        {isReady && usdcBalance < 5_000000 && (
          <div className="bg-yellow-500 bg-opacity-10 border border-yellow-500 border-opacity-20 rounded-lg p-3">
            <div className="flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-yellow-500" />
              <div className="text-sm">
                <div className="text-yellow-500 font-medium">Low Balance</div>
                <div className="text-yellow-400 text-opacity-80">
                  You need at least $5 USDC to launch an agent
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
