# Master Plan

This document translates [grand_vision.md](./grand_vision.md) into an incremental, milestone-driven development roadmap. Each phase is designed to produce a runnable, testable build so complexity is layered safely over time.

---

## Guiding Principles

1. **Simulation first, decoupled from visuals:** Keep the core simulation (time, settlement growth, villagers, families, economy, events) cleanly separated from rendering and UI. This makes the simulation easier to test, balance, and evolve.
2. **Living world before player agency:** Build an autonomous village that grows and breathes on its own first, then drop the player's family into it.
3. **Data-driven content:** Define buildings, professions, traits, and events in structured data files so adding medieval content—and eventually Renaissance+ eras—requires minimal code changes.
4. **Playable milestones:** Every phase ends with a tangible, observable milestone rather than unfinished scaffolding.

---

## Phase 0: Tech Stack, Architecture & Project Setup

**Goal:** Lock in the technical foundation and get a minimal isometric sandbox running.

- **Key Decisions:**
  - Target platform (Web browser vs. Desktop native).
  - Engine/rendering stack for 2D/2.5D isometric graphics and rich *Crusader Kings*-style UI (menus, family trees, event cards).
  - Programming language, state management, and data format for content definitions.
- **Tasks:**
  - Document architecture & tech stack choice (e.g., in `docs/architecture.md`).
  - Initialize project repository, build pipeline, linter, and automated test runner.
  - Implement core simulation clock (real-time ticks, pause, and speed multipliers).
  - Build a minimal isometric tile map with camera pan/zoom and tile picking.
- **Milestone Deliverable:** A running empty isometric map with camera controls, a working simulation clock, and a passing test setup.

---

## Phase 1: Autonomous Village Growth (No Player Yet)

**Goal:** Prove the "living, growing settlement" pillar before introducing player control.

- **Tasks:**
  - Create terrain and settlement layout (village center, buildable plots, surrounding lands).
  - Implement settlement growth simulation: growth cannot be halted, but its pace responds to modifiers (prosperity, events, resources).
  - Add building construction and housing evolution (simple huts upgrading into wealthier house styles over time).
  - Add community infrastructure triggers: as the settlement grows, it develops needs for key buildings (church, market, artisan workshops) and constructs them.
  - Add basic debug/observer HUD showing village stats (year, population, prosperity, building count).
- **Milestone Deliverable:** An observable "ant-farm" simulation where a fledgling medieval settlement naturally expands from a handful of huts into a town.

---

## Phase 2: Living Villagers & Daily Routines

**Goal:** Populate the growing village with autonomous people who give it life.

- **Tasks:**
  - Model villager entities (age, health, wealth, household, occupation).
  - Implement demographic lifecycle: births, aging, marriages, deaths, and newcomers settling in.
  - Simulate real-time daily routines (moving between home, work, and community buildings).
  - Add inspection UI: click any villager or building to inspect its inhabitants, wealth, and status.
- **Milestone Deliverable:** A visibly bustling village where villagers live out their lives and households rise or fade organically.

---

## Phase 3: The Player's Family & Generational Play

**Goal:** Introduce the player as the head of a single family line within the living village.

- **Tasks:**
  - Implement starting scenario: settling into the young village as an ordinary villager with a simple job and a modest home.
  - Implement head-of-family control: the player acts as the current head while other family members live autonomously.
  - Add household finances (income, upkeep, savings) and home upgrades.
  - Implement succession: when the family head dies, control passes to an heir; if no heir survives, the run ends with a generational summary/chronicle.
  - Add basic family tree / household overview UI.
- **Milestone Deliverable:** A playable multi-generational loop where you guide a family line inside the growing village.

---

## Phase 4: Events, Choices & Consequences

**Goal:** Deliver the *Crusader Kings*-style emergent storytelling and high-stakes decision-making.

- **Tasks:**
  - Build a data-driven event engine supporting triggers (family state, village state, traits, random chance) and chained outcomes.
  - Build the event UI for presenting dilemmas, choices, odds, and consequences.
  - Add character traits, relationships, and local reputation.
  - Introduce misfortune and risk (illness, poor harvests, accidents, rivalries) so bad luck or poor choices can genuinely derail or end a family line.
- **Milestone Deliverable:** Dynamic events continuously shape the village and your family, creating memorable stories of triumph and ruin.

---

## Phase 5: Professions, Trades & Pioneering Businesses

**Goal:** Connect village growth directly to player ambition and social mobility.

- **Tasks:**
  - Tie professions to settlement buildings so new infrastructure unlocks new career paths and apprenticeships.
  - Allow the player to pioneer the first business of a new trade when the town's state allows it and the player has the means.
  - Connect businesses and local roles to village prosperity, growth pace, and civic influence/power.
- **Milestone Deliverable:** A full medieval progression arc—from humble settler to master artisan, wealthy merchant, or local power broker.

---

## Phase 6: Medieval MVP Polish

**Goal:** Turn the working systems into a cohesive, replayable Medieval MVP.

- **Tasks:**
  - Implement save/load support.
  - Expand medieval content library (housing tiers, buildings, professions, and a deep pool of events).
  - Balance pacing (real-time speed, lifespan vs. village growth rate, economy, event cadence).
  - Art, UI/UX, and audio polish pass.
- **Milestone Deliverable:** A complete, playable Medieval MVP faithful to the Grand Vision.

---

## Post-MVP Horizon

- **Era Progression:** Extend the timeline beyond the medieval era into the Renaissance and later ages, introducing new architecture, professions, institutions, and historical events on top of the data-driven foundation.

---

## Immediate Next Step

Start **Phase 0** by deciding on the target platform and tech stack, then scaffolding the project with an isometric map and simulation clock.
