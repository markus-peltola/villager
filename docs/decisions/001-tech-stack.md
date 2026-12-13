# ADR 001: Tech Stack & Runtime

- **Status:** Accepted
- **Date:** 2026-12-13
- **Phase:** Phase 0

## Decision

Build the game as a browser-based TypeScript application using:

- **Runtime & Package Manager:** Node.js 24 LTS + npm
- **Language:** TypeScript 6.0 (`~6.0.3`) with strict compiler settings
- **Build & Dev Tooling:** Vite 8 + `@vitejs/plugin-react`
- **2D/2.5D Isometric Renderer:** PixiJS 8 (`pixi.js`)
- **UI Layer:** React 19 + modular CSS
- **Testing:** Vitest 5 (headless unit & simulation tests)
- **Linting:** ESLint 10 + `typescript-eslint` 8 (including layer-boundary import rules)

## Rationale

1. **Strategy/UI fit:** The *Crusader Kings*-style family tree, event modals, and inspection panels are much faster to build and iterate on in React + CSS than inside a traditional game engine's UI toolkit.
2. **Decoupled, headless simulation:** Pure TypeScript in `src/sim/` runs with zero browser or canvas dependencies, allowing fast deterministic Vitest runs without launching a GUI.
3. **Lightweight renderer:** PixiJS handles high-performance WebGL/WebGPU 2D/2.5D isometric rendering without imposing an opinionated game loop or physics engine.
4. **AI-friendly tooling:** Strong static types, plain text source files (no opaque editor scene formats), and automated linting/tests give fast feedback loops.
5. **Why TypeScript 6.0 instead of 7.0 (for now):** TypeScript 7.0 is available, but `typescript-eslint@8` currently targets `typescript < 6.1.0`. TypeScript 6.0 is the official bridge release that enforces modern strict defaults while keeping full ESLint ecosystem compatibility, making a future upgrade to TS 7 straightforward once tooling catches up.
6. **Why Node 24 + npm:** Node 24 is Active LTS, natively supported by Vite 8 and Vitest 5, and avoids adding extra runtime setup friction.

## Consequences

- Isometric projection, depth sorting, and camera controls live in a small, explicit `src/render/` module rather than a visual tilemap editor.
- The game runs directly in modern browsers and can later be packaged for desktop (e.g., via Tauri or Electron) if desired.
