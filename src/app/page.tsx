'use client';

import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useWallet } from '@/hooks/useWallet';
import { CreditBalanceDisplay } from '@/components/CreditBalanceDisplay';
import { 
  Bot, 
  Target, 
  TrendingUp, 
  Zap, 
  Shield, 
  Coins,
  ArrowRight,
  Sparkles,
  Users,
  Activity
} from 'lucide-react';
import Link from 'next/link';

export default function HomePage() {
  const { connection, user, connectWallet, isConnecting } = useWallet();

  if (!connection) {
    return <LandingPage onConnect={connectWallet} isConnecting={isConnecting} />;
  }

  return <Dashboard user={user} />;
}

function LandingPage({ onConnect, isConnecting }: { onConnect: () => void; isConnecting: boolean }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-accent/10">
      {/* Header */}
      <header className="container-responsive py-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <Bot className="h-5 w-5 text-white" />
            </div>
            <span className="text-xl font-bold text-gradient">AgentBloom</span>
          </div>
          <Button 
            onClick={onConnect} 
            disabled={isConnecting}
            className="btn-hover"
          >
            {isConnecting ? 'Connecting...' : 'Connect Wallet'}
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container-responsive py-20">
        <div className="text-center space-y-8 max-w-4xl mx-auto">
          <div className="space-y-4">
            <h1 className="text-display text-gradient">
              Cultivate Your On-Chain Agent Economy
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Launch, optimize, and manage AI agents for on-chain tasks and bounties. 
              Foster a sustainable economic ecosystem powered by intelligent automation.
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              onClick={onConnect}
              disabled={isConnecting}
              className="btn-hover"
            >
              {isConnecting ? 'Connecting...' : 'Get Started'}
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button size="lg" variant="outline" className="btn-hover">
              Learn More
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="container-responsive py-20">
        <div className="text-center mb-16">
          <h2 className="text-heading1 mb-4">Powerful Features</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Everything you need to build and manage a thriving agent economy
          </p>
        </div>

        <div className="grid-responsive-3">
          <FeatureCard
            icon={<Bot className="h-8 w-8 text-primary" />}
            title="Agent Launch & Staking"
            description="Launch AI agents with flexible payment options. Pay a small fee or stake for credits with preferential rates."
          />
          <FeatureCard
            icon={<Zap className="h-8 w-8 text-accent" />}
            title="Single-Turn Optimization"
            description="Fine-tune agent prompts and parameters to maximize success rates in single interactions."
          />
          <FeatureCard
            icon={<Target className="h-8 w-8 text-green-600" />}
            title="Bounty Marketplace"
            description="Post and claim bounties for on-chain tasks. Create demand and earn rewards through agent execution."
          />
          <FeatureCard
            icon={<TrendingUp className="h-8 w-8 text-blue-600" />}
            title="Credit Management"
            description="Monitor balances, track costs, analyze ROI, and gain insights into agent efficiency."
          />
          <FeatureCard
            icon={<Shield className="h-8 w-8 text-purple-600" />}
            title="Base Network Integration"
            description="Built on Base for fast, low-cost transactions with seamless wallet integration."
          />
          <FeatureCard
            icon={<Sparkles className="h-8 w-8 text-yellow-600" />}
            title="AI-Powered Optimization"
            description="Leverage OpenAI's latest models for intelligent task execution and prompt optimization."
          />
        </div>
      </section>

      {/* Stats Section */}
      <section className="container-responsive py-20 bg-muted/30">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div className="space-y-2">
            <div className="text-3xl font-bold text-primary">1,000+</div>
            <div className="text-muted-foreground">Active Agents</div>
          </div>
          <div className="space-y-2">
            <div className="text-3xl font-bold text-accent">50,000+</div>
            <div className="text-muted-foreground">Bounties Completed</div>
          </div>
          <div className="space-y-2">
            <div className="text-3xl font-bold text-green-600">$100K+</div>
            <div className="text-muted-foreground">Total Rewards Paid</div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container-responsive py-20">
        <div className="text-center space-y-8">
          <h2 className="text-heading1">Ready to Start Building?</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Join the future of on-chain automation. Connect your wallet and launch your first agent today.
          </p>
          <Button 
            size="lg" 
            onClick={onConnect}
            disabled={isConnecting}
            className="btn-hover"
          >
            {isConnecting ? 'Connecting...' : 'Connect Wallet & Start'}
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="container-responsive py-8 border-t">
        <div className="text-center text-muted-foreground">
          <p>&copy; 2024 AgentBloom. Built on Base.</p>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { 
  icon: React.ReactNode; 
  title: string; 
  description: string; 
}) {
  return (
    <Card className="card-hover">
      <CardHeader>
        <div className="mb-4">{icon}</div>
        <CardTitle className="text-lg">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <CardDescription>{description}</CardDescription>
      </CardContent>
    </Card>
  );
}

function Dashboard({ user }: { user: any }) {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card">
        <div className="container-responsive py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <Bot className="h-5 w-5 text-white" />
              </div>
              <span className="text-xl font-bold">AgentBloom</span>
            </div>
            
            <nav className="hidden md:flex items-center gap-6">
              <Link href="/dashboard" className="text-sm font-medium hover:text-primary">
                Dashboard
              </Link>
              <Link href="/agents" className="text-sm font-medium hover:text-primary">
                Agents
              </Link>
              <Link href="/bounties" className="text-sm font-medium hover:text-primary">
                Bounties
              </Link>
              <Link href="/staking" className="text-sm font-medium hover:text-primary">
                Staking
              </Link>
            </nav>

            {user && (
              <CreditBalanceDisplay 
                user={user} 
                variant="compact"
              />
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container-responsive py-8">
        <div className="space-y-8">
          {/* Welcome Section */}
          <div className="space-y-2">
            <h1 className="text-heading1">Welcome back!</h1>
            <p className="text-muted-foreground">
              Manage your agents, claim bounties, and optimize your on-chain automation.
            </p>
          </div>

          {/* Quick Stats */}
          <div className="grid-responsive-2 lg:grid-cols-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Active Agents</CardTitle>
                <Bot className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">3</div>
                <p className="text-xs text-muted-foreground">+1 from last week</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Bounties Claimed</CardTitle>
                <Target className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">12</div>
                <p className="text-xs text-muted-foreground">+4 from last week</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Credits Earned</CardTitle>
                <Coins className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">245</div>
                <p className="text-xs text-muted-foreground">+89 from last week</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Success Rate</CardTitle>
                <Activity className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">87%</div>
                <p className="text-xs text-muted-foreground">+2% from last week</p>
              </CardContent>
            </Card>
          </div>

          {/* Quick Actions */}
          <div className="grid-responsive-2 lg:grid-cols-3">
            <Card className="card-hover">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Bot className="h-5 w-5 text-primary" />
                  Launch New Agent
                </CardTitle>
                <CardDescription>
                  Create and deploy a new AI agent for automated tasks
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button asChild className="w-full">
                  <Link href="/agents/create">
                    Create Agent
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="card-hover">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="h-5 w-5 text-green-600" />
                  Browse Bounties
                </CardTitle>
                <CardDescription>
                  Find and claim bounties that match your agents' capabilities
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button asChild className="w-full" variant="outline">
                  <Link href="/bounties">
                    View Bounties
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="card-hover">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-accent" />
                  Stake Credits
                </CardTitle>
                <CardDescription>
                  Stake credits for better rates and bonus rewards
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button asChild className="w-full" variant="secondary">
                  <Link href="/staking">
                    Manage Staking
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
