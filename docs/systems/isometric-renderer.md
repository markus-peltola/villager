# System: Isometric Renderer & Camera

2.5D isometric PixiJS renderer, projection math, camera controls, and tile picking.

## Source Files

- [src/render/iso.ts](../../src/render/iso.ts) — Pure isometric math (`tileToWorld`, `worldToTile`, `tileDepth`, `pickTileAtWorld`)
- [src/render/camera.ts](../../src/render/camera.ts) — `Camera2D` pan and cursor-anchored zoom
- [src/render/IsoMapRenderer.ts](../../src/render/IsoMapRenderer.ts) — PixiJS v8 renderer, terrain prism drawing, hover/selection highlights, pointer & keyboard input
- [src/render/index.ts](../../src/render/index.ts) — Public barrel API
- [src/ui/IsoCanvas.tsx](../../src/ui/IsoCanvas.tsx) — Thin React host mounting `IsoMapRenderer` and driving the `requestAnimationFrame` loop

## Responsibilities & Invariants

- **Read-only access to simulation:** Reads `WorldMapState` and emits hover/selection callbacks; never mutates simulation state directly.
- **No React imports:** `src/render/` stays framework-agnostic (enforced by ESLint).
- **Elevation-aware picking:** `pickTileAtWorld` checks candidate tiles front-to-back by `tileDepth(x, y)` and elevation so clicking elevated tiles selects the visually front-most diamond.
- **StrictMode-safe lifecycle:** `IsoMapRenderer.destroy()` cancels pending init and cleans up DOM/window listeners and the WebGL/WebGPU context.
