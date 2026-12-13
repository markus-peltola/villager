# Current Status

- **Active Phase:** Phase 0 Complete → Ready for **Phase 1 — Autonomous Village Growth**
- **Current Focus:** Verify the Phase 0 sandbox in the browser (`npm run dev`), then design and build Phase 1 (autonomous medieval settlement growth without the player).

## Completed
- Defined long-term vision in [grand_vision.md](./grand_vision.md).
- Created phased roadmap in [master_plan.md](./master_plan.md).
- Set up modular AI-friendly documentation structure ([AGENTS.md](../AGENTS.md), [INDEX.md](./INDEX.md), [architecture.md](./architecture.md), [001-tech-stack.md](./decisions/001-tech-stack.md)).
- Completed **Phase 0**:
  - Scaffolded Vite 8 + TypeScript 6.0 + React 19 + PixiJS 8 + Vitest 5 + ESLint 10 with enforced layer-boundary rules.
  - Built headless simulation core (`SimulationEngine`, `SimulationClock`, seeded `generateWorldMap`).
  - Built 2.5D isometric PixiJS renderer with drag/WASD pan, cursor zoom, and elevation-aware tile picking.
  - Built React HUD (`TopBar` clock/speed controls + `TileInspector`).
  - Added 12 passing Vitest unit tests and verified `typecheck`, `lint`, `test`, and `build`.

## Next Up (Phase 1)
1. Design Phase 1 data schemas and simulation spec (`docs/systems/village-growth.md`): huts, houses (wealth tiers), community buildings (church, market, workshops), and growth drivers.
2. Implement autonomous village expansion & building upgrades inside `src/sim/village/`.
3. Render medieval buildings on the isometric map and add an observer HUD for village stats.
