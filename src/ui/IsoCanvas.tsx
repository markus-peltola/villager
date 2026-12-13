import { useEffect, useRef } from 'react';
import { IsoMapRenderer } from '../render';
import type { SimulationEngine, TileCoord } from '../sim';

interface IsoCanvasProps {
  engine: SimulationEngine;
  onHoverTile: (coord: TileCoord | null) => void;
  onSelectTile: (coord: TileCoord | null) => void;
  onRendererReady?: (renderer: IsoMapRenderer | null) => void;
}

export function IsoCanvas({
  engine,
  onHoverTile,
  onSelectTile,
  onRendererReady,
}: IsoCanvasProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const callbacksRef = useRef({ onHoverTile, onSelectTile, onRendererReady });

  useEffect(() => {
    callbacksRef.current = { onHoverTile, onSelectTile, onRendererReady };
  }, [onHoverTile, onSelectTile, onRendererReady]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const renderer = new IsoMapRenderer(engine.getMap(), {
      onHoverTile: (coord) => callbacksRef.current.onHoverTile(coord),
      onSelectTile: (coord) => callbacksRef.current.onSelectTile(coord),
    });

    let rafId = 0;
    let lastTime = performance.now();

    void renderer.init(container).then(() => {
      callbacksRef.current.onRendererReady?.(renderer);
    });

    const frame = (now: number) => {
      const deltaMs = now - lastTime;
      lastTime = now;
      engine.update(deltaMs);
      renderer.update(deltaMs);
      rafId = window.requestAnimationFrame(frame);
    };
    rafId = window.requestAnimationFrame(frame);

    return () => {
      window.cancelAnimationFrame(rafId);
      callbacksRef.current.onRendererReady?.(null);
      renderer.destroy();
    };
  }, [engine]);

  return <div ref={containerRef} className="iso-canvas-container" />;
}
