# Architecture

This document defines the top-level module layout, strict dependency boundaries, and data flow. Read this before creating new modules or wiring systems together.

## Layer Map

```text
src/
├── data/     # Pure static definitions (terrain, buildings, professions, events)
├── sim/      # Headless simulation engine (time, map, village, villagers, families, events)
├── render/   # PixiJS 2D/2.5D isometric renderer, projection math, camera
├── ui/       # React HUD, inspection panels, event modals, family tree
└── main.tsx  # Browser entry point
```

## Dependency Rules (Enforced by ESLint)

Dependencies flow strictly downward:

```text
ui  ──►  render
 │         │
 ▼         ▼
sim ──►  data
```

- **`src/data/`** may not import from `sim/`, `render/`, or `ui/`.
- **`src/sim/`** may import only from `sim/` and `data/`. It must **never** import `render/`, `ui/`, `pixi.js`, `react`, or browser DOM globals.
- **`src/render/`** may import from `render/`, `sim/`, `data/`, and `pixi.js`. It must **never** import `ui/` or `react`, and must treat simulation state as read-only.
- **`src/ui/`** orchestrates the simulation loop, mounts the renderer canvas, reads snapshots/state from `sim/`, and dispatches user commands back to `sim/`.

## Simulation Loop & Time Model

- The simulation advances via fixed-step ticks inside `SimulationEngine.update(deltaMs)`.
- Real elapsed frame time (`deltaMs`, clamped to prevent spiral-of-death spikes when tabs sleep) is multiplied by the active speed (`0` when paused, `1x`, `2x`, `5x`) and accumulated into fixed simulation ticks.
- **Calendar (Medieval baseline):** `1 tick = 1 in-game day`, `30 days = 1 month`, `12 months (360 days) = 1 year`, starting in **Year 1100** (Spring, Day 1).
- All random generation in `src/sim/` uses an explicit seeded PRNG (`createRng(seed)`) so runs are reproducible and unit-testable.

## Adding a New System

1. Put simulation state and logic in `src/sim/<system>/` with an explicit public entry point.
2. Put static content definitions in `src/data/<system>.ts` (or JSON).
3. Add a concise spec in `docs/systems/<system>.md` and register it in [docs/INDEX.md](./INDEX.md).
4. Write headless Vitest unit tests alongside the module (`*.test.ts`).
