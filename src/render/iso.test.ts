import { describe, expect, it } from 'vitest';
import { generateWorldMap } from '../sim';
import { Camera2D } from './camera';
import { pickTileAtWorld, tileToWorld, worldToTile } from './iso';

describe('isometric projection', () => {
  it('round-trips tile centers accurately at any elevation', () => {
    for (const [x, y, elevation] of [
      [0, 0, 0],
      [7, 12, 1],
      [15, 3, 2],
    ] as const) {
      const world = tileToWorld(x, y, elevation);
      expect(worldToTile(world.x, world.y, elevation)).toEqual({ x, y });
    }
  });

  it('picks the exact tile at its projected center on a generated map', () => {
    const map = generateWorldMap(16, 16, 1100);
    for (const tile of map.tiles) {
      const center = tileToWorld(tile.x, tile.y, tile.elevation);
      const picked = pickTileAtWorld(center.x, center.y, map);
      expect(picked).toEqual({ x: tile.x, y: tile.y });
    }
  });
});

describe('Camera2D', () => {
  it('keeps the world point under the cursor stationary when zooming', () => {
    const camera = new Camera2D();
    camera.centerOnWorldPoint(120, 80, 1000, 600);

    const screenX = 340;
    const screenY = 210;
    const before = camera.screenToWorld(screenX, screenY);

    camera.zoomAtScreenPoint(1.5, screenX, screenY);
    const after = camera.screenToWorld(screenX, screenY);

    expect(after.x).toBeCloseTo(before.x, 6);
    expect(after.y).toBeCloseTo(before.y, 6);
  });
});
