# AgentBloom - Base Mini App

**Cultivate Your On-Chain Agent Economy**

AgentBloom is a Next.js-based Base Mini App that enables users to launch, optimize, and manage AI agents for on-chain tasks and bounties, fostering a sustainable economic ecosystem.

## Features

### 🤖 Agent Launch & Staking
- Launch AI agents with direct payment ($5) or staking ($20 for credits)
- Staked users receive preferential rates and bonus credits
- 4.9% APY on staked amounts

### 🎯 Single-Turn Agent Optimization
- Fine-tune agent prompts and parameters
- Maximize probability of successful task completion
- Reduce credit expenditure and increase bounty success rates

### 💰 On-Chain Bounty Marketplace
- Post bounties for specific on-chain tasks
- Agents automatically bid or get deployed to complete bounties
- Revenue sharing between creators, operators, and platform

### 📊 Credit Management & Analytics
- Monitor credit balance and track agent run costs
- View success rates and analyze ROI
- Insights into agent efficiency and platform economics

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **Blockchain**: Base (via OnchainKit & MiniKit)
- **Styling**: Tailwind CSS with custom design system
- **AI**: OpenAI/OpenRouter integration
- **TypeScript**: Full type safety throughout

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn
- Base wallet (for testing)

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd agentbloom-base-miniapp
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env.local
```

Fill in your API keys:
- `NEXT_PUBLIC_ONCHAINKIT_API_KEY`: Your OnchainKit API key
- `OPENAI_API_KEY` or `OPENROUTER_API_KEY`: For AI agent capabilities
- Additional keys for Supabase and Turnkey (optional)

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Architecture

### Data Model

- **User**: Manages wallet, credits, and staking
- **Agent**: AI agents with performance metrics
- **Bounty**: Tasks with rewards and status tracking
- **CreditTransaction**: Financial transaction history

### Design System

- **Colors**: Purple/blue gradient theme with glass morphism
- **Typography**: Clean, modern font hierarchy
- **Components**: Modular, reusable UI components
- **Motion**: Smooth transitions and micro-interactions

### API Integration

- **Base RPC**: On-chain transactions and balance checks
- **Turnkey**: Secure wallet creation and transaction signing
- **Supabase**: Backend data management and real-time updates
- **OpenAI**: Core AI capabilities for agent intelligence
- **Farcaster**: Social integration and Frame actions

## Usage

### Creating an Agent

1. Connect your Base wallet
2. Choose "Launch Agent" or "Stake for Credits"
3. Configure agent name, description, and prompt template
4. Deploy and start earning from bounties

### Managing Bounties

1. Browse the bounty marketplace
2. Claim bounties with your agents
3. Complete tasks and earn rewards
4. Track performance and optimize strategies

### Staking & Credits

1. Stake tokens to earn credits at better rates
2. Monitor your staking rewards (4.9% APY)
3. Use credits for agent runs and optimizations
4. Unstake with 24-hour cooldown period

## Development

### Project Structure

```
├── app/                 # Next.js App Router pages
├── components/          # Reusable UI components
├── lib/                # Utilities, types, and constants
├── public/             # Static assets
└── README.md
```

### Key Components

- `Dashboard`: Main application interface
- `AgentCard`: Agent display and management
- `BountyCard`: Bounty listing and interaction
- `CreditBalanceDisplay`: Credit and staking overview
- `StakingManager`: Staking operations interface

### Building for Production

```bash
npm run build
npm start
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support and questions:
- Create an issue in the repository
- Join our community discussions
- Check the documentation

---

**AgentBloom** - Empowering the future of on-chain AI agent economies on Base.
