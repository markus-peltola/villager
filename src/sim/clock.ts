import type { ActiveSimSpeed, ClockSnapshot, Season, SimDate } from './types';

export const START_YEAR = 1100;
export const DAYS_PER_MONTH = 30;
export const MONTHS_PER_YEAR = 12;
export const DAYS_PER_YEAR = DAYS_PER_MONTH * MONTHS_PER_YEAR;
export const DEFAULT_MS_PER_TICK = 1000;
export const MAX_DELTA_MS = 250;

const SEASONS: readonly Season[] = ['Spring', 'Summer', 'Autumn', 'Winter'];

export function tickToSimDate(tick: number): SimDate {
  const safeTick = Math.max(0, Math.floor(tick));
  const yearOffset = Math.floor(safeTick / DAYS_PER_YEAR);
  const dayOfYear = safeTick % DAYS_PER_YEAR;
  const monthIndex = Math.floor(dayOfYear / DAYS_PER_MONTH);
  const day = (dayOfYear % DAYS_PER_MONTH) + 1;
  const season = SEASONS[Math.floor(monthIndex / 3)] ?? 'Spring';

  return {
    year: START_YEAR + yearOffset,
    month: monthIndex + 1,
    day,
    season,
  };
}

export function formatSimDate(date: SimDate): string {
  return `Year ${date.year} · ${date.season} · Day ${date.day}`;
}

export interface SimulationClockOptions {
  msPerTick?: number;
  initialPaused?: boolean;
  initialSpeed?: ActiveSimSpeed;
}

export class SimulationClock {
  private tick = 0;
  private paused: boolean;
  private speed: ActiveSimSpeed;
  private readonly msPerTick: number;
  private accumulatorMs = 0;

  constructor(options: SimulationClockOptions = {}) {
    this.msPerTick = options.msPerTick ?? DEFAULT_MS_PER_TICK;
    this.paused = options.initialPaused ?? false;
    this.speed = options.initialSpeed ?? 1;
  }

  public advance(deltaMs: number): number {
    if (this.paused || deltaMs <= 0) {
      return 0;
    }

    const clampedDelta = Math.min(deltaMs, MAX_DELTA_MS);
    this.accumulatorMs += clampedDelta * this.speed;

    let ticksAdvanced = 0;
    while (this.accumulatorMs >= this.msPerTick) {
      this.accumulatorMs -= this.msPerTick;
      this.tick += 1;
      ticksAdvanced += 1;
    }

    return ticksAdvanced;
  }

  public stepOnce(): number {
    this.accumulatorMs = 0;
    this.tick += 1;
    return 1;
  }

  public pause(): void {
    this.paused = true;
  }

  public resume(): void {
    this.paused = false;
  }

  public togglePause(): void {
    this.paused = !this.paused;
  }

  public setSpeed(speed: ActiveSimSpeed): void {
    this.speed = speed;
  }

  public getTick(): number {
    return this.tick;
  }

  public isPaused(): boolean {
    return this.paused;
  }

  public getSpeed(): ActiveSimSpeed {
    return this.speed;
  }

  public getSnapshot(): ClockSnapshot {
    return {
      tick: this.tick,
      paused: this.paused,
      speed: this.speed,
      date: tickToSimDate(this.tick),
    };
  }
}
