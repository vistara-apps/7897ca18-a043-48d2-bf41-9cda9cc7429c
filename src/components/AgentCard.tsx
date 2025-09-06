import React from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Play, Settings, Trash2, TrendingUp, Clock, CheckCircle, XCircle } from 'lucide-react';
import { cn, dateUtils, numberUtils } from '@/lib/utils';
import type { Agent, AgentCardVariant } from '@/types';

interface AgentCardProps {
  agent: Agent;
  variant?: AgentCardVariant;
  onRun?: (agent: Agent) => void;
  onEdit?: (agent: Agent) => void;
  onDelete?: (agent: Agent) => void;
  className?: string;
}

const variantStyles = {
  active: 'border-green-200 bg-green-50',
  completed: 'border-blue-200 bg-blue-50',
  failed: 'border-red-200 bg-red-50',
};

const variantIcons = {
  active: <Play className="h-4 w-4 text-green-600" />,
  completed: <CheckCircle className="h-4 w-4 text-blue-600" />,
  failed: <XCircle className="h-4 w-4 text-red-600" />,
};

export function AgentCard({ 
  agent, 
  variant = 'active', 
  onRun, 
  onEdit, 
  onDelete,
  className 
}: AgentCardProps) {
  const { performanceMetrics } = agent;
  
  return (
    <Card className={cn(
      'transition-all duration-200 hover:shadow-lg',
      variantStyles[variant],
      className
    )}>
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-2">
            {variantIcons[variant]}
            <CardTitle className="text-lg">{agent.name}</CardTitle>
          </div>
          <Badge variant={variant === 'active' ? 'default' : variant === 'completed' ? 'secondary' : 'destructive'}>
            {variant}
          </Badge>
        </div>
        <CardDescription className="line-clamp-2">
          {agent.description}
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Performance Metrics */}
        <div className="grid grid-cols-3 gap-4 text-sm">
          <div className="text-center">
            <div className="flex items-center justify-center gap-1 text-muted-foreground">
              <TrendingUp className="h-3 w-3" />
              <span>Success Rate</span>
            </div>
            <div className="font-semibold text-lg">
              {numberUtils.formatPercentage(performanceMetrics.successRate)}
            </div>
          </div>
          
          <div className="text-center">
            <div className="flex items-center justify-center gap-1 text-muted-foreground">
              <Play className="h-3 w-3" />
              <span>Total Runs</span>
            </div>
            <div className="font-semibold text-lg">
              {numberUtils.formatNumber(performanceMetrics.totalRuns)}
            </div>
          </div>
          
          <div className="text-center">
            <div className="flex items-center justify-center gap-1 text-muted-foreground">
              <Clock className="h-3 w-3" />
              <span>Avg Time</span>
            </div>
            <div className="font-semibold text-lg">
              {dateUtils.formatDuration(performanceMetrics.averageExecutionTime)}
            </div>
          </div>
        </div>

        {/* Last Run Info */}
        {performanceMetrics.lastRunAt && (
          <div className="text-xs text-muted-foreground">
            Last run: {dateUtils.formatRelative(performanceMetrics.lastRunAt)}
          </div>
        )}

        {/* Prompt Template Preview */}
        <div className="bg-muted/50 rounded-md p-3">
          <div className="text-xs font-medium text-muted-foreground mb-1">
            Prompt Template
          </div>
          <div className="text-sm line-clamp-3 font-mono">
            {agent.promptTemplate}
          </div>
        </div>
      </CardContent>

      <CardFooter className="flex justify-between gap-2">
        <div className="flex gap-2">
          {onRun && (
            <Button 
              size="sm" 
              onClick={() => onRun(agent)}
              disabled={variant === 'failed'}
            >
              <Play className="h-4 w-4 mr-1" />
              Run Agent
            </Button>
          )}
          
          {onEdit && (
            <Button 
              size="sm" 
              variant="outline" 
              onClick={() => onEdit(agent)}
            >
              <Settings className="h-4 w-4 mr-1" />
              Edit
            </Button>
          )}
        </div>

        {onDelete && (
          <Button 
            size="sm" 
            variant="destructive" 
            onClick={() => onDelete(agent)}
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        )}
      </CardFooter>
    </Card>
  );
}


