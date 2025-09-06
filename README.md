# AgentBloom - Base Mini App

**Cultivate Your On-Chain Agent Economy**

AgentBloom is a Next.js-based Base Mini App that enables users to launch, optimize, and manage AI agents for on-chain tasks and bounties, fostering a sustainable economic ecosystem.

## Features

### 🤖 Agent Launch & Staking
- Launch AI agents with direct payment ($5 USDC) or staking ($20 USDC for credits)
- Payments processed via x402 protocol on Base network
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
- **Payments**: x402-axios for USDC payments on Base
- **Wallet**: Wagmi for wallet client integration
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

**Note**: The x402 payment integration uses wagmi's useWalletClient hook and requires a connected Base wallet for USDC payments.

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
- **x402-axios**: USDC payment processing on Base network
- **Wagmi**: Wallet client integration for transaction signing
- **Turnkey**: Secure wallet creation and transaction signing
- **Supabase**: Backend data management and real-time updates
- **OpenAI**: Core AI capabilities for agent intelligence
- **Farcaster**: Social integration and Frame actions

### X402 Payment Integration

The application implements the x402 payment protocol for seamless USDC transactions on Base:

#### Features
- **Agent Launch Payments**: $5 USDC payments for launching AI agents
- **Staking Payments**: $20 USDC payments for staking and earning credits
- **Real-time Balance**: Live USDC balance display with refresh functionality
- **Transaction Monitoring**: Real-time transaction confirmation tracking
- **Error Handling**: Comprehensive error handling with user-friendly messages
- **Payment Events**: Event-driven architecture for payment status updates

#### Implementation Details
- Uses `wagmi`'s `useWalletClient` hook for wallet integration
- USDC contract address: `0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913` (Base)
- Payment amounts: $5 USDC (agent launch), $20 USDC (staking)
- Transaction confirmations tracked via Base network
- Payment modal UI with step-by-step flow
- Test panel for verifying integration (accessible via "X402 Tests" tab)

#### Key Components
- `lib/x402.ts`: Core x402 integration and payment processor
- `lib/hooks/useX402Payment.ts`: React hook for payment operations
- `components/PaymentModal.tsx`: Payment flow UI component
- `components/USDCBalanceDisplay.tsx`: USDC balance display component
- `components/X402TestPanel.tsx`: Testing interface for x402 integration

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
