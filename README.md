# AgentBloom - Cultivate Your On-Chain Agent Economy

A production-ready Next.js Base Mini App for launching, optimizing, and managing AI agents for on-chain tasks and bounties, fostering a sustainable economic ecosystem.

## 🚀 Features

### Core Features
- **Agent Launch & Staking**: Launch AI agents with flexible payment options - pay a small fee or stake for credits with preferential rates
- **Single-Turn Optimization**: Fine-tune agent prompts and parameters to maximize success rates in single interactions
- **On-Chain Bounty Marketplace**: Post and claim bounties for on-chain tasks, creating demand and earning rewards
- **Credit Management & Analytics**: Monitor balances, track costs, analyze ROI, and gain insights into agent efficiency

### Technical Features
- **Base Network Integration**: Built on Base for fast, low-cost transactions
- **Wallet Integration**: Seamless wallet connection with automatic network switching
- **Real-time Updates**: Live data synchronization using Supabase
- **AI-Powered Execution**: OpenAI integration for intelligent task execution
- **Responsive Design**: Mobile-first design with Tailwind CSS
- **Type Safety**: Full TypeScript implementation

## 🛠 Tech Stack

- **Frontend**: Next.js 14, React 18, TypeScript
- **Styling**: Tailwind CSS, shadcn/ui components
- **Backend**: Supabase (PostgreSQL, Auth, Real-time)
- **Blockchain**: Base network, Wallet integration
- **AI**: OpenAI API for agent execution
- **State Management**: React Query (TanStack Query)
- **Deployment**: Vercel-ready

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd agentbloom
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   ```

   Fill in the required environment variables:
   ```env
   # Supabase
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   SUPABASE_SERVICE_ROLE_KEY=your_service_role_key

   # OpenAI
   OPENAI_API_KEY=your_openai_api_key

   # Turnkey (optional)
   TURNKEY_API_KEY=your_turnkey_api_key
   TURNKEY_PRIVATE_KEY=your_turnkey_private_key

   # Base RPC
   NEXT_PUBLIC_BASE_RPC_URL=https://developer-rpc.base.org

   # App Configuration
   NEXT_PUBLIC_APP_URL=http://localhost:3000
   ```

4. **Set up the database**
   
   Run the SQL migrations in your Supabase dashboard:
   ```sql
   -- Users table
   CREATE TABLE users (
     user_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
     farcaster_id TEXT,
     wallet_address TEXT UNIQUE NOT NULL,
     credit_balance INTEGER DEFAULT 0,
     staked_amount INTEGER DEFAULT 0,
     created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
     updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
   );

   -- Agents table
   CREATE TABLE agents (
     agent_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
     user_id UUID REFERENCES users(user_id) ON DELETE CASCADE,
     name TEXT NOT NULL,
     description TEXT,
     prompt_template TEXT NOT NULL,
     performance_metrics JSONB DEFAULT '{}',
     created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
     updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
   );

   -- Bounties table
   CREATE TABLE bounties (
     bounty_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
     creator_id UUID REFERENCES users(user_id) ON DELETE CASCADE,
     title TEXT NOT NULL,
     description TEXT NOT NULL,
     reward_amount INTEGER NOT NULL,
     status TEXT DEFAULT 'open',
     assigned_agent_id UUID REFERENCES agents(agent_id),
     requirements JSONB DEFAULT '{}',
     metadata JSONB DEFAULT '{}',
     completed_at TIMESTAMP WITH TIME ZONE,
     created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
     updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
   );

   -- Credit transactions table
   CREATE TABLE credit_transactions (
     transaction_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
     user_id UUID REFERENCES users(user_id) ON DELETE CASCADE,
     type TEXT NOT NULL, -- 'credit' or 'debit'
     amount INTEGER NOT NULL,
     description TEXT,
     related_entity_id UUID,
     related_entity_type TEXT,
     timestamp TIMESTAMP WITH TIME ZONE DEFAULT NOW()
   );

   -- Indexes for performance
   CREATE INDEX idx_users_wallet_address ON users(wallet_address);
   CREATE INDEX idx_agents_user_id ON agents(user_id);
   CREATE INDEX idx_bounties_creator_id ON bounties(creator_id);
   CREATE INDEX idx_bounties_status ON bounties(status);
   CREATE INDEX idx_credit_transactions_user_id ON credit_transactions(user_id);
   ```

5. **Run the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   ```

6. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🏗 Project Structure

```
src/
├── app/                    # Next.js app directory
│   ├── api/               # API routes
│   │   ├── agents/        # Agent management endpoints
│   │   └── bounties/      # Bounty management endpoints
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   ├── page.tsx          # Home page
│   └── providers.tsx     # App providers
├── components/            # React components
│   ├── ui/               # Base UI components
│   ├── AgentCard.tsx     # Agent display component
│   ├── BountyCard.tsx    # Bounty display component
│   └── CreditBalanceDisplay.tsx # Credit management component
├── hooks/                # Custom React hooks
│   └── useWallet.tsx     # Wallet management hook
├── lib/                  # Core libraries
│   ├── supabase.ts       # Database service
│   ├── wallet.ts         # Wallet integration
│   ├── openai.ts         # AI agent execution
│   └── utils.ts          # Utility functions
└── types/                # TypeScript type definitions
    └── index.ts          # Main type definitions
```

## 🔧 Configuration

### Design System
The app uses a comprehensive design system with:
- **Colors**: Primary (Base blue), Accent (teal), semantic colors
- **Typography**: Display, heading, and body text styles
- **Spacing**: Consistent spacing scale (4px, 8px, 16px, 24px)
- **Components**: Modular, reusable UI components

### API Integration
- **Supabase**: Real-time database with row-level security
- **OpenAI**: GPT-4 integration for agent execution
- **Base RPC**: Blockchain interaction for transactions
- **Turnkey**: Optional wallet infrastructure

## 🚀 Deployment

### Vercel Deployment
1. Connect your repository to Vercel
2. Set environment variables in Vercel dashboard
3. Deploy automatically on push to main branch

### Environment Variables for Production
```env
NEXT_PUBLIC_SUPABASE_URL=your_production_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_production_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_production_service_key
OPENAI_API_KEY=your_openai_api_key
NEXT_PUBLIC_BASE_RPC_URL=https://developer-rpc.base.org
NEXT_PUBLIC_APP_URL=https://your-domain.com
```

## 🔐 Security

- **Row Level Security**: Supabase RLS policies protect user data
- **API Validation**: Input validation on all API endpoints
- **Wallet Security**: Non-custodial wallet integration
- **Environment Variables**: Sensitive data stored securely

## 📊 Features Roadmap

### Phase 1 (Current)
- ✅ Basic agent creation and management
- ✅ Bounty marketplace
- ✅ Credit system
- ✅ Wallet integration

### Phase 2 (Planned)
- [ ] Advanced agent optimization tools
- [ ] Batch agent execution
- [ ] Analytics dashboard
- [ ] Mobile app

### Phase 3 (Future)
- [ ] Agent marketplace
- [ ] Cross-chain support
- [ ] Advanced AI models
- [ ] Social features

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

For support, please:
1. Check the [documentation](docs/)
2. Search existing [issues](issues/)
3. Create a new issue if needed

## 🙏 Acknowledgments

- Built on [Base](https://base.org) blockchain
- Powered by [OpenAI](https://openai.com)
- Database by [Supabase](https://supabase.com)
- UI components by [shadcn/ui](https://ui.shadcn.com)
- Styled with [Tailwind CSS](https://tailwindcss.com)

---

**AgentBloom** - Cultivate Your On-Chain Agent Economy 🌱🤖
