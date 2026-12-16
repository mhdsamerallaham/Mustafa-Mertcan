import * as THREE from 'three';

/**
 * All 46 curated Mustafa Mertcan photos copied from the user's archive.
 * Distributed across the tunnel with maximal spatial separation so repeated
 * photos on desktop (72 screens / 46 photos) are always far apart vertically
 * and on opposite sides of the cylinder. Mobile (40 screens) has ZERO repeats!
 */
export const TUNNEL_PHOTO_ARCHIVE: readonly string[] = [
  '/assets/tunnel-photos/photo-01.png',
  '/assets/tunnel-photos/photo-02.png',
  '/assets/tunnel-photos/photo-03.png',
  '/assets/tunnel-photos/photo-04.png',
  '/assets/tunnel-photos/photo-05.png',
  '/assets/tunnel-photos/photo-06.png',
  '/assets/tunnel-photos/photo-07.png',
  '/assets/tunnel-photos/photo-08.png',
  '/assets/tunnel-photos/photo-09.png',
  '/assets/tunnel-photos/photo-10.png',
  '/assets/tunnel-photos/photo-11.png',
  '/assets/tunnel-photos/photo-12.png',
  '/assets/tunnel-photos/photo-13.png',
  '/assets/tunnel-photos/photo-14.png',
  '/assets/tunnel-photos/photo-15.png',
  '/assets/tunnel-photos/photo-16.png',
  '/assets/tunnel-photos/photo-17.png',
  '/assets/tunnel-photos/photo-18.png',
  '/assets/tunnel-photos/photo-19.png',
  '/assets/tunnel-photos/photo-20.png',
  '/assets/tunnel-photos/photo-21.png',
  '/assets/tunnel-photos/photo-22.png',
  '/assets/tunnel-photos/photo-23.png',
  '/assets/tunnel-photos/photo-24.png',
  '/assets/tunnel-photos/photo-25.png',
  '/assets/tunnel-photos/photo-26.png',
  '/assets/tunnel-photos/photo-27.png',
  '/assets/tunnel-photos/photo-28.png',
  '/assets/tunnel-photos/photo-29.png',
  '/assets/tunnel-photos/photo-30.png',
  '/assets/tunnel-photos/photo-31.png',
  '/assets/tunnel-photos/photo-32.png',
  '/assets/tunnel-photos/photo-33.png',
  '/assets/tunnel-photos/photo-34.jpg',
  '/assets/tunnel-photos/photo-35.jpg',
  '/assets/tunnel-photos/photo-36.jpg',
  '/assets/tunnel-photos/photo-37.jpg',
  '/assets/tunnel-photos/photo-38.jpg',
  '/assets/tunnel-photos/photo-39.jpg',
  '/assets/tunnel-photos/photo-40.jpg',
  '/assets/tunnel-photos/photo-41.jpg',
  '/assets/tunnel-photos/photo-42.jpg',
  '/assets/tunnel-photos/photo-43.jpg',
  '/assets/tunnel-photos/photo-44.jpg',
  '/assets/tunnel-photos/photo-45.jpg',
  '/assets/tunnel-photos/photo-46.jpg',
];

/**
 * Renders each photo cleanly once on load into a crisp 16:9 CanvasTexture with
 * a sleek dark-glass monitor bezel (zero per-frame GPU texture uploads -> 60fps on mobile!).
 */
class FramedPhotoTexture {
  public texture: THREE.CanvasTexture;
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private w: number;
  private h: number;

  constructor(src: string, lowRes: boolean) {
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

    const image = new Image();
    image.decoding = 'async';
    image.onload = () => {
      this.drawLoadedImage(image);
    };
    image.src = src;
  }

  private drawPlaceholder() {
    const { ctx, w, h } = this;
    ctx.fillStyle = '#05080f';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = 'rgba(125, 211, 255, 0.22)';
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

    // Center-crop cleanly while keeping faces/titles framed nicely
    const dx = -(drawW - w) * 0.5;
    const dy = -(drawH - h) * 0.35;
    ctx.drawImage(img, dx, dy, drawW, drawH);

    // Sleek glowing glass monitor bezel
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

  constructor(lowRes = false) {
    this.photoItems = TUNNEL_PHOTO_ARCHIVE.map(
      (src) => new FramedPhotoTexture(src, lowRes)
    );
  }

  public getPhotoCount(): number {
    return this.photoItems.length;
  }

  /**
   * Assigns photos across rings & columns with maximal spatial separation:
   * - First 46 slots are 100% unique (all 40 mobile screens are completely unique!).
   * - Slots 46..71 on desktop wrap with an opposite-side angular shift (+6)
   *   so any repeated photo is 3-4 rings away and on the opposite side of the tunnel.
   */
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
    this.photoItems.forEach((item) => item.dispose());
  }
}
