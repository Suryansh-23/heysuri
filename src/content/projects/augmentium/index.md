---
title: Augmentium
description: Decentralized stablecoin pegged 1:1 to gold on a Cosmos‑SDK chain; CW‑20 token on Mantrachain with robust tokenomics and collateralization.
summary: Gold-pegged decentralized stablecoin experiment built on Cosmos tooling with tokenomics and collateral mechanics designed around hard-asset exposure.
publicationDate: 2024-04-07
year: "2024"
href: https://github.com/Suryansh-23/augmentium
repo: https://github.com/Suryansh-23/augmentium
status: Prototype
role: Protocol design and economic modeling
stack:
  - Cosmos SDK
  - CW-20
  - Stablecoins
  - Tokenomics
highlights:
  - Explored a gold-backed stable asset model.
  - Designed around collateralization and tokenomic constraints.
  - Implemented on Cosmos-native rails with CW-20 compatibility.
---

## What it is

Augmentium is a stablecoin prototype pegged to gold rather than fiat. The project explores what a decentralized hard-asset reference could look like when the design center is collateral discipline and tokenomics, not just another dollar synthetic.

## Problem

Most stablecoin experiments default to the same target: hold a dollar peg, then debate collateral mix and liquidation rules. That leaves a narrower but interesting design space underexplored: assets that aim for a different reference entirely while still keeping the system legible enough to reason about.

The question here was straightforward: if the peg target is gold, how do the collateral assumptions, mint-redeem logic, and incentive design shift?

## What I built

The project frames a gold-pegged stable asset on Cosmos-style rails using CW-20 compatibility. I focused on the token's economic shape first, then on how the onchain representation and collateral mechanics should support that shape without turning the design into a marketing-only narrative.

At the product level, this became an exercise in matching mechanism design to implementation constraints. The result is a protocol prototype that can be discussed in terms of issuance, collateral, and system health rather than just the asset story.

## Why it matters

Stablecoin work is rarely just a smart-contract problem. It is usually a mechanism-design problem with contracts attached. Augmentium was useful because it forced the conversation toward economic structure, not just token plumbing.

It also broadens the portfolio beyond EVM-heavy work and into protocol design questions where the most important decisions are economic before they are technical.
