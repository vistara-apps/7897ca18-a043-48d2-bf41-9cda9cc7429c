'use client';

import { useEffect } from 'react';
import { BarChart3, Bot, Target, Wallet } from 'lucide-react';

interface MobileNavigationProps {
  isOpen: boolean;
  activeTab: string;
  onTabChange: (tab: 'overview' | 'agents' | 'bounties' | 'staking') => void;
  onClose: () => void;
}

const navigationItems = [
  { id: 'overview', label: 'Overview', icon: BarChart3 },
  { id: 'agents', label: 'Agents', icon: Bot },
  { id: 'bounties', label: 'Bounties', icon: Target },
  { id: 'staking', label: 'Staking', icon: Wallet },
] as const;

export function MobileNavigation({ isOpen, activeTab, onTabChange, onClose }: MobileNavigationProps) {
  // Close menu on escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };

    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [isOpen, onClose]);

  // Prevent body scroll when menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black bg-opacity-50 backdrop-blur-sm z-40 md:hidden"
        onClick={onClose}
        aria-hidden="true"
      />
      
      {/* Mobile Menu */}
      <div 
        className={`fixed top-0 right-0 h-full w-80 max-w-[80vw] bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 border-l border-white border-opacity-20 z-50 transform transition-transform duration-300 ease-in-out md:hidden ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="p-6 border-b border-white border-opacity-10">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
                <Bot className="w-5 h-5 text-white" />
              </div>
              <h2 className="text-xl font-bold text-white">AgentBloom</h2>
            </div>
          </div>

          {/* Navigation Items */}
          <nav className="flex-1 p-6" role="navigation" aria-label="Main navigation">
            <ul className="space-y-2">
              {navigationItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                
                return (
                  <li key={item.id}>
                    <button
                      onClick={() => {
                        onTabChange(item.id as any);
                        onClose();
                      }}
                      className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 text-left focus:outline-none focus:ring-2 focus:ring-purple-400 focus:ring-opacity-50 ${
                        isActive 
                          ? 'bg-white bg-opacity-10 text-white shadow-lg' 
                          : 'text-white text-opacity-70 hover:text-white hover:bg-white hover:bg-opacity-5'
                      }`}
                      aria-current={isActive ? 'page' : undefined}
                    >
                      <Icon className="w-5 h-5" />
                      <span className="font-medium">{item.label}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Footer */}
          <div className="p-6 border-t border-white border-opacity-10">
            <p className="text-sm text-white text-opacity-60 text-center">
              AgentBloom v0.1.0
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
