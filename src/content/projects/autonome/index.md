---
title: Autonome
description: Agentic payments + identity stack with x402 gating, ENS subnames, Chainlink verification, and Hypergraph indexing.
summary: Agentic payments and identity stack that combines gated access, naming, verification, and indexed activity into one developer surface.
publicationDate: 2025-09-28
year: "2025"
rank: 2
href: https://github.com/Suryansh-23/autonome
repo: https://github.com/Suryansh-23/autonome
showcase: https://ethglobal.com/showcase/autonome-d8cxe
status: Hackathon project
role: Product engineering and full-stack integration
stack:
  - TypeScript
  - x402
  - ENS
  - Chainlink
  - Hypergraph
highlights:
  - Combined agentic payments and identity primitives into a cohesive workflow.
  - Used ENS subnames and Chainlink verification to strengthen user identity.
  - Indexed activity for downstream developer and product use cases.
featured: true
---

## What it is

Autonome combines agentic payments, naming, verification, and indexed activity into one stack. Instead of treating those pieces as separate integrations, the project makes them behave like one product surface for agent-native applications.

## Problem

Most agent demos get one part right and ignore the rest. They can act, but they do not have a durable identity. They can expose an API, but access control and payment gating live somewhere else. They can verify credentials, but that proof does not travel through the rest of the system cleanly.

That fragmentation is fine for a demo, but it breaks quickly when you want a credible developer platform. The job here was to collapse those primitives into one coherent flow.

## What I built

Autonome ties together x402-style payment gating, ENS subnames for identity, Chainlink-backed verification, and Hypergraph indexing for activity. The product shape matters as much as the integrations: the point was to make agent identity, access, and usage history feel connected by default.

From a systems perspective, this is a full-stack integration project. The interesting work was not any single primitive in isolation; it was the contract between those primitives and the developer experience exposed on top.

## Why it matters

Agent systems become more believable when identity and payments are treated as infrastructure instead of accessories. Autonome shows how that can look in a compact but usable stack.

It is also a good example of the work I want the site to own topically: agentic systems, crypto rails, and developer-facing infrastructure that bridges protocol pieces into a product.
