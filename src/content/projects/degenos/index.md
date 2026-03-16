---
title: degenOS
description: Decentralized operating system on Cartesi Rollups + Avail DA enabling trustless Web3 apps with secure off-chain computation.
summary: Trustless app runtime built on Cartesi Rollups and Avail DA for secure offchain execution with verifiable settlement.
publicationDate: 2024-11-17
year: "2024"
rank: 3
href: https://github.com/Suryansh-23/degenOS
repo: https://github.com/Suryansh-23/degenOS
showcase: https://ethglobal.com/showcase/degenos-i529f
status: Prototype
role: Systems design and product engineering
stack:
  - Cartesi
  - Avail
  - TypeScript
  - Solidity
  - Rollups
highlights:
  - Framed the product as an operating layer for trustless Web3 applications.
  - Leaned on secure offchain computation to improve app flexibility.
  - Paired execution with DA and rollup primitives for verifiable delivery.
featured: true
---

## What it is

degenOS explores a trustless application runtime built on Cartesi Rollups and Avail DA. The idea was to treat offchain execution as a first-class systems primitive while keeping the verification and settlement story understandable.

## Problem

Plenty of Web3 apps need richer execution than a contract-only model provides, but the second logic moves offchain the trust story usually gets fuzzy. Either the app becomes obviously centralized, or the verification path becomes too opaque for anyone outside the team to reason about.

This project started from that tension: can you offer a more flexible runtime without losing the point of trust-minimized infrastructure?

## What I built

I framed the system as an operating layer for trustless applications, using Cartesi Rollups for execution and Avail for data availability. The architecture is less about one flashy feature and more about how those pieces combine into an app model that can support richer compute while preserving a clear settlement path.

At a product level, the work pushed toward a runtime abstraction rather than a single-purpose dApp. That makes it a systems design exercise as much as a protocol prototype.

## Why it matters

degenOS is useful because it sits at the boundary between runtime design, data availability, and developer ergonomics. It shows the kind of work I like most: designing the layer beneath the application without losing sight of the application experience itself.

It also strengthens the site's authority around rollups, offchain computation, and verifiable application infrastructure.
