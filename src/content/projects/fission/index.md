---
title: Fission
description: Extends 1inch Fusion+ cross-chain atomic swaps to Sui with full recoverability.
summary: Cross-chain swap extension that brings 1inch Fusion+ style recoverable atomic execution to Sui.
publicationDate: 2025-08-03
year: "2025"
rank: 6
href: https://github.com/Suryansh-23/fission
repo: https://github.com/Suryansh-23/fission
status: Prototype
role: Protocol integration and cross-chain execution design
stack:
  - Sui
  - 1inch Fusion+
  - Cross-chain swaps
  - TypeScript
highlights:
  - Extended Fusion+ ideas into the Sui execution model.
  - Focused on recoverability as a first-class cross-chain UX requirement.
  - Mapped atomic swap flows onto a new chain environment.
---

## What it is

Fission extends the Fusion+ style of cross-chain atomic execution into Sui. The main design emphasis is recoverability, so broken or interrupted swap flows do not become a hidden footnote in the user experience.

## Problem

Cross-chain demos often optimize for the happy path: the trade works, the relay behaves, and everyone moves on. Production reality is less forgiving. Messages stall, chains differ in behavior, and partial execution becomes the thing users actually remember.

That makes recoverability a design requirement, not a polishing pass. This project starts from that premise.

## What I built

I mapped 1inch Fusion+ style ideas onto Sui's execution environment and focused on what it means to preserve atomicity and fallback behavior across that boundary. The work was not just protocol integration; it was adaptation of an execution model into a different chain context with different assumptions.

The resulting prototype is useful as a technical case study in cross-chain execution design, especially around where guarantees hold and where user-facing recovery needs to be explicit.

## Why it matters

Fission matters because credible cross-chain UX begins with failure handling. If a system cannot explain what happens when something goes wrong, the happy path is not enough.

That focus on execution guarantees and operational edge cases aligns closely with the kind of infra work I want to be found for.
