import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Coins, TrendingUp, TrendingDown, Plus, Minus } from 'lucide-react';
import { cn, numberUtils } from '@/lib/utils';
import type { User, CreditBalanceVariant } from '@/types';

interface CreditBalanceDisplayProps {
  user: User;
  variant?: CreditBalanceVariant;
  onStake?: () => void;
  onUnstake?: () => void;
  onPurchase?: () => void;
  className?: string;
}

export function CreditBalanceDisplay({ 
  user, 
  variant = 'detailed', 
  onStake, 
  onUnstake, 
  onPurchase,
  className 
}: CreditBalanceDisplayProps) {
  const totalValue = user.creditBalance + user.stakedAmount;
  const stakingPercentage = totalValue > 0 ? (user.stakedAmount / totalValue) * 100 : 0;

  if (variant === 'compact') {
    return (
      <div className={cn(
        'flex items-center gap-3 p-3 bg-card rounded-lg border',
        className
      )}>
        <div className="flex items-center gap-2">
          <Coins className="h-5 w-5 text-primary" />
          <div>
            <div className="font-semibold">
              {numberUtils.formatCredits(user.creditBalance)} credits
            </div>
            <div className="text-xs text-muted-foreground">
              {numberUtils.formatCredits(user.stakedAmount)} staked
            </div>
          </div>
        </div>
        
        {onPurchase && (
          <Button size="sm" onClick={onPurchase}>
            <Plus className="h-4 w-4 mr-1" />
            Add
          </Button>
        )}
      </div>
    );
  }

  return (
    <Card className={cn('', className)}>
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2">
          <Coins className="h-5 w-5 text-primary" />
          Credit Balance
        </CardTitle>
      </CardHeader>

      <CardContent className="space-y-6">
        {/* Main Balance Display */}
        <div className="text-center space-y-2">
          <div className="text-3xl font-bold text-primary">
            {numberUtils.formatCredits(user.creditBalance)}
          </div>
          <div className="text-sm text-muted-foreground">
            Available Credits
          </div>
        </div>

        {/* Staking Information */}
        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-sm font-medium">Staked Amount</span>
            <span className="text-sm font-semibold">
              {numberUtils.formatCredits(user.stakedAmount)} credits
            </span>
          </div>
          
          <div className="flex justify-between items-center">
            <span className="text-sm font-medium">Total Value</span>
            <span className="text-sm font-semibold text-green-600">
              {numberUtils.formatCredits(totalValue)} credits
            </span>
          </div>

          {/* Staking Progress Bar */}
          {user.stakedAmount > 0 && (
            <div className="space-y-2">
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>Staking Ratio</span>
                <span>{numberUtils.formatPercentage(stakingPercentage)}</span>
              </div>
              <div className="w-full bg-muted rounded-full h-2">
                <div 
                  className="bg-primary h-2 rounded-full transition-all duration-300"
                  style={{ width: `${Math.min(stakingPercentage, 100)}%` }}
                />
              </div>
            </div>
          )}
        </div>

        {/* Benefits Display */}
        {user.stakedAmount > 0 && (
          <div className="bg-green-50 border border-green-200 rounded-lg p-3">
            <div className="flex items-center gap-2 text-sm">
              <TrendingUp className="h-4 w-4 text-green-600" />
              <span className="font-medium text-green-800">
                Staking Benefits Active
              </span>
            </div>
            <div className="text-xs text-green-700 mt-1">
              • Preferential agent execution rates
              • Bonus credits on successful bounties
              • Priority access to new features
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-2">
            {onStake && (
              <Button 
                className="w-full" 
                size="sm"
                onClick={onStake}
              >
                <TrendingUp className="h-4 w-4 mr-1" />
                Stake Credits
              </Button>
            )}
            
            {onUnstake && user.stakedAmount > 0 && (
              <Button 
                className="w-full" 
                size="sm" 
                variant="outline"
                onClick={onUnstake}
              >
                <TrendingDown className="h-4 w-4 mr-1" />
                Unstake
              </Button>
            )}
          </div>

          <div className="space-y-2">
            {onPurchase && (
              <Button 
                className="w-full" 
                size="sm" 
                variant="secondary"
                onClick={onPurchase}
              >
                <Plus className="h-4 w-4 mr-1" />
                Buy Credits
              </Button>
            )}
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 gap-4 pt-3 border-t text-center">
          <div>
            <div className="text-xs text-muted-foreground">This Month</div>
            <div className="font-semibold text-sm">
              {/* This would come from analytics data */}
              +{numberUtils.formatCredits(Math.floor(Math.random() * 100))}
            </div>
          </div>
          <div>
            <div className="text-xs text-muted-foreground">Success Rate</div>
            <div className="font-semibold text-sm">
              {/* This would come from analytics data */}
              {numberUtils.formatPercentage(85 + Math.random() * 10)}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
