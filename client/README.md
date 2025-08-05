# Aptos NFT Subscription Platform

A full-stack NFT subscription platform built on the Aptos blockchain, featuring subscription-based access through NFTs with various tiers, renewals, and benefit redemption.

## 🌟 Features

- **NFT-Based Subscriptions**: Mint subscription NFTs that grant time-based access to exclusive content
- **Multiple Tiers**: Bronze, Silver, Gold, and Platinum subscription levels with different benefits
- **Wallet Integration**: Connect with Aptos wallets for seamless transactions
- **Subscription Management**: View active subscriptions, renewal dates, and remaining time
- **Benefit Redemption**: Claim rewards and access exclusive content based on tier
- **On-Chain Tracking**: Smart contracts manage access rights and durations
- **Beautiful UI**: Modern, responsive design with Aptos-inspired theming

## 🏗️ Architecture

### Frontend
- **React + TypeScript**: Type-safe component development
- **Tailwind CSS**: Utility-first styling with custom design system
- **shadcn/ui**: High-quality, accessible UI components
- **Zustand/React Query**: State management and data fetching

### Smart Contracts (Move)
The platform uses Move smart contracts on Aptos for:
- Subscription NFT minting and management
- Access control and tier verification
- Renewal and expiry tracking
- Benefit distribution logic

## 🎨 Subscription Tiers

| Tier | Price | Duration | Benefits |
|------|-------|----------|----------|
| **Bronze** | 5 APT | 30 days | Basic content, forum access, newsletter |
| **Silver** | 15 APT | 30 days | Premium content, webinars, priority support |
| **Gold** | 30 APT | 30 days | VIP content, mentoring, exclusive NFT drops |
| **Platinum** | 50 APT | 30 days | All benefits + lifetime access, revenue sharing |

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ and npm
- Aptos CLI
- Aptos wallet (Petra, Martian, etc.)

### Frontend Setup
```bash
# Clone the repository
git clone <your-repo-url>
cd aptos-subscription-platform

# Install dependencies
npm install

# Start development server
npm run dev
```

### Smart Contract Deployment

1. **Initialize Move Project**
```bash
# Create Move project structure
mkdir contracts
cd contracts
aptos move init --name subscription_nfts
```

2. **Contract Structure**
```
contracts/
├── Move.toml
└── sources/
    ├── subscription_nft.move
    ├── subscription_manager.move
    └── access_control.move
```

3. **Key Contract Functions**

**subscription_nft.move**
```move
module subscription_nfts::subscription_nft {
    use std::string;
    use aptos_framework::object;
    use aptos_token_objects::token;

    struct SubscriptionNFT has key {
        tier: u8,
        expiry_timestamp: u64,
        benefits_claimed: vector<string::String>,
        renewal_count: u64,
    }

    public entry fun mint_subscription(
        creator: &signer,
        to: address,
        tier: u8,
        duration_days: u64,
    ) acquires SubscriptionNFT {
        // Minting logic
    }

    public fun is_subscription_active(
        subscription_addr: address
    ): bool acquires SubscriptionNFT {
        // Check if subscription is still valid
    }

    public entry fun renew_subscription(
        owner: &signer,
        subscription_addr: address,
        additional_days: u64,
    ) acquires SubscriptionNFT {
        // Renewal logic
    }
}
```

**subscription_manager.move**
```move
module subscription_nfts::subscription_manager {
    use std::vector;
    use aptos_framework::timestamp;

    struct TierConfig has store {
        price: u64,
        duration: u64,
        benefits: vector<string::String>,
    }

    struct SubscriptionManager has key {
        tiers: vector<TierConfig>,
        total_subscriptions: u64,
        active_subscriptions: u64,
    }

    public entry fun initialize_manager(admin: &signer) {
        // Initialize subscription manager
    }

    public fun get_tier_price(tier: u8): u64 {
        // Return tier pricing
    }

    public fun verify_access(
        user: address,
        required_tier: u8
    ): bool {
        // Verify user has required access level
    }
}
```

4. **Deploy to Devnet**
```bash
# Compile contracts
aptos move compile

# Deploy to devnet
aptos move publish --profile devnet

# Initialize the subscription manager
aptos move run --function-id "YOUR_ADDRESS::subscription_manager::initialize_manager" --profile devnet
```

### Environment Setup

Create `.env.local` file:
```env
VITE_APTOS_NETWORK=devnet
VITE_CONTRACT_ADDRESS=0x1234567890abcdef1234567890abcdef12345678
VITE_APTOS_NODE_URL=https://fullnode.devnet.aptoslabs.com/v1
VITE_APTOS_FAUCET_URL=https://faucet.devnet.aptoslabs.com
```

## 🔧 Development

### Frontend Development
```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

### Smart Contract Development
```bash
# Compile contracts
cd contracts
aptos move compile

# Run tests
aptos move test

# Deploy to devnet
aptos move publish --profile devnet
```

## 📱 Usage

### For Users

1. **Connect Wallet**: Click "Connect Wallet" to link your Aptos wallet
2. **Browse Tiers**: Explore different subscription tiers in the marketplace
3. **Mint NFT**: Select a tier and mint your subscription NFT
4. **Access Benefits**: Use the dashboard to view and redeem benefits
5. **Manage Subscriptions**: Track expiry dates and renew subscriptions

### For Developers

1. **Integration**: Use the contract ABI to integrate with existing apps
2. **Custom Tiers**: Modify tier configurations in the smart contract
3. **Benefit System**: Implement custom benefit verification logic
4. **Analytics**: Track subscription metrics and user engagement

## 🔐 Security Features

- **On-Chain Verification**: All access rights verified through smart contracts
- **Tamper-Proof**: Subscription data stored immutably on Aptos blockchain
- **Wallet Security**: Non-custodial approach - users control their NFTs
- **Automated Expiry**: Time-based access control handled by smart contracts

## 🌐 Deployment

### Frontend (Vercel/Netlify)
```bash
# Build the project
npm run build

# Deploy to your preferred platform
# Vercel: vercel deploy
# Netlify: netlify deploy --prod --dir=dist
```

### Smart Contracts (Aptos Devnet)
```bash
# Deploy to devnet
aptos move publish --profile devnet

# For mainnet deployment
aptos move publish --profile mainnet
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🔗 Resources

- [Aptos Documentation](https://aptos.dev/)
- [Move Language Guide](https://move-language.github.io/move/)
- [Aptos TypeScript SDK](https://github.com/aptos-labs/aptos-ts-sdk)
- [Petra Wallet](https://petra.app/)

## 📞 Support

For support and questions:
- Create an issue in this repository
- Join our [Discord community](https://discord.gg/aptoslabs)
- Follow us on [Twitter](https://twitter.com/aptoslabs)

---

Built with ❤️ for the Aptos ecosystem