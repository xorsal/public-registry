# Public Registry

Aztec v4 smart contract project — a public registry with offchain scripts and web frontend.

## Prerequisites

- Node.js 22+
- Yarn 1.22+
- Aztec CLI (install via `aztec-up`)

```bash
curl -s https://install.aztec.network | VERSION=4.1.0-rc.4 bash
aztec-up
```

## Quick Start

```bash
# Install dependencies
yarn install

# Compile Noir contracts & generate TypeScript bindings
yarn build:contracts

# Start the Aztec sandbox (in a separate terminal)
yarn workspace @aztec-app/offchain sandbox:start

# Run integration tests
yarn test:js

# Deploy to local sandbox
yarn deploy

# Start the web app
yarn dev
```

## Project Structure

```
packages/
  contracts/   — Noir smart contracts (PublicRegistry)
  offchain/    — Node.js scripts, tests, and bot skeleton
  web/         — React + Vite frontend with EmbeddedWallet
```
