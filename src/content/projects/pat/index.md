---
title: P.A.T
description: Proprietary AMM launchpad on Uniswap v4 Hooks with TEE-priced async batch swaps, Pyth pull feeds, and plug-in market-maker strategies.
summary: TEE-priced async swap venue on Uniswap v4 that keeps pricing private while preserving composable onchain settlement.
publicationDate: 2025-11-23
year: "2025"
rank: 1
href: https://github.com/Suryansh-23/p.a.t
repo: https://github.com/Suryansh-23/p.a.t
showcase: https://ethglobal.com/showcase/p-a-t-s0c42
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

## What it is

P.A.T is a Uniswap v4-based async swap venue where the pricing logic stays private inside a TEE while settlement remains onchain and composable. It is closer to a curated RFQ-style venue than a public x*y=k pool.

## Problem

Professional market makers want to quote privately, manage inventory actively, and avoid exposing the full strategy surface to the market. Ethereum, on the other hand, is optimized for public execution in adversarial conditions. That mismatch makes single-maker, continuously refreshed venues much harder to express cleanly on the EVM.

The project started with a narrow question: can private pricing and public settlement coexist on Ethereum without giving up composability?

## What I built

P.A.T splits execution into request and settlement phases. Users submit intents onchain, a TEE sequencer computes batch pricing offchain, and settlement happens later through Uniswap v4 hooks. The contracts were designed around escrowed requests, atomic batch settlement, and pluggable strategy adapters so the pricing brain could remain modular.

This makes the project a mix of market-structure design, smart-contract architecture, and execution-surface design. The writing linked to this project goes deeper on the mechanism, but the core product idea is already visible here.

## Why it matters

P.A.T matters because it explores a venue design that is underrepresented on Ethereum: curated liquidity with private quoting and transparent settlement. That is a real market-structure question, not just a hackathon gimmick.

It is also one of the clearest examples on the site of the kind of work I want to be found for: DeFi infrastructure, execution design, and systems that combine offchain intelligence with onchain guarantees.
