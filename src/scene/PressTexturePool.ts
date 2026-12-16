import * as THREE from 'three';

/**
 * All 46 optimized Mustafa Mertcan photos (~0.95 MB total across all 46 JPEGs).
 * Loaded in staggered micro-batches so initial startup never freezes the main thread.
 */
export const TUNNEL_PHOTO_ARCHIVE: readonly string[] = Array.from(
  { length: 46 },
  (_, i) => `/assets/tunnel-photos/photo-${String(i + 1).padStart(2, '0')}.jpg`
);

class FramedPhotoTexture {
  public texture: THREE.CanvasTexture;
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private src: string;
  private w: number;
  private h: number;
  private started = false;

  constructor(src: string, lowRes: boolean) {
    this.src = src;
    this.w = lowRes ? 224 : 320;
    this.h = lowRes ? 126 : 180;

    this.canvas = document.createElement('canvas');
    this.canvas.width = this.w;
    this.canvas.height = this.h;
    const ctx = this.canvas.getContext('2d');
    if (!ctx) throw new Error('2D context unavailable');
    this.ctx = ctx;

    this.texture = new THREE.CanvasTexture(this.canvas);
    this.texture.colorSpace = THREE.SRGBColorSpace;
    this.texture.minFilter = THREE.LinearFilter;
    this.texture.magFilter = THREE.LinearFilter;
    this.texture.generateMipmaps = false;

    this.drawPlaceholder();
  }

  public startLoad(onComplete?: () => void) {
    if (this.started) return;
    this.started = true;

    const image = new Image();
    image.decoding = 'async';
    image.onload = () => {
      this.drawLoadedImage(image);
      onComplete?.();
    };
    image.onerror = () => {
      onComplete?.();
    };
    image.src = this.src;
  }

  private drawPlaceholder() {
    const { ctx, w, h } = this;
    ctx.fillStyle = '#05080f';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = 'rgba(125, 211, 255, 0.2)';
    ctx.lineWidth = 2;
    ctx.strokeRect(1, 1, w - 2, h - 2);
    this.texture.needsUpdate = true;
  }

  private drawLoadedImage(img: HTMLImageElement) {
    const { ctx, w, h } = this;
    ctx.fillStyle = '#04060a';
    ctx.fillRect(0, 0, w, h);

    const imgRatio = img.naturalWidth / Math.max(1, img.naturalHeight);
    const boxRatio = w / h;

    let drawW = w;
    let drawH = h;
    if (imgRatio > boxRatio) {
      drawH = h;
      drawW = h * imgRatio;
    } else {
      drawW = w;
      drawH = w / imgRatio;
    }

    const dx = -(drawW - w) * 0.5;
    const dy = -(drawH - h) * 0.35;
    ctx.drawImage(img, dx, dy, drawW, drawH);

    ctx.strokeStyle = 'rgba(125, 211, 255, 0.42)';
    ctx.lineWidth = 3;
    ctx.strokeRect(1.5, 1.5, w - 3, h - 3);

    this.texture.needsUpdate = true;
  }

  public dispose() {
    this.texture.dispose();
  }
}

export class PressTexturePool {
  private photoItems: FramedPhotoTexture[];
  private rafHandle = 0;
  private disposed = false;

  constructor(lowRes = false) {
    this.photoItems = TUNNEL_PHOTO_ARCHIVE.map(
      (src) => new FramedPhotoTexture(src, lowRes)
    );
    this.scheduleStaggeredLoads();
  }

  private scheduleStaggeredLoads() {
    let cursor = 0;
    let loadedCount = 0;
    let readyDispatched = false;
    const batchSize = 6;
    const readyThreshold = 18;

    const onOneLoaded = () => {
      loadedCount++;
      if (!readyDispatched && loadedCount >= readyThreshold && typeof window !== 'undefined') {
        readyDispatched = true;
        window.dispatchEvent(new CustomEvent('mm:photos-ready'));
      }
    };

    const loadNextBatch = () => {
      if (this.disposed) return;
      const end = Math.min(this.photoItems.length, cursor + batchSize);
      for (let i = cursor; i < end; i++) {
        this.photoItems[i].startLoad(onOneLoaded);
      }
      cursor = end;
      if (cursor < this.photoItems.length) {
        this.rafHandle = requestAnimationFrame(loadNextBatch);
      }
    };

    loadNextBatch();
  }

  public getPhotoCount(): number {
    return this.photoItems.length;
  }

  public getTextureForRingSlot(ringIndex: number, slotInRing: number, ringOffset: number): THREE.CanvasTexture {
    const total = this.photoItems.length;
    const linearSlot = ringOffset + slotInRing;
    const photoIndex =
      linearSlot < total
        ? linearSlot
        : (linearSlot + ringIndex * 5 + 6) % total;
    return this.photoItems[photoIndex].texture;
  }

  public update(_delta: number, _velocity: number, _reducedMotion: boolean) {
    // Textures render cleanly on image load with zero per-frame GPU upload overhead
  }

  public dispose() {
    this.disposed = true;
    if (this.rafHandle) cancelAnimationFrame(this.rafHandle);
    this.photoItems.forEach((item) => item.dispose());
  }
}
