'use client';

import { useState } from 'react';
import { formatCurrency } from '@/lib/utils';
import { Coins, ArrowUp, ArrowDown } from 'lucide-react';
import { PrimaryButton } from './ui/PrimaryButton';
import { TextInput } from './ui/TextInput';

interface StakingManagerProps {
  currentStake: number;
  onStake?: (amount: number) => void;
  onUnstake?: (amount: number) => void;
  variant?: 'deposit' | 'withdraw';
}

export function StakingManager({ 
  currentStake, 
  onStake, 
  onUnstake, 
  variant = 'deposit' 
}: StakingManagerProps) {
  const [amount, setAmount] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleStake = async () => {
    const stakeAmount = parseFloat(amount);
    if (isNaN(stakeAmount) || stakeAmount <= 0) return;
    
    setIsLoading(true);
    try {
      await onStake?.(stakeAmount);
      setAmount('');
    } finally {
      setIsLoading(false);
    }
  };

  const handleUnstake = async () => {
    const unstakeAmount = parseFloat(amount);
    if (isNaN(unstakeAmount) || unstakeAmount <= 0 || unstakeAmount > currentStake) return;
    
    setIsLoading(true);
    try {
      await onUnstake?.(unstakeAmount);
      setAmount('');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="glass-card p-6 space-y-6">
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center">
          <Coins className="w-6 h-6 text-white" />
        </div>
        <div>
          <h3 className="text-lg font-semibold text-white">Staking Manager</h3>
          <p className="text-white text-opacity-70">Manage your staked credits</p>
        </div>
      </div>

      <div className="space-y-4">
        <div className="p-4 bg-white bg-opacity-5 rounded-lg">
          <p className="text-sm text-white text-opacity-70 mb-1">Currently Staked</p>
          <p className="text-2xl font-bold text-white">{formatCurrency(currentStake)}</p>
        </div>

        <TextInput
          label="Amount"
          placeholder="Enter amount to stake/unstake"
          value={amount}
          onChange={setAmount}
        />

        <div className="grid grid-cols-2 gap-3">
          <PrimaryButton
            onClick={handleStake}
            loading={isLoading}
            disabled={!amount || parseFloat(amount) <= 0}
            className="flex items-center justify-center gap-2"
          >
            <ArrowUp className="w-4 h-4" />
            Stake
          </PrimaryButton>
          
          <PrimaryButton
            onClick={handleUnstake}
            loading={isLoading}
            disabled={!amount || parseFloat(amount) <= 0 || parseFloat(amount) > currentStake}
            variant="destructive"
            className="flex items-center justify-center gap-2"
          >
            <ArrowDown className="w-4 h-4" />
            Unstake
          </PrimaryButton>
        </div>

        <div className="text-xs text-white text-opacity-60 space-y-1">
          <p>• Staking earns 4.9% APY</p>
          <p>• $20 stake = 80 agent credits</p>
          <p>• Unstaking has a 24h cooldown period</p>
        </div>
      </div>
    </div>
  );
}
