import * as THREE from 'three';
import type { ScreenItem } from '../data/screens';

/**
 * Generates a live CanvasTexture for each of the 9 curved screens.
 * Plays a TOP-TO-BOTTOM flowing editorial scroll recording (yukarıdan aşağıya akan kayıt)
 * containing Mustafa Mertcan's photo, verified PDF lines, and animated Manim-style diagrams.
 */
export class ScreenTextureController {
  public canvas: HTMLCanvasElement;
  public texture: THREE.CanvasTexture;
  private ctx: CanvasRenderingContext2D;
  private screen: ScreenItem;
  private image: HTMLImageElement | null = null;
  private imageLoaded = false;
  private scrollOffset = 0;
  private width: number;
  private height: number;
  private animTime = 0;

  constructor(screen: ScreenItem, lowRes = false) {
    this.screen = screen;
    this.width = lowRes ? 384 : 512;
    this.height = lowRes ? 576 : 768;

    this.canvas = document.createElement('canvas');
    this.canvas.width = this.width;
    this.canvas.height = this.height;

    const ctx = this.canvas.getContext('2d');
    if (!ctx) throw new Error('2D Canvas context unavailable');
    this.ctx = ctx;

    this.texture = new THREE.CanvasTexture(this.canvas);
    this.texture.colorSpace = THREE.SRGBColorSpace;
    this.texture.anisotropy = lowRes ? 2 : 4;

    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      this.image = img;
      this.imageLoaded = true;
      this.render(0.016, 0, false);
    };
    img.src = screen.image;

