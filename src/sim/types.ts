import type { TerrainType } from '../data/terrain';

export type ActiveSimSpeed = 1 | 2 | 5;

export type Season = 'Spring' | 'Summer' | 'Autumn' | 'Winter';

export interface SimDate {
  readonly year: number;
  readonly month: number; // 1..12
  readonly day: number; // 1..30
  readonly season: Season;
}

export interface ClockSnapshot {
  readonly tick: number;
  readonly paused: boolean;
  readonly speed: ActiveSimSpeed;
  readonly date: SimDate;
}

export interface TileCoord {
  readonly x: number;
  readonly y: number;
}

export interface Tile {
  readonly x: number;
  readonly y: number;
  readonly terrain: TerrainType;
  readonly elevation: number;
}

export interface WorldMapState {
  readonly width: number;
  readonly height: number;
  readonly seed: number;
  readonly tiles: readonly Tile[];
}

export interface WorldSnapshot {
  readonly clock: ClockSnapshot;
  readonly map: {
    readonly width: number;
    readonly height: number;
    readonly seed: number;
  };
}
