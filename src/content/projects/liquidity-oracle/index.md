---
title: Liquidity Oracle
description: Uniswap v4 Hooks + EigenLayer AVS oracle extracting spread, depth, and HHI; Rust/TypeScript indexer and a React dashboard.
summary: Liquidity telemetry stack for Uniswap v4 that measures spread, depth, and concentration and makes the signal usable through dashboards and indexing.
publicationDate: 2025-03-30
year: "2025"
rank: 4
href: https://github.com/Suryansh-23/liquidity-oracle
repo: https://github.com/Suryansh-23/liquidity-oracle
status: Prototype
role: Protocol design, data pipeline, and dashboard engineering
stack:
  - Uniswap v4
  - EigenLayer
  - Rust
  - TypeScript
  - React
highlights:
  - Extracted liquidity quality metrics such as spread, depth, and HHI.
  - Built the indexing and visualization layer around the oracle signal.
  - Connected protocol instrumentation to an operator-verifiable AVS design.
featured: true
---

## What it is

Liquidity Oracle is a telemetry stack for measuring liquidity quality on Uniswap v4. It tracks spread, depth, and concentration, then exposes those signals through indexing and dashboards so they can be acted on instead of hand-waved.

## Problem

Liquidity is usually described in vague terms such as "deep" or "good" even though routing, execution quality, and venue design depend on measurable properties. Without instrumentation, it is hard to compare pools or reason about market structure beyond anecdotes.

The project started from that gap: make liquidity quality observable in a form that is useful to both builders and operators.

## What I built

I combined Uniswap v4 hooks, an EigenLayer-oriented oracle design, a Rust and TypeScript indexing pipeline, and a React dashboard. The resulting stack extracts metrics like spread, depth, and HHI, then packages them in a way that supports monitoring and interpretation instead of raw data dumps.

This is one of the cleaner examples on the site of protocol work extending into data infrastructure and product presentation.

## Why it matters

Liquidity Oracle matters because execution quality should be measurable. Once the metrics are visible, venue design and routing decisions become easier to ground in evidence.

It also pairs naturally with my writing on infra and search efficiency because the same instinct is present in both places: take an invisible systems problem and make it legible.
