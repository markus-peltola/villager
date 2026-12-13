import { TERRAIN_DEFINITIONS } from '../data/terrain';
import type { Tile } from '../sim';

interface TileInspectorProps {
  selectedTile: Tile | null;
  hoveredTile: Tile | null;
}

export function TileInspector({ selectedTile, hoveredTile }: TileInspectorProps) {
  const tile = selectedTile ?? hoveredTile;
  const modeLabel = selectedTile ? 'Selected Tile' : 'Hovered Tile';

  return (
    <aside className="hud-panel tile-inspector">
      {tile ? (
        <>
          <div className="inspector-header">
            <span className="inspector-mode">{modeLabel}</span>
            <span className="inspector-coords">
              ({tile.x}, {tile.y})
            </span>
          </div>
          <div className="inspector-title">{TERRAIN_DEFINITIONS[tile.terrain].label}</div>
          <p className="inspector-desc">{TERRAIN_DEFINITIONS[tile.terrain].description}</p>
          <div className="inspector-meta">
            <span>{TERRAIN_DEFINITIONS[tile.terrain].buildable ? 'Buildable' : 'Unbuildable'}</span>
            <span>Elevation {tile.elevation}</span>
          </div>
        </>
      ) : (
        <div className="inspector-empty">
          <div className="inspector-title">Medieval Valley</div>
          <p className="inspector-desc">Hover or click any tile to inspect the terrain.</p>
        </div>
      )}

      <div className="controls-hint">Drag / WASD: Pan · Scroll: Zoom · Space: Pause</div>
    </aside>
  );
}
