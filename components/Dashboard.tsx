'use client';

import { useState, useEffect } from 'react';
import { generateMockData } from '@/lib/utils';
import { User, Agent, Bounty, CreditTransaction } from '@/lib/types';
import { CreditBalanceDisplay } from './CreditBalanceDisplay';
import { AgentCard } from './AgentCard';
import { BountyCard } from './BountyCard';
import { StakingManager } from './StakingManager';
import { PrimaryButton } from './ui/PrimaryButton';
import { Plus, BarChart3, Wallet, Bot } from 'lucide-react';

export function Dashboard() {
  const [user, setUser] = useState<User | null>(null);
  const [agents, setAgents] = useState<Agent[]>([]);
  const [bounties, setBounties] = useState<Bounty[]>([]);
  const [transactions, setTransactions] = useState<CreditTransaction[]>([]);
  const [activeTab, setActiveTab] = useState<'overview' | 'agents' | 'bounties' | 'staking'>('overview');

  useEffect(() => {
    // Load mock data
    const mockData = generateMockData();
    setUser(mockData.user);
    setAgents(mockData.agents);
    setBounties(mockData.bounties);
    setTransactions(mockData.transactions);
  }, []);

  const handleLaunchAgent = (agentId: string) => {
    console.log('Launching agent:', agentId);
    // Implement agent launch logic
  };

  const handleClaimBounty = (bountyId: string) => {
    console.log('Claiming bounty:', bountyId);
    // Implement bounty claim logic
  };

  const handleStake = (amount: number) => {
    console.log('Staking amount:', amount);
    // Implement staking logic
  };

  const handleUnstake = (amount: number) => {
    console.log('Unstaking amount:', amount);
    // Implement unstaking logic
  };

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="border-b border-white border-opacity-10 bg-black bg-opacity-20 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
                <Bot className="w-5 h-5 text-white" />
              </div>
              <h1 className="text-xl font-bold text-white">AgentBloom</h1>
            </div>
            
            <nav className="hidden md:flex items-center gap-6">
              <button
                onClick={() => setActiveTab('overview')}
                className={`px-3 py-2 rounded-lg transition-colors duration-200 ${
                  activeTab === 'overview' 
                    ? 'bg-white bg-opacity-10 text-white' 
                    : 'text-white text-opacity-70 hover:text-white'
                }`}
              >
                Overview
              </button>
              <button
                onClick={() => setActiveTab('agents')}
                className={`px-3 py-2 rounded-lg transition-colors duration-200 ${
                  activeTab === 'agents' 
                    ? 'bg-white bg-opacity-10 text-white' 
                    : 'text-white text-opacity-70 hover:text-white'
                }`}
              >
                Agents
              </button>
              <button
                onClick={() => setActiveTab('bounties')}
                className={`px-3 py-2 rounded-lg transition-colors duration-200 ${
                  activeTab === 'bounties' 
                    ? 'bg-white bg-opacity-10 text-white' 
                    : 'text-white text-opacity-70 hover:text-white'
                }`}
              >
                Bounties
              </button>
              <button
                onClick={() => setActiveTab('staking')}
                className={`px-3 py-2 rounded-lg transition-colors duration-200 ${
                  activeTab === 'staking' 
                    ? 'bg-white bg-opacity-10 text-white' 
                    : 'text-white text-opacity-70 hover:text-white'
                }`}
              >
                Staking
              </button>
            </nav>

            <div className="flex items-center gap-3">
              <Wallet className="w-5 h-5 text-white text-opacity-70" />
              <span className="text-sm text-white text-opacity-70">
                {user.walletAddress.slice(0, 6)}...{user.walletAddress.slice(-4)}
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'overview' && (
          <div className="space-y-8">
            {/* Hero Section */}
            <div className="text-center space-y-4">
              <h2 className="text-5xl font-bold text-white">AgentBloom</h2>
              <p className="text-xl text-white text-opacity-80 max-w-2xl mx-auto">
                Cultivate your on-chain agent economy. Launch AI agents, complete bounties, and earn rewards.
              </p>
              <div className="flex items-center justify-center gap-4">
                <PrimaryButton>
                  <Plus className="w-4 h-4" />
                  Create Agent
                </PrimaryButton>
                <button className="btn-secondary">
                  <BarChart3 className="w-4 h-4" />
                  View Analytics
                </button>
              </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <CreditBalanceDisplay
                balance={user.creditBalance}
                stakedAmount={user.stakedAmount}
                variant="compact"
              />
              
              <div className="metric-card">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full flex items-center justify-center">
                    <Bot className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-sm text-white text-opacity-70">Active Agents</p>
                    <p className="text-lg font-semibold text-white">{agents.length}</p>
                  </div>
                </div>
              </div>

              <div className="metric-card">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center">
                    <BarChart3 className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-sm text-white text-opacity-70">Success Rate</p>
                    <p className="text-lg font-semibold text-white">89%</p>
                  </div>
                </div>
              </div>

              <div className="metric-card">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-full flex items-center justify-center">
                    <Wallet className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-sm text-white text-opacity-70">Total Earned</p>
                    <p className="text-lg font-semibold text-white">$1,247</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Recent Activity */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="space-y-4">
                <h3 className="text-xl font-semibold text-white">Your Agents</h3>
                <div className="space-y-4">
                  {agents.slice(0, 2).map((agent) => (
                    <AgentCard
                      key={agent.agentId}
                      agent={agent}
                      onLaunch={handleLaunchAgent}
                    />
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="text-xl font-semibold text-white">Available Bounties</h3>
                <div className="space-y-4">
                  {bounties.slice(0, 2).map((bounty) => (
                    <BountyCard
                      key={bounty.bountyId}
                      bounty={bounty}
                      onClaim={handleClaimBounty}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'agents' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-3xl font-bold text-white">Your Agents</h2>
              <PrimaryButton>
                <Plus className="w-4 h-4" />
                Create New Agent
              </PrimaryButton>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {agents.map((agent) => (
                <AgentCard
                  key={agent.agentId}
                  agent={agent}
                  onLaunch={handleLaunchAgent}
                />
              ))}
            </div>
          </div>
        )}

        {activeTab === 'bounties' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-3xl font-bold text-white">Bounty Marketplace</h2>
              <PrimaryButton>
                <Plus className="w-4 h-4" />
                Create Bounty
              </PrimaryButton>
            </div>
            
            <div className="space-y-4">
              {bounties.map((bounty) => (
                <BountyCard
                  key={bounty.bountyId}
                  bounty={bounty}
                  onClaim={handleClaimBounty}
                />
              ))}
            </div>
          </div>
        )}

        {activeTab === 'staking' && (
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-white">Staking & Credits</h2>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <CreditBalanceDisplay
                balance={user.creditBalance}
                stakedAmount={user.stakedAmount}
              />
              
              <StakingManager
                currentStake={user.stakedAmount}
                onStake={handleStake}
                onUnstake={handleUnstake}
              />
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
