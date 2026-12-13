import { Application, Container, Graphics } from 'pixi.js';
import { TERRAIN_DEFINITIONS } from '../data/terrain';
import { getTile, type Tile, type TileCoord, type WorldMapState } from '../sim';
import { Camera2D } from './camera';
import {
  ELEVATION_STEP,
  TILE_HEIGHT,
  TILE_THICKNESS,
  TILE_WIDTH,
  pickTileAtWorld,
  tileToWorld,
} from './iso';

export interface IsoMapRendererCallbacks {
  onHoverTile?: (coord: TileCoord | null) => void;
  onSelectTile?: (coord: TileCoord | null) => void;
}

const DRAG_THRESHOLD_PX = 5;
const KEY_PAN_SPEED_PX_PER_SEC = 480;

export class IsoMapRenderer {
  private app: Application | null = null;
  private worldContainer: Container | null = null;
  private highlightGraphics: Graphics | null = null;
  private readonly camera = new Camera2D();
  private readonly map: WorldMapState;
  private readonly callbacks: IsoMapRendererCallbacks;

  private hoveredTile: TileCoord | null = null;
  private selectedTile: TileCoord | null = null;

  private isPointerDown = false;
  private didDrag = false;
  private dragStartX = 0;
  private dragStartY = 0;
  private lastPointerX = 0;
  private lastPointerY = 0;
  private readonly pressedKeys = new Set<string>();
  private cleanupListeners: (() => void) | null = null;
  private destroyed = false;

  constructor(map: WorldMapState, callbacks: IsoMapRendererCallbacks = {}) {
    this.map = map;
    this.callbacks = callbacks;
  }

  public async init(container: HTMLElement): Promise<void> {
    const app = new Application();
    await app.init({
      resizeTo: container,
      background: 0x1a2024,
      antialias: true,
      autoDensity: true,
      resolution: window.devicePixelRatio || 1,
    });

    if (this.destroyed) {
      app.destroy(true);
      return;
    }

    this.app = app;
    container.innerHTML = '';
    container.appendChild(app.canvas);
    app.canvas.style.display = 'block';
    app.canvas.style.cursor = 'grab';

    const worldContainer = new Container();
    this.worldContainer = worldContainer;
    app.stage.addChild(worldContainer);

    const terrainLayer = new Graphics();
    this.drawTerrain(terrainLayer);
    worldContainer.addChild(terrainLayer);

    const highlightGraphics = new Graphics();
    this.highlightGraphics = highlightGraphics;
    worldContainer.addChild(highlightGraphics);

    const center = tileToWorld(this.map.width / 2, this.map.height / 2, 1);
    this.camera.zoom = 1.15;
    this.camera.centerOnWorldPoint(center.x, center.y, container.clientWidth, container.clientHeight);
    this.syncCameraTransform();

    this.attachInputListeners(app.canvas);
  }

  public update(deltaMs: number): void {
    if (this.destroyed || !this.worldContainer) return;

    const dtSec = Math.min(deltaMs, 100) / 1000;
    let panX = 0;
    let panY = 0;

    if (this.pressedKeys.has('KeyW') || this.pressedKeys.has('ArrowUp')) panY += 1;
    if (this.pressedKeys.has('KeyS') || this.pressedKeys.has('ArrowDown')) panY -= 1;
    if (this.pressedKeys.has('KeyA') || this.pressedKeys.has('ArrowLeft')) panX += 1;
    if (this.pressedKeys.has('KeyD') || this.pressedKeys.has('ArrowRight')) panX -= 1;

    if (panX !== 0 || panY !== 0) {
      const length = Math.hypot(panX, panY);
      this.camera.panBy(
        (panX / length) * KEY_PAN_SPEED_PX_PER_SEC * dtSec,
        (panY / length) * KEY_PAN_SPEED_PX_PER_SEC * dtSec,
      );
      this.syncCameraTransform();
    }
  }

  public resetView(): void {
    if (!this.app) return;
    const center = tileToWorld(this.map.width / 2, this.map.height / 2, 1);
    this.camera.zoom = 1.15;
    this.camera.centerOnWorldPoint(center.x, center.y, this.app.screen.width, this.app.screen.height);
    this.syncCameraTransform();
  }