    // Initial render
    this.render(0.016, 0, false);
  }

  public render(delta: number, velocity: number, reducedMotion: boolean) {
    const dt = Math.min(delta, 0.05);
    this.animTime += dt;

    // Top-to-bottom scroll flow: positive offset moves content DOWNWARD
    const baseSpeed = reducedMotion ? 10 : 38;
    const velocityBoost = reducedMotion ? 0 : Math.min(Math.abs(velocity) * 260, 460);
    const loopHeight = this.height * 1.35;
    this.scrollOffset = (this.scrollOffset + (baseSpeed + velocityBoost) * dt) % loopHeight;

    const ctx = this.ctx;
    const w = this.width;
    const h = this.height;

    // Deep obsidian background
    ctx.fillStyle = '#07090d';
    ctx.fillRect(0, 0, w, h);

    // Subtle Prussian blue vertical grid
    ctx.strokeStyle = 'rgba(26, 75, 132, 0.16)';
    ctx.lineWidth = 1;
    for (let x = 32; x < w; x += 64) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }

    // Draw two tiled passes so the downward scroll loops seamlessly
    for (let pass = -1; pass <= 1; pass++) {
      const yBase = this.scrollOffset + pass * loopHeight;
      this.drawEditorialBlock(ctx, w, yBase);
    }

    // Top & bottom subtle vignette + Prussian frame border
    const gradTop = ctx.createLinearGradient(0, 0, 0, 72);
    gradTop.addColorStop(0, 'rgba(5,4,4,0.92)');
    gradTop.addColorStop(1, 'rgba(5,4,4,0)');
    ctx.fillStyle = gradTop;
    ctx.fillRect(0, 0, w, 72);

    const gradBot = ctx.createLinearGradient(0, h - 72, 0, h);
    gradBot.addColorStop(0, 'rgba(5,4,4,0)');
    gradBot.addColorStop(1, 'rgba(5,4,4,0.95)');
    ctx.fillStyle = gradBot;
    ctx.fillRect(0, h - 72, w, 72);

    // Header chrome bar (stays pinned like a browser viewport recording)
    ctx.fillStyle = 'rgba(5, 4, 4, 0.85)';
    ctx.fillRect(0, 0, w, 40);
    ctx.strokeStyle = 'rgba(26, 90, 158, 0.55)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(0, 40);
    ctx.lineTo(w, 40);
    ctx.stroke();

    ctx.fillStyle = '#5fa8eb';
    ctx.font = `600 ${Math.round(w * 0.024)}px "Jost", sans-serif`;
    ctx.fillText(this.screen.kicker, 18, 25);

    ctx.fillStyle = 'rgba(242, 237, 228, 0.5)';
    ctx.textAlign = 'right';
    ctx.fillText('REC ● SCROLL ↓', w - 18, 25);
    ctx.textAlign = 'left';

    // Outer thin border
    ctx.strokeStyle = 'rgba(95, 168, 235, 0.35)';
    ctx.lineWidth = 2;
    ctx.strokeRect(1, 1, w - 2, h - 2);

    this.texture.needsUpdate = true;
  }

  private drawEditorialBlock(ctx: CanvasRenderingContext2D, w: number, yStart: number) {
    const pad = Math.round(w * 0.055);
    const contentW = w - pad * 2;
    let y = yStart + 56;

    // 1. Title & Subtitle
    ctx.fillStyle = '#f2ede4';
    ctx.font = `700 ${Math.round(w * 0.068)}px "Bodoni Moda", Georgia, serif`;
    y = this.wrapText(ctx, this.screen.title, pad, y, contentW, Math.round(w * 0.078));

    ctx.fillStyle = '#7bb4ea';
    ctx.font = `400 ${Math.round(w * 0.028)}px "Jost", sans-serif`;
    y = this.wrapText(ctx, this.screen.subtitle, pad, y + 6, contentW, Math.round(w * 0.038));
    y += 14;

    // 2. Reference Photo Frame
    const imgH = Math.round(contentW * 0.54);
    ctx.fillStyle = '#0d1522';
    ctx.fillRect(pad, y, contentW, imgH);
    if (this.imageLoaded && this.image) {
      const scale = Math.max(contentW / this.image.width, imgH / this.image.height);
      const dw = this.image.width * scale;
      const dh = this.image.height * scale;
      const dx = pad + (contentW - dw) * 0.5;
      const dy = y + (imgH - dh) * 0.5;
      ctx.save();
      ctx.beginPath();
      ctx.rect(pad, y, contentW, imgH);
      ctx.clip();
      ctx.drawImage(this.image, dx, dy, dw, dh);
      // Subtle Prussian blue duotone glaze
      ctx.fillStyle = 'rgba(13, 59, 102, 0.24)';
      ctx.fillRect(pad, y, contentW, imgH);
      ctx.restore();
    }
    ctx.strokeStyle = 'rgba(95, 168, 235, 0.35)';
    ctx.lineWidth = 1;
    ctx.strokeRect(pad, y, contentW, imgH);
    y += imgH + 18;

    // 3. Embedded Manim-style Animated Diagram (if applicable)
    if (this.screen.diagramType) {
      const diagH = Math.round(contentW * 0.44);
      this.drawManimDiagram(ctx, this.screen.diagramType, pad, y, contentW, diagH);
      y += diagH + 18;
    }

    // 4. Verified PDF Scroll Feed Ticker Lines
    ctx.font = `500 ${Math.round(w * 0.026)}px "Jost", sans-serif`;
    for (let i = 0; i < this.screen.scrollFeedLines.length; i++) {
      const line = this.screen.scrollFeedLines[i];
      ctx.fillStyle = i % 2 === 0 ? 'rgba(22, 78, 135, 0.28)' : 'rgba(242, 237, 228, 0.05)';
      ctx.fillRect(pad, y, contentW, 28);
      ctx.fillStyle = i % 2 === 0 ? '#f2ede4' : '#b8cee6';
      ctx.fillText(line, pad + 10, y + 18);
      y += 34;
    }

    // 5. Verified Quote Card (if present)
    if (this.screen.quote) {
      y += 8;
      ctx.strokeStyle = '#2d76c4';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(pad, y);
      ctx.lineTo(pad, y + 72);
      ctx.stroke();

      ctx.fillStyle = '#f2ede4';
      ctx.font = `italic 400 ${Math.round(w * 0.03)}px "Bodoni Moda", Georgia, serif`;
      y = this.wrapText(ctx, `“${this.screen.quote.text}”`, pad + 14, y + 16, contentW - 14, 22);
      ctx.fillStyle = '#7bb4ea';
      ctx.font = `400 ${Math.round(w * 0.022)}px "Jost", sans-serif`;
      ctx.fillText(`${this.screen.quote.source} · ${this.screen.quote.date}`, pad + 14, y + 8);
    }
  }

  private drawManimDiagram(
    ctx: CanvasRenderingContext2D,
    type: 'ipo-timeline' | 'ocean-aquarium' | 'robot-human',
    x: number,
    y: number,
    w: number,
    h: number
  ) {
    ctx.save();
    ctx.fillStyle = '#04070c';
    ctx.fillRect(x, y, w, h);
    ctx.strokeStyle = 'rgba(45, 118, 196, 0.5)';
    ctx.lineWidth = 1;
    ctx.strokeRect(x, y, w, h);

    const t = (this.animTime * 0.45) % 1;

    if (type === 'ipo-timeline') {
      const cy = y + h * 0.56;
      const x0 = x + 26;
      const x1 = x + w - 26;
      ctx.strokeStyle = '#1f6bb8';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(x0, cy);
      ctx.lineTo(x0 + (x1 - x0) * Math.min(1, t * 1.4), cy);
      ctx.stroke();

      const pts = [
        { p: 0.0, top: '2006', bot: 'Girişim' },
        { p: 0.28, top: '2009', bot: 'Simülatör' },
        { p: 0.56, top: '2016/22', bot: 'IAAPA' },
        { p: 0.84, top: '3-5 Eyl 25', bot: '45 TL' },
        { p: 1.0, top: 'DOFRB', bot: '%29,03' },
      ];
      ctx.font = `600 ${Math.round(w * 0.024)}px "Jost", sans-serif`;
      ctx.textAlign = 'center';
      for (const pt of pts) {
        const px = x0 + (x1 - x0) * pt.p;
        ctx.fillStyle = pt.p >= 0.8 ? '#5fa8eb' : '#f2ede4';
        ctx.beginPath();
        ctx.arc(px, cy, 4.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillText(pt.top, px, cy - 12);
        ctx.fillStyle = '#8dbbe6';
        ctx.fillText(pt.bot, px, cy + 20);
      }
      ctx.textAlign = 'left';
    } else if (type === 'ocean-aquarium') {
      const cx = x + w * 0.55;
      const cy = y + h * 0.52;
      const rOcean = h * 0.4;
      const rAq = h * 0.14;
      const pulse = 1 + Math.sin(this.animTime * 2.4) * 0.04;

      ctx.strokeStyle = '#1f6bb8';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(cx, cy, rOcean * pulse, 0, Math.PI * 2);
      ctx.stroke();

      const aqX = cx - rOcean * 0.42;
      ctx.strokeStyle = '#f2ede4';
      ctx.beginPath();
      ctx.arc(aqX, cy, rAq, 0, Math.PI * 2);
      ctx.stroke();

      // Arrow breaking out of aquarium into ocean
      const arrowLen = rOcean * (0.45 + 0.35 * t);
      ctx.strokeStyle = '#5fa8eb';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(aqX + rAq + 4, cy);
      ctx.lineTo(aqX + rAq + arrowLen, cy);
      ctx.stroke();

      ctx.fillStyle = '#f2ede4';
      ctx.font = `500 ${Math.round(w * 0.025)}px "Jost", sans-serif`;
      ctx.fillText('AKVARYUM (~%1)', x + 14, y + 22);
      ctx.fillStyle = '#7bb4ea';
      ctx.fillText('DÜNYA OKYANUSU →', x + w - 140, y + h - 12);
    } else if (type === 'robot-human') {
      const cy = y + h * 0.5;
      const hx = x + w * 0.3;
      const rx = x + w * 0.7;
      const r = h * 0.24;

      // Human circle
      ctx.strokeStyle = '#f2ede4';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(hx, cy, r, 0, Math.PI * 2);
      ctx.stroke();

      // Robot rounded square
      ctx.strokeStyle = '#2d76c4';
      ctx.strokeRect(rx - r, cy - r, r * 2, r * 2);

      // Synced wave bridge ("yan yana")
      ctx.strokeStyle = '#5fa8eb';
      ctx.lineWidth = 2;
      ctx.beginPath();
      for (let i = 0; i <= 24; i++) {
        const u = i / 24;
        const px = hx + r + u * (rx - r - (hx + r));
        const py = cy + Math.sin(u * Math.PI * 3 + this.animTime * 4) * 7;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();

      ctx.fillStyle = '#f2ede4';
      ctx.font = `600 ${Math.round(w * 0.026)}px "Jost", sans-serif`;
      ctx.textAlign = 'center';
      ctx.fillText('İNSAN', hx, cy + 4);
      ctx.fillStyle = '#7bb4ea';
      ctx.fillText('ROBOT', rx, cy + 4);
      ctx.fillStyle = 'rgba(242,237,228,0.75)';
      ctx.fillText('KARŞI DEĞİL · YAN YANA', x + w * 0.5, y + h - 10);
      ctx.textAlign = 'left';
    }
    ctx.restore();
  }

  private wrapText(
    ctx: CanvasRenderingContext2D,
    text: string,
    x: number,
    y: number,
    maxWidth: number,
    lineHeight: number
  ): number {
    const words = text.split(' ');
    let line = '';
    let currY = y;
    for (const word of words) {
      const test = line ? `${line} ${word}` : word;
      if (ctx.measureText(test).width > maxWidth && line) {
        ctx.fillText(line, x, currY);
        line = word;
        currY += lineHeight;
      } else {
        line = test;
      }
    }
    if (line) {
      ctx.fillText(line, x, currY);
      currY += lineHeight;
    }
    return currY;
  }

  public dispose() {
    this.texture.dispose();
  }
}
