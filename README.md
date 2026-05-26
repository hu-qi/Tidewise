# Tidewise v0.7

A long-running research swarm with portable memory on Walrus.

Tidewise turns a swarm of agents into a research team that remembers. It coordinates planner, searcher, summarizer, and critic agents around a shared Walrus-backed project memory, while Sui objects define project ownership, agent roles, and commit history.

## What it does

- Creates a research project with an owner wallet.
- Spawns a small agent team for long-running research.
- Stores briefs, notes, sources, traces, and reports through Walrus blob references.
- Records memory commits on Sui for verifiable project history.
- Generates a final report with memory-backed citations.

## Core architecture

```txt
apps/web                 Demo UI and dashboard
packages/agent           Agent team orchestration and memory commit flow
packages/sdk             Tidewise client SDK and shared types
packages/contracts       Sui Move project registry and commit model
scripts                  Demo and deployment helpers
docs                     Architecture and judging materials
```

## Demo flow

1. User enters a research topic, for example `DeepBook Predict opportunity map`.
2. Planner creates tasks.
3. Searcher writes source notes.
4. Summarizer produces a report draft.
5. Critic checks missing evidence.
6. Project memory and report are verified through Sui/Walrus references.

## Development

```bash
pnpm install
pnpm dev
```

## Version

This repository starts with the Tidewise v0.7 core scaffold.
