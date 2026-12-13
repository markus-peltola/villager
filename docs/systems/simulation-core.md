# System: Simulation Core

Headless, deterministic simulation kernel managing world time, map state, and tick orchestration.

## Source Files

- [src/sim/types.ts](../../src/sim/types.ts) — Shared types (`SimDate`, `ClockSnapshot`, `Tile`, `WorldMapState`, `WorldSnapshot`)
- [src/sim/rng.ts](../../src/sim/rng.ts) — Deterministic Mulberry32 PRNG (`createRng`)
- [src/sim/clock.ts](../../src/sim/clock.ts) — `SimulationClock`, medieval calendar conversion (`tickToSimDate`, `formatSimDate`)
- [src/sim/map.ts](../../src/sim/map.ts) — `generateWorldMap`, `getTile`, `isInBounds`
- [src/sim/engine.ts](../../src/sim/engine.ts) — `SimulationEngine` orchestrator & pub-sub snapshot emitter
- [src/sim/index.ts](../../src/sim/index.ts) — Public barrel API
- [src/data/terrain.ts](../../src/data/terrain.ts) — Static terrain definitions (`TERRAIN_DEFINITIONS`)

## Responsibilities & Invariants

- **Zero UI/renderer coupling:** Must never import `pixi.js`, `react`, `src/render/`, or `src/ui/` (enforced by ESLint).
- **Deterministic generation:** Given the same `(width, height, seed)`, `generateWorldMap` always produces identical tiles.
- **Clamped frame deltas:** `SimulationClock.advance(deltaMs)` clamps deltas to `250ms` max so backgrounded browser tabs do not cause simulation spikes.
- **Calendar:** `1 tick = 1 day`, `30 days = 1 month`, `360 days = 1 year`, starting at `Year 1100 · Spring · Day 1`.

## Extension Points (Phase 1+)

- `SimulationEngine.onTick()` is the entry point for future per-day subsystems (settlement growth, villagers, economy, events).
- Add new subsystem state to `SimulationEngine` and expose read-only summaries via `WorldSnapshot`.
