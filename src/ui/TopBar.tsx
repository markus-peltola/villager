import { formatSimDate, type ActiveSimSpeed, type ClockSnapshot } from '../sim';

interface TopBarProps {
  clock: ClockSnapshot;
  onTogglePause: () => void;
  onStepOnce: () => void;
  onSetSpeed: (speed: ActiveSimSpeed) => void;
  onResetView: () => void;
}

const SPEEDS: readonly ActiveSimSpeed[] = [1, 2, 5];

export function TopBar({
  clock,
  onTogglePause,
  onStepOnce,
  onSetSpeed,
  onResetView,
}: TopBarProps) {
  return (
    <header className="hud-panel top-bar">
      <div className="top-bar-brand">
        <span className="brand-title">Villager</span>
        <span className="phase-badge">Phase 0 · Sandbox</span>
      </div>

      <div className="top-bar-date">
        <span className="date-text">{formatSimDate(clock.date)}</span>
        <span className="tick-text">Tick {clock.tick}</span>
      </div>

      <div className="top-bar-controls">
        <button
          type="button"
          className={`hud-btn ${clock.paused ? 'hud-btn-accent' : ''}`}
          onClick={onTogglePause}
          title="Play / Pause (Space)"
        >
          {clock.paused ? '▶ Play' : '⏸ Pause'}
        </button>

        <button
          type="button"
          className="hud-btn"
          onClick={onStepOnce}
          disabled={!clock.paused}
          title="Advance 1 day while paused"
        >
          +1d
        </button>

        <div className="speed-group" role="group" aria-label="Simulation speed">
          {SPEEDS.map((speed) => (
            <button
              key={speed}
              type="button"
              className={`hud-btn ${!clock.paused && clock.speed === speed ? 'hud-btn-active' : ''}`}
              onClick={() => onSetSpeed(speed)}
            >
              {speed}x
            </button>
          ))}
        </div>

        <button type="button" className="hud-btn" onClick={onResetView} title="Center camera on valley">
          Center
        </button>
      </div>
    </header>
  );
}
