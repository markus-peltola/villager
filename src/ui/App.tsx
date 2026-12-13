import { useCallback, useEffect, useRef, useState } from 'react';
import type { IsoMapRenderer } from '../render';
import {
  SimulationEngine,
  type ActiveSimSpeed,
  type TileCoord,
  type WorldSnapshot,
} from '../sim';
import { IsoCanvas } from './IsoCanvas';
import { TileInspector } from './TileInspector';
import { TopBar } from './TopBar';

export function App() {
  const [engine] = useState(() => new SimulationEngine());
  const [snapshot, setSnapshot] = useState<WorldSnapshot>(() => engine.getSnapshot());
  const [hoveredCoord, setHoveredCoord] = useState<TileCoord | null>(null);
  const [selectedCoord, setSelectedCoord] = useState<TileCoord | null>(null);
  const rendererRef = useRef<IsoMapRenderer | null>(null);

  useEffect(() => {
    return engine.subscribe(setSnapshot);
  }, [engine]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.code !== 'Space') return;
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      e.preventDefault();
      engine.togglePause();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [engine]);

  const handleSetSpeed = useCallback(
    (speed: ActiveSimSpeed) => {
      engine.setSpeed(speed);
      engine.resume();
    },
    [engine],
  );

  const handleTogglePause = useCallback(() => {
    engine.togglePause();
  }, [engine]);

  const handleStepOnce = useCallback(() => {
    engine.stepOnce();
  }, [engine]);

  const handleResetView = useCallback(() => {
    rendererRef.current?.resetView();
  }, []);

  const handleRendererReady = useCallback((renderer: IsoMapRenderer | null) => {
    rendererRef.current = renderer;
  }, []);

  const selectedTile = selectedCoord
    ? (engine.getTileAt(selectedCoord.x, selectedCoord.y) ?? null)
    : null;
  const hoveredTile = hoveredCoord
    ? (engine.getTileAt(hoveredCoord.x, hoveredCoord.y) ?? null)
    : null;

  return (
    <div className="app-root">
      <IsoCanvas
        engine={engine}
        onHoverTile={setHoveredCoord}
        onSelectTile={setSelectedCoord}
        onRendererReady={handleRendererReady}
      />

      <div className="hud-overlay">
        <TopBar
          clock={snapshot.clock}
          onTogglePause={handleTogglePause}
          onStepOnce={handleStepOnce}
          onSetSpeed={handleSetSpeed}
          onResetView={handleResetView}
        />

        <TileInspector selectedTile={selectedTile} hoveredTile={hoveredTile} />
      </div>
    </div>
  );
}
