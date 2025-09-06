'use client';

import { formatCurrency } from '@/lib/utils';
import { Coins, TrendingUp } from 'lucide-react';

interface CreditBalanceDisplayProps {
  balance: number;
  stakedAmount: number;
  variant?: 'compact' | 'detailed';
}

export function CreditBalanceDisplay({ 
  balance, 
  stakedAmount, 
  variant = 'detailed' 
}: CreditBalanceDisplayProps) {
  if (variant === 'compact') {
    return (
      <div className="glass-card p-4 flex items-center gap-3">
        <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
          <Coins className="w-5 h-5 text-white" />
        </div>
        <div>
          <p className="text-sm text-white text-opacity-70">Credits</p>
          <p className="text-lg font-semibold text-white">{formatCurrency(balance)}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="glass-card p-6 space-y-4">
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
          <Coins className="w-6 h-6 text-white" />
        </div>
        <div>
          <h3 className="text-lg font-semibold text-white">Credit Balance</h3>
          <p className="text-white text-opacity-70">Available for agent runs</p>
        </div>
      </div>
      
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1">
          <p className="text-sm text-white text-opacity-70">Available Credits</p>
          <p className="text-2xl font-bold text-white">{formatCurrency(balance)}</p>
        </div>
        <div className="space-y-1">
          <p className="text-sm text-white text-opacity-70">Staked Amount</p>
          <p className="text-2xl font-bold text-white">{formatCurrency(stakedAmount)}</p>
        </div>
      </div>
      
      <div className="flex items-center gap-2 text-sm text-green-400">
        <TrendingUp className="w-4 h-4" />
        <span>4.9% APY on staked amount</span>
      </div>
    </div>
  );
}
