# FAIRWORK — Trustless Escrow for Freelancers

**FAIRWORK** is a blockchain-powered escrow system built on Stellar Soroban. It helps freelancers and clients establish transparent work agreements and secure payments without relying on a centralized intermediary.

## The Problem

Freelancers and independent developers face payment uncertainty. A client may refuse to pay after work is completed, while clients may worry about paying before receiving the agreed work.

FAIRWORK addresses this trust gap through a smart-contract-controlled payment workflow.

## How It Works

1. **Create an agreement:** The client records the worker's address, payment token, and agreed amount.
2. **Fund escrow:** The client deposits the agreed funds into the Soroban contract.
3. **Submit work:** The worker submits a 32-byte evidence hash referencing their completed work.
4. **Approve and release:** The client authorizes the contract to transfer the escrowed funds to the worker.

The contract enforces the payment sequence and records the agreement's status on-chain.

## Live Stellar Testnet Demo

The FAIRWORK Soroban contract is deployed on Stellar Testnet.

| Detail | Value |
|---|---|
| Network | Stellar Testnet |
| Contract ID | `CB7P64BYGXIZQ2OMO7XKGZACJMBI7JTB2QMJ5MBTUQC3J4OCAOHW5U23` |
| Payment asset | Native XLM |
| Demonstrated escrow amount | 10 XLM |
| Final state | Funded, submitted, paid |

### Verify the transactions

- [Create agreement](https://stellar.expert/explorer/testnet/tx/41c52deffa87398e945c9f9fded3f4c21a35d3872ffde079ea423df925a04d4d)
- [Fund escrow](https://stellar.expert/explorer/testnet/tx/979b2a9cca869577375885428ed47001131ac9d1ace27398f436490d31e62f7a)
- [Submit work evidence](https://stellar.expert/explorer/testnet/tx/12c390fa87b67dbe97fe09f1cb12ad3272ebd5dd491ae3f28b4a246b7c8bd716)
- [Approve and release payment](https://stellar.expert/explorer/testnet/tx/adb2aebbf3e77ebfd91771fb21287ac9a5757cd52fa518b4935cc6a01eee5808)
- [View deployed contract](https://lab.stellar.org/r/testnet/contract/CB7P64BYGXIZQ2OMO7XKGZACJMBI7JTB2QMJ5MBTUQC3J4OCAOHW5U23)

## Technology Stack

- **Rust** — smart contract implementation
- **Soroban SDK** — Stellar smart contract development
- **Stellar Testnet** — deployment and transaction testing
- **Cargo** — build and test tooling

## Project Structure

```text
fairwork/
├── README.md
└── fairwork-contract/
    ├── Cargo.toml
    └── contracts/
        └── hello-world/
            ├── Cargo.toml
            └── src/
                ├── lib.rs
                └── test.rs
```

## Run the Tests

You need Rust, Cargo, the Stellar CLI, and the `wasm32v1-none` Rust target installed.

From the repository root:

```bash
cd fairwork-contract
cargo test
```

Build the Soroban contract:

```bash
stellar contract build
```

## Current Limitations

This is a hackathon MVP and has not been audited.

- Each deployed contract instance supports one agreement.
- Payment release currently requires client approval.
- There is no built-in dispute resolution, refund, or timeout mechanism.
- The evidence hash records a reference to submitted work; it does not independently verify work quality.
- The demonstrated deployment uses Stellar Testnet and test funds, not real-money mainnet payments.

## Future Improvements

- Multiple agreements managed through a shared contract.
- Dispute resolution and refund mechanisms.
- Deadline and timeout handling.
- A user-friendly web interface for clients and freelancers.
- Better work-evidence submission and verification workflows.

## Vision

FAIRWORK aims to make freelance payments more transparent, accountable, and accessible by using Stellar's fast and low-cost blockchain infrastructure.

**Built for Stellar Hacks: Full Orbit 2026.**
## Live Demo

[Open the FAIRWORK Dashboard](https://obscure-palm-tree-gx45v4gwpgvj3wwv5-5173.app.github.dev/)

## Dashboard Preview

![FAIRWORK Dashboard](frontend/public/fairwork-dashboard.png)
