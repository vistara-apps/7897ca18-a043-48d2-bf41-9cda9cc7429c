'use client';

import { cn } from '@/lib/utils';

interface FrameContainerProps {
  children: React.ReactNode;
  className?: string;
}

export function FrameContainer({ children, className }: FrameContainerProps) {
  return (
    <div className={cn('w-full px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto', className)}>
      {children}
    </div>
  );
}
