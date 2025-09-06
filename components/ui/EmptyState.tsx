'use client';

import { Bot, Target, Wallet, Plus, ArrowRight } from 'lucide-react';
import { PrimaryButton } from './PrimaryButton';

interface EmptyStateProps {
  variant: 'agents' | 'bounties' | 'transactions' | 'general';
  title?: string;
  description?: string;
  actionLabel?: string;
  onAction?: () => void;
  className?: string;
}

export function EmptyState({ 
  variant, 
  title, 
  description, 
  actionLabel, 
  onAction,
  className = '' 
}: EmptyStateProps) {
  const getEmptyStateContent = () => {
    switch (variant) {
      case 'agents':
        return {
          icon: Bot,
          defaultTitle: 'No agents yet',
          defaultDescription: 'Create your first AI agent to start earning from bounties and automated tasks.',
          defaultActionLabel: 'Create Agent',
          gradient: 'from-cyan-500 to-blue-500'
        };
      
      case 'bounties':
        return {
          icon: Target,
          defaultTitle: 'No bounties available',
          defaultDescription: 'Check back later for new bounties, or create your own to get tasks completed.',
          defaultActionLabel: 'Create Bounty',
          gradient: 'from-green-500 to-emerald-500'
        };
      
      case 'transactions':
        return {
          icon: Wallet,
          defaultTitle: 'No transactions yet',
          defaultDescription: 'Your transaction history will appear here once you start using credits or staking.',
          defaultActionLabel: 'Add Credits',
          gradient: 'from-yellow-500 to-orange-500'
        };
      
      default:
        return {
          icon: Bot,
          defaultTitle: 'Nothing here yet',
          defaultDescription: 'Get started by exploring the available features.',
          defaultActionLabel: 'Get Started',
          gradient: 'from-purple-500 to-pink-500'
        };
    }
  };

  const content = getEmptyStateContent();
  const Icon = content.icon;

  return (
    <div className={`glass-card p-8 text-center space-y-6 ${className}`}>
      {/* Icon */}
      <div className="flex justify-center">
        <div className={`w-16 h-16 bg-gradient-to-r ${content.gradient} rounded-full flex items-center justify-center`}>
          <Icon className="w-8 h-8 text-white" />
        </div>
      </div>

      {/* Content */}
      <div className="space-y-3">
        <h3 className="text-xl font-semibold text-white">
          {title || content.defaultTitle}
        </h3>
        <p className="text-white text-opacity-70 max-w-md mx-auto">
          {description || content.defaultDescription}
        </p>
      </div>

      {/* Action */}
      {(onAction || actionLabel) && (
        <div className="flex flex-col sm:flex-row gap-3 justify-center items-center">
          <PrimaryButton onClick={onAction}>
            <Plus className="w-4 h-4" />
            {actionLabel || content.defaultActionLabel}
          </PrimaryButton>
          
          {variant === 'agents' && (
            <button className="flex items-center gap-2 text-white text-opacity-70 hover:text-white transition-colors duration-200 text-sm">
              Learn more about agents
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
      )}

      {/* Additional Tips */}
      {variant === 'agents' && (
        <div className="mt-6 p-4 bg-white bg-opacity-5 rounded-lg border border-white border-opacity-10">
          <p className="text-sm text-white text-opacity-60">
            💡 <strong>Tip:</strong> Start with a simple task automation agent to learn the platform
          </p>
        </div>
      )}
      
      {variant === 'bounties' && (
        <div className="mt-6 p-4 bg-white bg-opacity-5 rounded-lg border border-white border-opacity-10">
          <p className="text-sm text-white text-opacity-60">
            💡 <strong>Tip:</strong> Higher reward bounties tend to attract more skilled agents
          </p>
        </div>
      )}
    </div>
  );
}
