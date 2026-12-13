import { SimulationClock, type SimulationClockOptions } from './clock';
import {
  DEFAULT_MAP_HEIGHT,
  DEFAULT_MAP_WIDTH,
  DEFAULT_WORLD_SEED,
  generateWorldMap,
  getTile,
} from './map';
import type { ActiveSimSpeed, Tile, WorldMapState, WorldSnapshot } from './types';

export type WorldListener = (snapshot: WorldSnapshot) => void;

export interface SimulationEngineOptions {
  width?: number;
  height?: number;
  seed?: number;
  clock?: SimulationClockOptions;
}

export class SimulationEngine {
  private readonly clock: SimulationClock;
  private readonly map: WorldMapState;
  private readonly listeners = new Set<WorldListener>();

  constructor(options: SimulationEngineOptions = {}) {
    this.clock = new SimulationClock(options.clock);
    this.map = generateWorldMap(
      options.width ?? DEFAULT_MAP_WIDTH,
      options.height ?? DEFAULT_MAP_HEIGHT,
      options.seed ?? DEFAULT_WORLD_SEED,
    );
  }

  public update(deltaMs: number): number {
    const ticksAdvanced = this.clock.advance(deltaMs);
    if (ticksAdvanced > 0) {
      for (let i = 0; i < ticksAdvanced; i++) {
        this.onTick();
      }
      this.emit();
    }
    return ticksAdvanced;
  }

  public stepOnce(): void {
    this.clock.stepOnce();
    this.onTick();
    this.emit();
  }

  public pause(): void {
    if (!this.clock.isPaused()) {
      this.clock.pause();
      this.emit();
    }
  }

  public resume(): void {
    if (this.clock.isPaused()) {
      this.clock.resume();
      this.emit();
    }
  }

  public togglePause(): void {
    this.clock.togglePause();
    this.emit();
  }

  public setSpeed(speed: ActiveSimSpeed): void {
    if (this.clock.getSpeed() !== speed) {
      this.clock.setSpeed(speed);
      this.emit();
    }
  }

  public getMap(): WorldMapState {
    return this.map;
  }

  public getTileAt(x: number, y: number): Tile | undefined {
    return getTile(this.map, x, y);
  }

  public getSnapshot(): WorldSnapshot {
    return {
      clock: this.clock.getSnapshot(),
      map: {
        width: this.map.width,
        height: this.map.height,
        seed: this.map.seed,
      },
    };
  }

  public subscribe(listener: WorldListener): () => void {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  private onTick(): void {
    // Phase 1+ simulation subsystems (village growth, villagers, events) hook in here.
  }

  private emit(): void {
    const snapshot = this.getSnapshot();
    for (const listener of this.listeners) {
      listener(snapshot);
    }
  }
}
