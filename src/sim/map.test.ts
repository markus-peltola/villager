import { describe, expect, it } from 'vitest';
import { SimulationEngine } from './engine';
import { generateWorldMap, getTile, isInBounds } from './map';

describe('generateWorldMap', () => {
  it('generates identical maps for the same seed', () => {
    const a = generateWorldMap(16, 16, 42);
    const b = generateWorldMap(16, 16, 42);
    expect(a).toEqual(b);
  });

  it('places a dirt crossroads at the map center and respects bounds', () => {
    const map = generateWorldMap(20, 20, 1100);
    expect(map.tiles).toHaveLength(400);
    expect(getTile(map, 10, 10)?.terrain).toBe('dirt');
    expect(isInBounds(map, -1, 0)).toBe(false);
    expect(isInBounds(map, 20, 0)).toBe(false);
    expect(getTile(map, 20, 0)).toBeUndefined();
  });
});

describe('SimulationEngine', () => {
  it('notifies subscribers on tick advance and clock controls', () => {
    const engine = new SimulationEngine({ clock: { msPerTick: 100 } });
    const snapshots: number[] = [];
    const unsubscribe = engine.subscribe((snap) => snapshots.push(snap.clock.tick));

    engine.update(100);
    engine.pause();
    engine.stepOnce();
    unsubscribe();
    engine.stepOnce();

    expect(snapshots).toEqual([1, 1, 2]);
    expect(engine.getSnapshot().clock.tick).toBe(3);
  });
});
