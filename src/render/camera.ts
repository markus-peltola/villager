import type { ScreenPoint } from './iso';

export const MIN_ZOOM = 0.5;
export const MAX_ZOOM = 2.5;

export class Camera2D {
  public x = 0;
  public y = 0;
  public zoom = 1;

  public centerOnWorldPoint(
    worldX: number,
    worldY: number,
    viewportWidth: number,
    viewportHeight: number,
  ): void {
    this.x = viewportWidth / 2 - worldX * this.zoom;
    this.y = viewportHeight / 2 - worldY * this.zoom;
  }

  public panBy(dx: number, dy: number): void {
    this.x += dx;
    this.y += dy;
  }

  public zoomAtScreenPoint(factor: number, screenX: number, screenY: number): void {
    const nextZoom = Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, this.zoom * factor));
    if (nextZoom === this.zoom) return;

    const worldBefore = this.screenToWorld(screenX, screenY);
    this.zoom = nextZoom;
    this.x = screenX - worldBefore.x * this.zoom;
    this.y = screenY - worldBefore.y * this.zoom;
  }

  public screenToWorld(screenX: number, screenY: number): ScreenPoint {
    return {
      x: (screenX - this.x) / this.zoom,
      y: (screenY - this.y) / this.zoom,
    };
  }
}
