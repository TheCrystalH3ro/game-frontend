import { computed, DestroyRef, Directive, effect, ElementRef, HostListener, inject, Input, linkedSignal, signal } from '@angular/core';
import { CELL_STEP, GridBounds, PAN_MARGIN, PixelRect, Position } from '../../core/game/models/common.model';
import { clamp } from '../../core/helpers/math.util';

const MIN_ZOOM = 0.5;
const MAX_ZOOM = 3.0;

@Directive({
  selector: '[appPanZoom]',
  exportAs: 'panZoom'
})
export class PanZoomDirective
{
  @Input({ required: true }) contentRect!: () => PixelRect;
  @Input({ required: true }) focusPoint!: () => Position | null;

  private el = inject(ElementRef<HTMLElement>);

  zoom = signal(1);
  isPanning = signal<boolean>(false);
  isZooming = signal<boolean>(false);

  private dragActive = false;
  private hasCenteredInitially = false;

  private dragStart: Position | null = null;
  private panAtDragStart: Position = { x: 0, y: 0 };
  private viewportSize = signal({ width: 0, height: 0});

  private zoomEndTimeout : ReturnType<typeof setTimeout> | null = null;

  constructor()
  {
    const observer = new ResizeObserver(() =>
    {
      const el = this.el.nativeElement;
      this.viewportSize.set({ width: el.clientWidth, height: el.clientHeight });
    });

    observer.observe(this.el.nativeElement);
    inject(DestroyRef).onDestroy(() => observer.disconnect());

    effect(() =>
    {
      if (this.hasCenteredInitially)
        return;

      const viewport = this.viewportSize();

      if (viewport.width === 0)
        return;

      const focus = this.focusPoint();

      if (!focus)
        return;

      const z = this.zoom();

      this.hasCenteredInitially = true;
      this.pan.set({
        x: viewport.width / 2 / z - focus.x,
        y: viewport.height / 2 / z - focus.y
      });
    })
  }

  panLimits = computed<GridBounds>(() =>
  {
    const viewport = this.viewportSize();
    const z = this.zoom();

    const viewportWidthInWorldSpace = viewport.width / z;
    const viewportHeightInWorldSpace = viewport.height / z;

    const c = this.contentRect();
    const keep = CELL_STEP + PAN_MARGIN;

    const rawMinX = keep - c.right;
    const rawMaxX = viewportWidthInWorldSpace - keep - c.left;
    const rawMinY = keep - c.bottom;
    const rawMaxY = viewportHeightInWorldSpace - keep - c.top;

    return {
      minX: Math.min(rawMinX, rawMaxX),
      maxX: Math.max(rawMinX, rawMaxX),
      minY: Math.min(rawMinY, rawMaxY),
      maxY: Math.max(rawMinY, rawMaxY)
    };
  });

  pan = linkedSignal<GridBounds, Position>(
  {
    source: this.panLimits,
    computation: (limits, previous) =>
    {
      const prev = previous?.value ?? { x: 0, y: 0 };
      return {
        x: clamp(prev.x, limits.minX, limits.maxX),
        y: clamp(prev.y ,limits.minY, limits.maxY)
      };
    }
  });

  centerOn(world: Position): void
  {
    const size = this.viewportSize();
    const z = this.zoom();
    const limits = this.panLimits();

    this.pan.set({
      x: clamp(size.width / 2 / z - world.x, limits.minX, limits.maxX),
      y: clamp(size.height / 2 / z- world.y, limits.minY, limits.maxY)
    });
  }

  private isInteractive(target: EventTarget | null) : boolean
  {
    return target instanceof Element && target.closest('[data-no-pan], button, a') !== null;
  }

  private cancelDrag() : void
  {
    this.dragStart = null;
    this.dragActive = false;
    this.isPanning.set(false);
  }

  @HostListener('pointerdown', ['$event']) onPointerDown(event: PointerEvent) : void
  {
    if (this.isInteractive(event.target))
      return;

    this.dragStart = {x: event.clientX, y: event.clientY};
    this.panAtDragStart = this.pan();
  }

  @HostListener('pointermove', ['$event']) onPointerMove(event: PointerEvent) : void
  {
    if (this.dragStart === null)
      return;

    if (!this.dragActive)
    {
      const distance = Math.hypot(event.clientX - this.dragStart.x, event.clientY - this.dragStart.y);

      if (distance <= 4)
        return;

      this.dragActive = true;
      this.isPanning.set(true);

      (event.target as HTMLElement).setPointerCapture(event.pointerId);
    }

    const z = this.zoom();
    const deltaX = (event.clientX - this.dragStart.x) / z;
    const deltaY = (event.clientY - this.dragStart.y) / z;

    const limits = this.panLimits();

    this.pan.set({
      x: clamp(this.panAtDragStart.x + deltaX, limits.minX, limits.maxX),
      y: clamp(this.panAtDragStart.y + deltaY, limits.minY, limits.maxY)
    });
  }

  @HostListener('pointerup', ['$event']) onPointerUp(event: PointerEvent) : void
  {
    this.cancelDrag();
  }

  @HostListener('pointercancel', ['$event']) onPointerCancel(event: PointerEvent) : void
  {
    this.cancelDrag();
  }

  @HostListener('wheel', ['$event']) onWheel(event: WheelEvent) : void
  {
    event.preventDefault();

    const viewport = this.el.nativeElement;

    if(viewport == null)
      return;

    const rect = viewport.getBoundingClientRect();
    const cursorX = event.clientX - rect.left;
    const cursorY = event.clientY - rect.top;

    const oldZoom = this.zoom();
    const zoomFactor = Math.exp(-event.deltaY * 0.00085);
    const newZoom = clamp(oldZoom * zoomFactor, MIN_ZOOM, MAX_ZOOM);

    const oldPan = this.pan();

    const worldX = cursorX / oldZoom - oldPan.x;
    const worldY = cursorY / oldZoom - oldPan.y;

    const newPan = {
      x: cursorX / newZoom - worldX,
      y: cursorY / newZoom - worldY
    };

    this.zoom.set(newZoom);

    const clampedLimits = this.panLimits();

    this.pan.set({
      x: clamp(newPan.x, clampedLimits.minX, clampedLimits.maxX),
      y: clamp(newPan.y, clampedLimits.minY, clampedLimits.maxY)
    });

    this.isZooming.set(true);

    if (this.zoomEndTimeout)
      clearTimeout(this.zoomEndTimeout);

    this.zoomEndTimeout = setTimeout(() => this.isZooming.set(false), 200);
  }
}
