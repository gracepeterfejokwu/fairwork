# FAIRWORK — Trustless Escrow for Freelancers

**FAIRWORK** is a blockchain-powered escrow platform built on Stellar Soroban. It helps freelancers and clients establish transparent work agreements and secure payments without relying on a centralized intermediary.

By using smart contracts to manage escrow, FAIRWORK creates a structured payment process that protects both clients and freelancers.

## The Problem

Freelancers and independent developers often face payment uncertainty.

- Freelancers risk completing work without receiving payment.
- Clients risk paying upfront without receiving the agreed work.
- Traditional freelance platforms often introduce centralized control, fees, and additional trust requirements.

FAIRWORK addresses this trust gap through a smart-contract-controlled payment workflow on Stellar.

## The Solution: How FAIRWORK Works

1. **Create an agreement:** The client records the worker's address, payment token, and agreed amount.
2. **Fund escrow:** The client deposits the agreed funds into the Soroban smart contract.
3. **Submit work:** The worker submits a 32-byte evidence hash referencing their completed work.
4. **Approve and release:** The client authorizes the contract to transfer the escrowed funds to the worker.

The smart contract enforces the payment sequence and records the agreement's status on-chain.

## Live Demo

**Try FAIRWORK:** [Open the FAIRWORK Dashboard](https://fairwork-kst4.vercel.app/)

The dashboard retrieves live agreement data from Stellar Testnet.

![FAIRWORK Dashboard](frontend/public/fairwork-dashboard.png)

## Stellar Testnet Deployment

The FAIRWORK Soroban contract is deployed and demonstrated on Stellar Testnet.

| Detail | Value |
|---|---|
| Blockchain | Stellar |
| Network | Stellar Testnet |
| Contract ID | `CB7P64BYGXIZQ2OMO7XKGZACJMBI7JTB2QMJ5MBTUQC3J4OCAOHW5U23` |
| Payment asset | Native XLM |
| Demonstrated escrow amount | 10 XLM |
| Final agreement state | Funded, submitted, and paid |

### Verify the On-Chain Transactions

The complete escrow lifecycle has been executed and can be independently verified:

- [Create agreement](https://stellar.expert/explorer/testnet/tx/41c52deffa87398e945c9f9fded3f4c21a35d3872ffde079ea423df925a04d4d)
- [Fund escrow](https://stellar.expert/explorer/testnet/tx/979b2a9cca869577375885428ed47001131ac9d1ace27398f436490d31e62f7a)
- [Submit work evidence](https://stellar.expert/explorer/testnet/tx/12c390fa87b67dbe97fe09f1cb12ad3272ebd5dd491ae3f28b4a246b7c8bd716)
- [Approve and release payment](https://stellar.expert/explorer/testnet/tx/adb2aebbf3e77ebfd91771fb21287ac9a5757cd52fa518b4935cc6a01eee5808)
- [View deployed Soroban contract](https://lab.stellar.org/r/testnet/contract/CB7P64BYGXIZQ2OMO7XKGZACJMBI7JTB2QMJ5MBTUQC3J4OCAOHW5U23)

## Technology Stack

### Smart Contract
- **Rust** — smart contract implementation.
- **Soroban SDK** — Stellar smart contract development.
- **Stellar Testnet** — contract deployment and transaction testing.
- **Cargo** — build and test tooling.

### Frontend
- **React** — user interface.
- **TypeScript** — application logic and type safety.
- **Vite** — frontend development and build tooling.
- **Lucide React** — interface icons.
- **Stellar JavaScript SDK** — interaction with the Soroban contract.
- **Vercel** — frontend deployment.

## Project Structure

```text
fairwork/
├── README.md
├── fairwork-contract/
│   ├── Cargo.toml
│   └── contracts/
│       └── hello-world/
│           ├── Cargo.toml
│           └── src/
│               ├── lib.rs
│               └── test.rs
└── frontend/
    ├── public/
    │   └── fairwork-dashboard.png
    ├── src/
    │   ├── App.tsx
    │   ├── index.css
    │   └── stellar.ts
    ├── package.json
    └── index.html
```

## Run the Smart Contract Tests

Requirements:
- Rust and Cargo
- Stellar CLI
- `wasm32v1-none` Rust target

From the repository root:

```bash
cd fairwork-contract
cargo test
```

Build the Soroban contract:

```bash
stellar contract build
```

## Run the Frontend Locally

Requirements: Node.js and npm.

From the repository root:

```bash
cd frontend
npm install
npm run dev
```

To create a production build:

```bash
npm run build
```

## Current Limitations

FAIRWORK is a hackathon MVP and has not undergone a formal security audit.

- Each deployed contract instance currently supports one agreement.
- Creating additional agreements through the dashboard is not enabled.
- Payment release requires client approval.
- There is no built-in dispute resolution, refund, or timeout mechanism.
- The evidence hash records a reference to submitted work; it does not independently verify work quality.
- The current deployment uses Stellar Testnet and test funds, not real-money Mainnet payments.
- The dashboard currently provides read-only access to the deployed agreement.

## Future Improvements

- Multiple agreements managed through a shared contract.
- Wallet connection and transaction signing.
- Dispute resolution and refund mechanisms.
- Deadline and timeout handling.
- Improved work-evidence submission and verification workflows.
- Production security audit and Mainnet deployment.

## Vision

FAIRWORK aims to make freelance payments more transparent, accountable, and accessible by using Stellar's fast and low-cost blockchain infrastructure.

**Built for Stellar Hacks: Full Orbit 2026.**