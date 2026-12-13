import { TERRAIN_DEFINITIONS, type TerrainType } from '../data/terrain';
import { createRng } from './rng';
import type { Tile, WorldMapState } from './types';

export const DEFAULT_MAP_WIDTH = 24;
export const DEFAULT_MAP_HEIGHT = 24;
export const DEFAULT_WORLD_SEED = 1100;

export function isInBounds(map: Pick<WorldMapState, 'width' | 'height'>, x: number, y: number): boolean {
  return x >= 0 && y >= 0 && x < map.width && y < map.height;
}

export function getTile(map: WorldMapState, x: number, y: number): Tile | undefined {
  if (!isInBounds(map, x, y)) {
    return undefined;
  }
  return map.tiles[y * map.width + x];
}

/**
 * Generates a deterministic medieval valley map:
 * - A gentle winding stream across the eastern/southern flank
 * - Open grass & fertile meadows around the center (ready for village settlement)
 * - A small dirt crossroads in the center
 * - Surrounding woodland on the outer rim
 */
export function generateWorldMap(
  width = DEFAULT_MAP_WIDTH,
  height = DEFAULT_MAP_HEIGHT,
  seed = DEFAULT_WORLD_SEED,
): WorldMapState {
  const rng = createRng(seed);
  const centerX = Math.floor(width / 2);
  const centerY = Math.floor(height / 2);
  const streamPhase = rng() * Math.PI * 2;
  const streamBaseY = Math.floor(height * 0.78);

  const tiles: Tile[] = [];

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const noise = rng();
      const dx = x - centerX;
      const dy = y - centerY;
      const distFromCenter = Math.hypot(dx, dy);
      const maxRadius = Math.min(width, height) * 0.5;

      const streamCenterY = streamBaseY + Math.sin(x * 0.35 + streamPhase) * 1.4;
      const isStream = Math.abs(y - streamCenterY) <= 0.85;
      const isCrossroad =
        (x === centerX && Math.abs(dy) <= 4) || (y === centerY && Math.abs(dx) <= 4);

      let terrain: TerrainType = 'grass';

      if (isStream) {
        terrain = 'water';
      } else if (isCrossroad) {
        terrain = 'dirt';
      } else if (distFromCenter > maxRadius * 0.72 + (noise - 0.5) * 2.4) {
        terrain = 'forest';
      } else if (distFromCenter < maxRadius * 0.45 && noise > 0.58) {
        terrain = 'meadow';
      } else if (noise > 0.88 && distFromCenter > 4.5) {
        terrain = 'forest';
      }

      const def = TERRAIN_DEFINITIONS[terrain];
      tiles.push({
        x,
        y,
        terrain,
        elevation: def.elevation,
      });
    }
  }

  return {
    width,
    height,
    seed,
    tiles,
  };
}
