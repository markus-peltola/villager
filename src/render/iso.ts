import { getTile, type TileCoord, type WorldMapState } from '../sim';

export const TILE_WIDTH = 64;
export const TILE_HEIGHT = 32;
export const ELEVATION_STEP = 6;
export const TILE_THICKNESS = 10;

export interface ScreenPoint {
  readonly x: number;
  readonly y: number;
}

/**
 * Projects isometric grid coordinates (x, y) and elevation to world-space pixel
 * coordinates representing the center of the tile's top diamond face.
 */
export function tileToWorld(x: number, y: number, elevation = 0): ScreenPoint {
  const halfW = TILE_WIDTH / 2;
  const halfH = TILE_HEIGHT / 2;
  return {
    x: (x - y) * halfW,
    y: (x + y) * halfH - elevation * ELEVATION_STEP,
  };
}

/**
 * Inverse projection from a world-space point on a plane of given elevation
 * to the nearest integer tile coordinate.
 */
export function worldToTile(worldX: number, worldY: number, elevation = 0): TileCoord {
  const halfW = TILE_WIDTH / 2;
  const halfH = TILE_HEIGHT / 2;
  const adjustedY = worldY + elevation * ELEVATION_STEP;

  const gx = (worldX / halfW + adjustedY / halfH) / 2;
  const gy = (adjustedY / halfH - worldX / halfW) / 2;

  return {
    x: Math.round(gx),
    y: Math.round(gy),
  };
}

/**
 * Painter's algorithm depth key (higher draws in front).
 */
export function tileDepth(x: number, y: number): number {
  return x + y;
}

/**
 * Checks whether a world-space point lies inside a tile's top diamond face.
 */
export function isPointInTileDiamond(
  worldX: number,
  worldY: number,
  tileX: number,
  tileY: number,
  elevation: number,
): boolean {
  const center = tileToWorld(tileX, tileY, elevation);
  const dx = Math.abs(worldX - center.x) / (TILE_WIDTH / 2);
  const dy = Math.abs(worldY - center.y) / (TILE_HEIGHT / 2);
  return dx + dy <= 1.0001;
}

/**
 * Picks the front-most tile whose top face contains (worldX, worldY),
 * accounting for tile elevations.
 */
export function pickTileAtWorld(
  worldX: number,
  worldY: number,
  map: WorldMapState,
): TileCoord | null {
  // Check baseline ground estimate and a small neighborhood sorted front-to-back.
  const base = worldToTile(worldX, worldY, 1);
  let bestMatch: { coord: TileCoord; depth: number } | null = null;

  for (let dy = -2; dy <= 2; dy++) {
    for (let dx = -2; dx <= 2; dx++) {
      const tx = base.x + dx;
      const ty = base.y + dy;
      const tile = getTile(map, tx, ty);
      if (!tile) continue;

      if (isPointInTileDiamond(worldX, worldY, tx, ty, tile.elevation)) {
        const depth = tileDepth(tx, ty) * 10 + tile.elevation;
        if (!bestMatch || depth > bestMatch.depth) {
          bestMatch = { coord: { x: tx, y: ty }, depth };
        }
      }
    }
  }

  return bestMatch ? bestMatch.coord : null;
}
