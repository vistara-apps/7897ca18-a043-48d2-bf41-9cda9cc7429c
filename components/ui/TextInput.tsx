'use client';

import { cn } from '@/lib/utils';

interface TextInputProps {
  label?: string;
  placeholder?: string;
  value?: string;
  onChange?: (value: string) => void;
  variant?: 'default' | 'area';
  disabled?: boolean;
  className?: string;
  rows?: number;
}

export function TextInput({
  label,
  placeholder,
  value,
  onChange,
  variant = 'default',
  disabled = false,
  className,
  rows = 3,
}: TextInputProps) {
  const baseClasses = 'w-full px-4 py-3 bg-white bg-opacity-10 backdrop-blur-md border border-white border-opacity-20 rounded-lg text-white placeholder-white placeholder-opacity-60 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200';

  const Component = variant === 'area' ? 'textarea' : 'input';

  return (
    <div className="space-y-2">
      {label && (
        <label className="block text-sm font-medium text-white text-opacity-90">
          {label}
        </label>
      )}
      <Component
        type={variant === 'default' ? 'text' : undefined}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange?.(e.target.value)}
        disabled={disabled}
        rows={variant === 'area' ? rows : undefined}
        className={cn(baseClasses, className)}
      />
    </div>
  );
}
