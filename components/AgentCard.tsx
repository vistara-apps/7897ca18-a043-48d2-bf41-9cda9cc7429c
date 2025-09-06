'use client';

import { Agent } from '@/lib/types';
import { formatPercentage } from '@/lib/utils';
import { Bot, Play, Settings2, TrendingUp } from 'lucide-react';
import { PrimaryButton } from './ui/PrimaryButton';

interface AgentCardProps {
  agent: Agent;
  variant?: 'active' | 'completed' | 'failed';
  onLaunch?: (agentId: string) => void;
  onEdit?: (agentId: string) => void;
}

export function AgentCard({ agent, variant = 'active', onLaunch, onEdit }: AgentCardProps) {
  const getVariantStyles = () => {
    switch (variant) {
      case 'completed':
        return 'border-green-400 border-opacity-50';
      case 'failed':
        return 'border-red-400 border-opacity-50';
      default:
        return 'border-white border-opacity-20';
    }
  };

  const getStatusColor = () => {
    if (agent.performanceMetrics.successRate >= 0.9) return 'text-green-400';
    if (agent.performanceMetrics.successRate >= 0.75) return 'text-yellow-400';
    return 'text-red-400';
  };

  return (
    <div className={`glass-card p-6 space-y-4 hover:bg-opacity-15 transition-all duration-200 ${getVariantStyles()}`}>
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full flex items-center justify-center">
            <Bot className="w-6 h-6 text-white" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white">{agent.name}</h3>
            <p className="text-sm text-white text-opacity-70">{agent.description}</p>
          </div>
        </div>
        <button
          onClick={() => onEdit?.(agent.agentId)}
          className="p-2 hover:bg-white hover:bg-opacity-10 rounded-lg transition-colors duration-200"
        >
          <Settings2 className="w-4 h-4 text-white text-opacity-70" />
        </button>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div className="text-center">
          <p className={`text-lg font-bold ${getStatusColor()}`}>
            {formatPercentage(agent.performanceMetrics.successRate)}
          </p>
          <p className="text-xs text-white text-opacity-60">Success Rate</p>
        </div>
        <div className="text-center">
          <p className="text-lg font-bold text-white">{agent.performanceMetrics.totalRuns}</p>
          <p className="text-xs text-white text-opacity-60">Total Runs</p>
        </div>
        <div className="text-center">
          <p className="text-lg font-bold text-white">{agent.performanceMetrics.avgResponseTime}s</p>
          <p className="text-xs text-white text-opacity-60">Avg Time</p>
        </div>
      </div>

      <div className="flex gap-2">
        <PrimaryButton
          onClick={() => onLaunch?.(agent.agentId)}
          className="flex-1"
        >
          <Play className="w-4 h-4" />
          Launch Agent
        </PrimaryButton>
      </div>
    </div>
  );
}
