'use client';

import { PrimaryButton } from '@/components/ui/PrimaryButton';
import { AlertCircle } from 'lucide-react';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center space-y-6 max-w-md">
        <div className="w-16 h-16 bg-red-500 bg-opacity-20 rounded-full flex items-center justify-center mx-auto">
          <AlertCircle className="w-8 h-8 text-red-400" />
        </div>
        
        <div className="space-y-2">
          <h2 className="text-2xl font-bold text-white">Something went wrong!</h2>
          <p className="text-white text-opacity-70">
            We encountered an error while loading AgentBloom. Please try again.
          </p>
        </div>

        <PrimaryButton onClick={reset}>
          Try Again
        </PrimaryButton>
      </div>
    </div>
  );
}
