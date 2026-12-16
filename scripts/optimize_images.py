"""
Converts Mustafa Mertcan reference photos from raw_assets/images/ into optimized
WebP files under public/assets/images/ and writes a manifest JSON.
"""
import json
from pathlib import Path
from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parent.parent
SRC_DIR = ROOT / "raw_assets" / "images"
OUT_DIR = ROOT / "public" / "assets" / "images"
OUT_DIR.mkdir(parents=True, exist_ok=True)

manifest = []
files = sorted(SRC_DIR.glob("*"))

for idx, src in enumerate(files, start=1):
    if src.suffix.lower() not in {".jpg", ".jpeg", ".png", ".webp"}:
        continue
    out_name = f"mustafa-{idx:02d}.webp"
    out_path = OUT_DIR / out_name
    with Image.open(src) as img:
        img = ImageOps.exif_transpose(img).convert("RGB")
        # Cap max dimension to 1200px while preserving aspect ratio
        img.thumbnail((1200, 1200), Image.Resampling.LANCZOS)
        img.save(out_path, "WEBP", quality=82, method=6)
        manifest.append({
            "id": idx,
            "original": src.name,
            "file": f"/assets/images/{out_name}",
            "width": img.width,
            "height": img.height,
            "bytes": out_path.stat().st_size,
        })

manifest_path = ROOT / "public" / "assets" / "images-manifest.json"
manifest_path.write_text(json.dumps(manifest, indent=2, ensure_ascii=False), encoding="utf-8")
print(f"Converted {len(manifest)} images to WebP -> {OUT_DIR}")
