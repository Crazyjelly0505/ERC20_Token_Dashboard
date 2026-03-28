# ERC20 Token DApp

My first complete DApp - a simple ERC20 token dashboard with transfer, mint, and burn functions.

## Features

- View wallet balance
- Transfer tokens to others
- Mint new tokens (owner only)
- Burn your tokens

## Tech Stack

- **Smart Contract**: Solidity, Hardhat, OpenZeppelin
- **Frontend**: Next.js, TypeScript, Tailwind CSS
- **Web3**: wagmi, viem, RainbowKit
- **Framework**: Scaffold-ETH 2

## Quick Start

### Prerequisites

- Node.js >= 20.18.3
- Yarn

### Run Locally

1. Install dependencies
```bash
yarn install
```

2. Start local blockchain (Terminal 1)
```bash
yarn chain
```

3. Deploy contract (Terminal 2)
```bash
yarn deploy
```

4. Start frontend (Terminal 3)
```bash
yarn start
```

Visit `http://localhost:3000`

### Run Tests
```bash
yarn hardhat:test
```

## Deployed Contract

**Network**: Sepolia Testnet
**Address**: [`0x2c19769Eb7f0f54f1E9664e443f4c7B401Fedd06`](https://sepolia.etherscan.io/address/0x2c19769Eb7f0f54f1E9664e443f4c7B401Fedd06)

**Token Name**: ERC20_Token | **Symbol**: FIR | **Initial Supply**: 1 FIR

### Functions
| Function | Description | Access |
|----------|-------------|--------|
| `transfer(address, amount)` | Transfer tokens | Anyone |
| `mint(address, amount)` | Mint new tokens | Owner only |
| `burn(amount)` | Burn your tokens | Anyone |

## License

MIT
