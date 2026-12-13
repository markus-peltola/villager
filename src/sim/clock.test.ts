import { describe, expect, it } from 'vitest';
import {
  DAYS_PER_YEAR,
  MAX_DELTA_MS,
  START_YEAR,
  SimulationClock,
  formatSimDate,
  tickToSimDate,
} from './clock';

describe('tickToSimDate', () => {
  it('starts at Year 1100, Spring, Day 1 on tick 0', () => {
    const date = tickToSimDate(0);
    expect(date).toEqual({ year: START_YEAR, month: 1, day: 1, season: 'Spring' });
    expect(formatSimDate(date)).toBe('Year 1100 · Spring · Day 1');
  });

  it('transitions seasons every 3 months (90 days)', () => {
    expect(tickToSimDate(89).season).toBe('Spring');
    expect(tickToSimDate(90).season).toBe('Summer');
    expect(tickToSimDate(180).season).toBe('Autumn');
    expect(tickToSimDate(270).season).toBe('Winter');
  });

  it('rolls over to the next year after 360 days', () => {
    expect(tickToSimDate(DAYS_PER_YEAR)).toEqual({
      year: START_YEAR + 1,
      month: 1,
      day: 1,
      season: 'Spring',
    });
  });
});

describe('SimulationClock', () => {
  it('advances ticks based on speed multiplier', () => {
    const clock = new SimulationClock({ msPerTick: 100, initialSpeed: 2 });
    expect(clock.advance(50)).toBe(1);
    expect(clock.getTick()).toBe(1);
    expect(clock.advance(25)).toBe(0);
    expect(clock.advance(25)).toBe(1);
    expect(clock.getTick()).toBe(2);
  });

  it('does not advance while paused, but supports stepOnce', () => {
    const clock = new SimulationClock({ msPerTick: 100, initialPaused: true });
    expect(clock.advance(200)).toBe(0);
    expect(clock.getTick()).toBe(0);

    clock.stepOnce();
    expect(clock.getTick()).toBe(1);
    expect(clock.isPaused()).toBe(true);
  });

  it('clamps large delta spikes to MAX_DELTA_MS', () => {
    const clock = new SimulationClock({ msPerTick: 100, initialSpeed: 1 });
    const ticks = clock.advance(10_000);
    expect(ticks).toBe(Math.floor(MAX_DELTA_MS / 100));
  });
});
