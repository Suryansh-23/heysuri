---
title: P.A.T
description: Proprietary AMM launchpad on Uniswap v4 Hooks with TEE-priced async batch swaps, Pyth pull feeds, and plug-in market-maker strategies.
summary: TEE-priced async swap venue on Uniswap v4 that keeps pricing private while preserving composable onchain settlement.
publicationDate: 2025-11-23
rank: 1
href: https://github.com/Suryansh-23/p.a.t
status: Prototype
role: Product architecture, smart contracts, and execution design
stack:
  - Solidity
  - Uniswap v4
  - Pyth
  - Oasis
  - TypeScript
highlights:
  - Split swaps into request and settlement phases for async execution.
  - Used TEEs to keep market-making logic private without giving up onchain settlement.
  - Added pluggable strategy adapters for different pricing and risk models.
featured: true
---
