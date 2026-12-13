# Agent Guide

This project is built incrementally with AI assistance. **Do not read the entire codebase or all docs**—use this file and [docs/INDEX.md](./docs/INDEX.md) to load only the context relevant to your current task.

## How to Start a Task

1. Read [docs/current_status.md](./docs/current_status.md) to see the active phase and immediate priorities.
2. Check [docs/INDEX.md](./docs/INDEX.md) to find the exact doc(s) and source folder(s) for the system you are working on.
3. Read **only** the relevant system doc(s) and files inside that module's boundary (plus shared types if needed).

## Game Design Authority

- **The prompter (user) is the main Game Designer.** All game mechanics and design decisions must come from the prompter unless they explicitly ask the agent to design or decide them.
- **Always ask on mechanic decisions:** Whenever an agent faces an unspecified game mechanic decision (rules, formulas, progression, balance, player choices, or gameplay behavior), do not invent or assume it—stop and ask the prompter first (you may offer concise options or trade-offs to help them decide).

## Context & Modularity Rules

- **Strict layer separation:** Keep simulation logic completely decoupled from rendering and UI. Simulation modules must never import rendering or UI code.
- **Small, focused docs:** Keep each doc concise (aim for < 150 lines) and factual. Link to code paths instead of pasting large code blocks.
- **Keep the map up to date:** Whenever you add or modify a system, architecture decision, or milestone:
  - Update or create the corresponding file in `docs/systems/` or `docs/decisions/`.
  - Register any new doc in [docs/INDEX.md](./docs/INDEX.md).
  - Update [docs/current_status.md](./docs/current_status.md) when a milestone or active focus changes.