  public destroy(): void {
    this.destroyed = true;
    this.cleanupListeners?.();
    this.cleanupListeners = null;
    if (this.app) {
      this.app.destroy(true, { children: true });
      this.app = null;
    }
    this.worldContainer = null;
    this.highlightGraphics = null;
  }

  private drawTerrain(g: Graphics): void {
    const halfW = TILE_WIDTH / 2;
    const halfH = TILE_HEIGHT / 2;

    // Draw back-to-front by (x + y) so elevated tiles naturally overlap those behind them.
    const sortedTiles: Tile[] = [...this.map.tiles].sort((a, b) => a.x + a.y - (b.x + b.y));

    for (const tile of sortedTiles) {
      const def = TERRAIN_DEFINITIONS[tile.terrain];
      const center = tileToWorld(tile.x, tile.y, tile.elevation);
      const thickness = TILE_THICKNESS + tile.elevation * ELEVATION_STEP;

      const topX = center.x;
      const topY = center.y - halfH;
      const rightX = center.x + halfW;
      const rightY = center.y;
      const bottomX = center.x;
      const bottomY = center.y + halfH;
      const leftX = center.x - halfW;
      const leftY = center.y;

      // Left face (slightly brighter shadow)
      g.poly([leftX, leftY, bottomX, bottomY, bottomX, bottomY + thickness, leftX, leftY + thickness])
        .fill(def.sideColor);

      // Right face (deeper shadow)
      g.poly([rightX, rightY, bottomX, bottomY, bottomX, bottomY + thickness, rightX, rightY + thickness])
        .fill(darkenColor(def.sideColor, 0.84));

      // Top diamond face
      g.poly([topX, topY, rightX, rightY, bottomX, bottomY, leftX, leftY])
        .fill(def.fillColor)
        .stroke({ color: def.strokeColor, width: 1, alpha: 0.75 });

      // Simple stylized trees for woodland tiles
      if (tile.terrain === 'forest') {
        this.drawTree(g, center.x - 6, center.y - 2, 0.9);
        this.drawTree(g, center.x + 8, center.y + 1, 0.78);
      }
    }
  }

  private drawTree(g: Graphics, x: number, y: number, scale: number): void {
    const trunkW = 3 * scale;
    const trunkH = 6 * scale;
    g.rect(x - trunkW / 2, y - trunkH, trunkW, trunkH).fill(0x5a3e28);

    const canopyW = 10 * scale;
    const canopyH = 14 * scale;
    g.poly([
      x,
      y - trunkH - canopyH,
      x + canopyW,
      y - trunkH + 2,
      x - canopyW,
      y - trunkH + 2,
    ])
      .fill(0x2d532d)
      .stroke({ color: 0x203d20, width: 1 });
  }

  private redrawHighlights(): void {
    const g = this.highlightGraphics;
    if (!g) return;
    g.clear();

    if (this.hoveredTile && !coordsEqual(this.hoveredTile, this.selectedTile)) {
      this.drawTileOutline(g, this.hoveredTile, 0xf6ebd4, 0.22, 0xf6ebd4, 1.8);
    }

    if (this.selectedTile) {
      this.drawTileOutline(g, this.selectedTile, 0xf2c14e, 0.3, 0xf8d57e, 2.5);
    }
  }

  private drawTileOutline(
    g: Graphics,
    coord: TileCoord,
    fillColor: number,
    fillAlpha: number,
    strokeColor: number,
    strokeWidth: number,
  ): void {
    const tile = getTile(this.map, coord.x, coord.y);
    if (!tile) return;

    const halfW = TILE_WIDTH / 2;
    const halfH = TILE_HEIGHT / 2;
    const center = tileToWorld(tile.x, tile.y, tile.elevation);

    g.poly([
      center.x,
      center.y - halfH,
      center.x + halfW,
      center.y,
      center.x,
      center.y + halfH,
      center.x - halfW,
      center.y,
    ])
      .fill({ color: fillColor, alpha: fillAlpha })
      .stroke({ color: strokeColor, width: strokeWidth, alpha: 0.95 });
  }

  private syncCameraTransform(): void {
    if (!this.worldContainer) return;
    this.worldContainer.position.set(this.camera.x, this.camera.y);
    this.worldContainer.scale.set(this.camera.zoom);
  }

