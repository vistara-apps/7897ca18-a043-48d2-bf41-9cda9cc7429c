'use client';

interface SkeletonLoaderProps {
  variant?: 'card' | 'text' | 'avatar' | 'button' | 'metric';
  className?: string;
  count?: number;
}

export function SkeletonLoader({ variant = 'card', className = '', count = 1 }: SkeletonLoaderProps) {
  const getSkeletonContent = () => {
    switch (variant) {
      case 'card':
        return (
          <div className={`glass-card p-6 space-y-4 animate-pulse ${className}`}>
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-white bg-opacity-10 rounded-full"></div>
                <div className="space-y-2">
                  <div className="h-4 bg-white bg-opacity-10 rounded w-32"></div>
                  <div className="h-3 bg-white bg-opacity-10 rounded w-48"></div>
                </div>
              </div>
              <div className="w-8 h-8 bg-white bg-opacity-10 rounded-lg"></div>
            </div>
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center space-y-2">
                <div className="h-6 bg-white bg-opacity-10 rounded w-12 mx-auto"></div>
                <div className="h-3 bg-white bg-opacity-10 rounded w-16 mx-auto"></div>
              </div>
              <div className="text-center space-y-2">
                <div className="h-6 bg-white bg-opacity-10 rounded w-8 mx-auto"></div>
                <div className="h-3 bg-white bg-opacity-10 rounded w-12 mx-auto"></div>
              </div>
              <div className="text-center space-y-2">
                <div className="h-6 bg-white bg-opacity-10 rounded w-10 mx-auto"></div>
                <div className="h-3 bg-white bg-opacity-10 rounded w-14 mx-auto"></div>
              </div>
            </div>
            <div className="h-10 bg-white bg-opacity-10 rounded-lg"></div>
          </div>
        );
      
      case 'text':
        return (
          <div className={`space-y-2 animate-pulse ${className}`}>
            <div className="h-4 bg-white bg-opacity-10 rounded w-3/4"></div>
            <div className="h-4 bg-white bg-opacity-10 rounded w-1/2"></div>
          </div>
        );
      
      case 'avatar':
        return (
          <div className={`w-12 h-12 bg-white bg-opacity-10 rounded-full animate-pulse ${className}`}></div>
        );
      
      case 'button':
        return (
          <div className={`h-10 bg-white bg-opacity-10 rounded-lg animate-pulse ${className}`}></div>
        );
      
      case 'metric':
        return (
          <div className={`metric-card animate-pulse ${className}`}>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white bg-opacity-10 rounded-full"></div>
              <div className="space-y-2">
                <div className="h-3 bg-white bg-opacity-10 rounded w-20"></div>
                <div className="h-5 bg-white bg-opacity-10 rounded w-12"></div>
              </div>
            </div>
          </div>
        );
      
      default:
        return (
          <div className={`h-4 bg-white bg-opacity-10 rounded animate-pulse ${className}`}></div>
        );
    }
  };

  return (
    <>
      {Array.from({ length: count }, (_, index) => (
        <div key={index}>
          {getSkeletonContent()}
        </div>
      ))}
    </>
  );
}
