'use client';

import { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface HamburgerMenuProps {
  isOpen: boolean;
  onToggle: () => void;
  className?: string;
}

export function HamburgerMenu({ isOpen, onToggle, className = '' }: HamburgerMenuProps) {
  return (
    <button
      onClick={onToggle}
      className={`p-2 rounded-lg transition-all duration-200 hover:bg-white hover:bg-opacity-10 focus:outline-none focus:ring-2 focus:ring-purple-400 focus:ring-opacity-50 ${className}`}
      aria-label={isOpen ? 'Close menu' : 'Open menu'}
      aria-expanded={isOpen}
    >
      <div className="relative w-6 h-6">
        <Menu 
          className={`absolute inset-0 w-6 h-6 text-white transition-all duration-200 ${
            isOpen ? 'opacity-0 rotate-90' : 'opacity-100 rotate-0'
          }`} 
        />
        <X 
          className={`absolute inset-0 w-6 h-6 text-white transition-all duration-200 ${
            isOpen ? 'opacity-100 rotate-0' : 'opacity-0 -rotate-90'
          }`} 
        />
      </div>
    </button>
  );
}
