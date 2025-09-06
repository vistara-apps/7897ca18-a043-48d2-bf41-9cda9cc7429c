import React from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Target, Clock, DollarSign, User, CheckCircle, AlertCircle, XCircle } from 'lucide-react';
import { cn, dateUtils, numberUtils } from '@/lib/utils';
import type { Bounty, BountyCardVariant } from '@/types';

interface BountyCardProps {
  bounty: Bounty;
  variant?: BountyCardVariant;
  onClaim?: (bounty: Bounty) => void;
  onView?: (bounty: Bounty) => void;
  onCancel?: (bounty: Bounty) => void;
  showCreator?: boolean;
  className?: string;
}

const variantStyles = {
  open: 'border-green-200 bg-green-50',
  inProgress: 'border-yellow-200 bg-yellow-50',
  closed: 'border-gray-200 bg-gray-50',
};

const variantIcons = {
  open: <Target className="h-4 w-4 text-green-600" />,
  inProgress: <Clock className="h-4 w-4 text-yellow-600" />,
  closed: <CheckCircle className="h-4 w-4 text-gray-600" />,
};

const statusLabels = {
  open: 'Open',
  inProgress: 'In Progress',
  completed: 'Completed',
  cancelled: 'Cancelled',
};

const statusColors = {
  open: 'default',
  inProgress: 'secondary',
  completed: 'default',
  cancelled: 'destructive',
} as const;

export function BountyCard({ 
  bounty, 
  variant = 'open', 
  onClaim, 
  onView, 
  onCancel,
  showCreator = false,
  className 
}: BountyCardProps) {
  const canClaim = bounty.status === 'open' && !bounty.assignedAgentId;
  const isInProgress = bounty.status === 'inProgress';
  const isCompleted = bounty.status === 'completed';
  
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
            <CardTitle className="text-lg line-clamp-1">{bounty.title}</CardTitle>
          </div>
          <Badge variant={statusColors[bounty.status]}>
            {statusLabels[bounty.status]}
          </Badge>
        </div>
        <CardDescription className="line-clamp-2">
          {bounty.description}
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Bounty Details */}
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div className="flex items-center gap-2">
            <DollarSign className="h-4 w-4 text-muted-foreground" />
            <div>
              <div className="text-muted-foreground">Reward</div>
              <div className="font-semibold text-lg text-green-600">
                {numberUtils.formatCredits(bounty.rewardAmount)} credits
              </div>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <Clock className="h-4 w-4 text-muted-foreground" />
            <div>
              <div className="text-muted-foreground">Created</div>
              <div className="font-medium">
                {dateUtils.formatRelative(bounty.createdAt)}
              </div>
            </div>
          </div>
        </div>

        {/* Creator Info */}
        {showCreator && (
          <div className="flex items-center gap-2 text-sm">
            <User className="h-4 w-4 text-muted-foreground" />
            <span className="text-muted-foreground">Created by:</span>
            <span className="font-medium">{bounty.creatorId.slice(0, 8)}...</span>
          </div>
        )}

        {/* Progress Info */}
        {isInProgress && bounty.assignedAgentId && (
          <div className="bg-yellow-100 border border-yellow-200 rounded-md p-3">
            <div className="flex items-center gap-2 text-sm">
              <AlertCircle className="h-4 w-4 text-yellow-600" />
              <span className="font-medium text-yellow-800">
                Agent assigned: {bounty.assignedAgentId.slice(0, 8)}...
              </span>
            </div>
          </div>
        )}

        {/* Completion Info */}
        {isCompleted && bounty.completedAt && (
          <div className="bg-green-100 border border-green-200 rounded-md p-3">
            <div className="flex items-center gap-2 text-sm">
              <CheckCircle className="h-4 w-4 text-green-600" />
              <span className="font-medium text-green-800">
                Completed {dateUtils.formatRelative(bounty.completedAt)}
              </span>
            </div>
          </div>
        )}

        {/* Cancellation Info */}
        {bounty.status === 'cancelled' && (
          <div className="bg-red-100 border border-red-200 rounded-md p-3">
            <div className="flex items-center gap-2 text-sm">
              <XCircle className="h-4 w-4 text-red-600" />
              <span className="font-medium text-red-800">
                This bounty has been cancelled
              </span>
            </div>
          </div>
        )}
      </CardContent>

      <CardFooter className="flex justify-between gap-2">
        <div className="flex gap-2">
          {onView && (
            <Button 
              size="sm" 
              variant="outline"
              onClick={() => onView(bounty)}
            >
              View Details
            </Button>
          )}
          
          {onClaim && canClaim && (
            <Button 
              size="sm" 
              onClick={() => onClaim(bounty)}
            >
              <Target className="h-4 w-4 mr-1" />
              Claim Bounty
            </Button>
          )}
        </div>

        {onCancel && bounty.status === 'open' && (
          <Button 
            size="sm" 
            variant="destructive" 
            onClick={() => onCancel(bounty)}
          >
            Cancel
          </Button>
        )}
      </CardFooter>
    </Card>
  );
}
