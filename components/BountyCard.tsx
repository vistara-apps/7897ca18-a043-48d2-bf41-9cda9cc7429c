'use client';

import { Bounty } from '@/lib/types';
import { formatCurrency } from '@/lib/utils';
import { Target, Clock, CheckCircle, XCircle } from 'lucide-react';
import { PrimaryButton } from './ui/PrimaryButton';

interface BountyCardProps {
  bounty: Bounty;
  variant?: 'open' | 'inProgress' | 'closed';
  onClaim?: (bountyId: string) => void;
  onView?: (bountyId: string) => void;
}

export function BountyCard({ bounty, variant = 'open', onClaim, onView }: BountyCardProps) {
  const getStatusIcon = () => {
    switch (bounty.status) {
      case 'completed':
        return <CheckCircle className="w-5 h-5 text-green-400" />;
      case 'cancelled':
        return <XCircle className="w-5 h-5 text-red-400" />;
      case 'inProgress':
        return <Clock className="w-5 h-5 text-yellow-400" />;
      default:
        return <Target className="w-5 h-5 text-blue-400" />;
    }
  };

  const getStatusText = () => {
    switch (bounty.status) {
      case 'completed':
        return 'Completed';
      case 'cancelled':
        return 'Cancelled';
      case 'inProgress':
        return 'In Progress';
      default:
        return 'Open';
    }
  };

  const getStatusColor = () => {
    switch (bounty.status) {
      case 'completed':
        return 'text-green-400';
      case 'cancelled':
        return 'text-red-400';
      case 'inProgress':
        return 'text-yellow-400';
      default:
        return 'text-blue-400';
    }
  };

  return (
    <div className="glass-card p-6 space-y-4 hover:bg-opacity-15 transition-all duration-200">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-white mb-2">{bounty.title}</h3>
          <p className="text-sm text-white text-opacity-70 mb-3">{bounty.description}</p>
        </div>
        <div className={`flex items-center gap-2 text-sm ${getStatusColor()}`}>
          {getStatusIcon()}
          <span>{getStatusText()}</span>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div>
            <p className="text-2xl font-bold text-white">{formatCurrency(bounty.rewardAmount)}</p>
            <p className="text-xs text-white text-opacity-60">Reward</p>
          </div>
        </div>
        
        <div className="flex gap-2">
          <button
            onClick={() => onView?.(bounty.bountyId)}
            className="px-4 py-2 bg-white bg-opacity-10 backdrop-blur-md border border-white border-opacity-20 text-white rounded-lg hover:bg-opacity-20 transition-all duration-200"
          >
            View Details
          </button>
          {bounty.status === 'open' && (
            <PrimaryButton onClick={() => onClaim?.(bounty.bountyId)}>
              Claim Bounty
            </PrimaryButton>
          )}
        </div>
      </div>
    </div>
  );
}