  private attachInputListeners(canvas: HTMLCanvasElement): void {
    const getCanvasCoords = (e: PointerEvent | WheelEvent) => {
      const rect = canvas.getBoundingClientRect();
      return {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      };
    };

    const onPointerDown = (e: PointerEvent) => {
      if (e.button !== 0) return;
      const pt = getCanvasCoords(e);
      this.isPointerDown = true;
      this.didDrag = false;
      this.dragStartX = pt.x;
      this.dragStartY = pt.y;
      this.lastPointerX = pt.x;
      this.lastPointerY = pt.y;
      canvas.setPointerCapture(e.pointerId);
      canvas.style.cursor = 'grabbing';
    };

    const onPointerMove = (e: PointerEvent) => {
      const pt = getCanvasCoords(e);
      if (this.isPointerDown) {
        const dx = pt.x - this.lastPointerX;
        const dy = pt.y - this.lastPointerY;
        if (!this.didDrag && Math.hypot(pt.x - this.dragStartX, pt.y - this.dragStartY) > DRAG_THRESHOLD_PX) {
          this.didDrag = true;
        }
        this.camera.panBy(dx, dy);
        this.syncCameraTransform();
        this.lastPointerX = pt.x;
        this.lastPointerY = pt.y;
        return;
      }

      const worldPt = this.camera.screenToWorld(pt.x, pt.y);
      const picked = pickTileAtWorld(worldPt.x, worldPt.y, this.map);
      if (!coordsEqual(picked, this.hoveredTile)) {
        this.hoveredTile = picked;
        this.redrawHighlights();
        this.callbacks.onHoverTile?.(picked);
      }
    };

    const onPointerUp = (e: PointerEvent) => {
      if (!this.isPointerDown) return;
      this.isPointerDown = false;
      canvas.style.cursor = 'grab';
      if (canvas.hasPointerCapture(e.pointerId)) {
        canvas.releasePointerCapture(e.pointerId);
      }

      if (!this.didDrag) {
        const pt = getCanvasCoords(e);
        const worldPt = this.camera.screenToWorld(pt.x, pt.y);
        const picked = pickTileAtWorld(worldPt.x, worldPt.y, this.map);
        this.selectedTile = picked;
        this.redrawHighlights();
        this.callbacks.onSelectTile?.(picked);
      }
    };

    const onPointerLeave = () => {
      if (!this.isPointerDown && this.hoveredTile !== null) {
        this.hoveredTile = null;
        this.redrawHighlights();
        this.callbacks.onHoverTile?.(null);
      }
    };

    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      const pt = getCanvasCoords(e);
      const factor = e.deltaY < 0 ? 1.12 : 1 / 1.12;
      this.camera.zoomAtScreenPoint(factor, pt.x, pt.y);
      this.syncCameraTransform();
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      this.pressedKeys.add(e.code);
    };

    const onKeyUp = (e: KeyboardEvent) => {
      this.pressedKeys.delete(e.code);
    };

    const onBlur = () => {
      this.pressedKeys.clear();
    };

    canvas.addEventListener('pointerdown', onPointerDown);
    canvas.addEventListener('pointermove', onPointerMove);
    canvas.addEventListener('pointerup', onPointerUp);
    canvas.addEventListener('pointercancel', onPointerUp);
    canvas.addEventListener('pointerleave', onPointerLeave);
    canvas.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    window.addEventListener('blur', onBlur);

    this.cleanupListeners = () => {
      canvas.removeEventListener('pointerdown', onPointerDown);
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerup', onPointerUp);
      canvas.removeEventListener('pointercancel', onPointerUp);
      canvas.removeEventListener('pointerleave', onPointerLeave);
      canvas.removeEventListener('wheel', onWheel);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      window.removeEventListener('blur', onBlur);
    };
  }
}

function coordsEqual(a: TileCoord | null, b: TileCoord | null): boolean {
  if (a === b) return true;
  if (!a || !b) return false;
  return a.x === b.x && a.y === b.y;
}

function darkenColor(hex: number, factor: number): number {
  const r = Math.floor(((hex >> 16) & 0xff) * factor);
  const g = Math.floor(((hex >> 8) & 0xff) * factor);
  const b = Math.floor((hex & 0xff) * factor);
  return (r << 16) | (g << 8) | b;
}
