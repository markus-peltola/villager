# Documentation Index

Use this index as a routing table. Read only the documents relevant to your current task.

## Core Project Docs

| Document | Purpose | When to read |
| --- | --- | --- |
| [current_status.md](./current_status.md) | Active phase, completed milestones, and immediate next steps | Start of every session |
| [grand_vision.md](./grand_vision.md) | Long-term game vision, pillars, and scope | Design questions or feature planning |
| [master_plan.md](./master_plan.md) | Phased roadmap from Phase 0 to Medieval MVP | Checking roadmap or starting a new phase |
| [architecture.md](./architecture.md) | Module boundaries, dependency rules, and simulation loop | Adding new modules or crossing system boundaries |

## Architecture Decisions (`docs/decisions/`)

Short records explaining *why* key technical choices were made. Read only when touching related infrastructure.

- [001-tech-stack.md](./decisions/001-tech-stack.md) — Browser TypeScript stack (Node 24, TS 6.0, Vite 8, PixiJS 8, React 19, Vitest 5, ESLint 10)

## System Specs (`docs/systems/`)

One concise doc per game system, listing its responsibilities, invariants, public interfaces, and exact source paths. Read only the system(s) you are modifying.

| System | Doc | Primary Code Paths |
| --- | --- | --- |
| Simulation Core | [simulation-core.md](./systems/simulation-core.md) | `src/sim/`, `src/data/terrain.ts` |
| Isometric Renderer & Camera | [isometric-renderer.md](./systems/isometric-renderer.md) | `src/render/`, `src/ui/IsoCanvas.tsx` |
