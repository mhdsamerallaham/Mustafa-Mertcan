# Mustafa Mertcan — Scroll-Driven 3D Portfolyo

**Duyguların Mühendisliği / Engineering of Emotions · WHAT'S NEXT?**

Mustafa Mertcan (DOF Robotics Kurucusu ve Yönetim Kurulu Başkanı, NTV Dijital Beyin, DEİK Türkiye–Portekiz İş Konseyi Başkanı) için React Three Fiber, Rapier fizik, özel GLSL shader'lar, saf Web Audio sentezi ve Neon Serverless Postgres ile geliştirilmiş scroll-driven 3D kuyu portfolyosu.

---

## Mimari & Özellikler

- **3D Kuyu Sahnesi (`src/scene/`)**:
  - Aşağı indikçe daralan ve hızlanan 3 halka halinde **9 kavisli ekran**.
  - Her ekranda **yukarıdan aşağıya akan** canlı scroll kaydı (`ScreenTextureCanvas.ts`), Mustafa Mertcan WebP fotoğrafları ve 3 gömülü matematiksel diyagram (Halka Arz Zaman Çizelgesi, Okyanus/Akvaryum Metaforu, Robot–İnsan Yan Yana).
  - **Scroll hızı (Lenis)** hem halka dönüşünü hem kayıt akış hızını hem de lens speed-streak efektini sürer.
  - **Tıklama**: `@react-three/rapier` fiziği yalnızca etkileşim anında açılır (kısa sarkma/sallanma), ekran kavisli formdan düz panele açılır (`unroll`) ve açılış sayısı Neon Postgres'e kaydedilir.
  - **Dip**: Prusya mavisi ışık havuzunda Blender 5.1 ile hazırlanmış Draco GLB **3D avatar** (`Head`/`Neck`/`Spine` kemiklerinden yumuşak look-at) ve karşısında **slit-mask zoetrope** merkez ekranı.
  - **Final**: Kamera yukarı çekilir, kuyu ışıktan bir halkaya dönüşür; kapanış tipografisi ve **Neon Ziyaretçi Defteri** açılır.
- **Saf Web Audio Sentez (`src/audio/SoundEngine.ts`)**:
  - Girişte **"Sesle Gir" / "Sessiz Gir"** kapısı.
  - Oda tonu (filtreli gürültü + drone), rüzgâr (bandpass + LFO) ve `audio-analysis.json` verisine bağlı ratchet tıkırtısı.
- **Erişilebilirlik & Performans**:
  - `prefers-reduced-motion` sakin modu, düz liste görünümü, 1–9 / Ok tuşları / ESC klavye kontrolü, mobilde otomatik kalite düşürme.
- **İçerik Doğruluğu**:
  - Tüm metinler, tarihler ve alıntılar yalnızca `Mustafa-Mertcan-Rapor.pdf` kaynağından alınmıştır; çelişen rakamlar ve doğrulanmamış mali hedefler yer almaz.

---

## Kurulum & Çalıştırma

```bash
npm install
npm run dev
```

Production build:

```bash
npm run build
npm run preview
```

---

## Neon Serverless Postgres Kurulumu

1. `.env.example` dosyasını `.env` olarak kopyalayın ve Neon bağlantı dizenizi ekleyin (**asla `VITE_` öneki koymayın**, istemciye sızmamalıdır):
   ```env
   DATABASE_URL=postgresql://user:password@ep-xxx-pooler.eu-central-1.aws.neon.tech/neondb?sslmode=require
   ```
2. Tabloları (`screens`, `screen_visits`, `guestbook_entries`) oluşturun ve 9 ekranı yükleyin:
   ```bash
   npm run db:migrate
   npm run db:seed
   ```
3. API rotaları (`api/screens.ts`, `api/visits.ts`, `api/guestbook.ts`) Vercel Edge Runtime uyumludur; yerel `npm run dev` sırasında `vite.config.ts` içindeki sunucu middleware'i aynı uçları karşılar. `DATABASE_URL` tanımlı değilse uygulama yerel önbellek fallback'i ile çalışmaya devam eder.

---

## Build-Time Varlık & Analiz Script'leri

1. **Görsel Optimizasyonu (WebP)**:
   ```bash
   python scripts/optimize_images.py
   ```
2. **Blender 5.1 / MCP-for-Blender Avatar & Kuyu Zemini (Draco GLB)**:
   ```powershell
   & "C:\Program Files\Blender Foundation\Blender 5.1\blender.exe" --background --python scripts/blender_prepare_avatar.py
   ```
   Üretilenler: `public/assets/mustafa-avatar.glb`, `public/assets/well-floor.glb`, `public/assets/avatar-meta.json`.
3. **Librosa / Spektral Ses Analizi (`audio-analysis.json`)**:
   ```bash
   npm run assets:audio
   ```
   `librosa` kuruluysa `librosa.onset.onset_detect` ve `beat_track`, değilse eşdeğer `scipy.signal.stft` spektral akı analizcisi çalışır ve `public/assets/audio-analysis.json` üretir (runtime'da Python yoktur).
4. **Manim Matematiksel Diyagram Klipleri**:
   ```bash
   # Manim + FFmpeg kurulu ortamda WebM dışa aktarım:
   manim -qm --format=webm scripts/manim_scenes.py IPOTimelineScene OceanAquariumScene RobotHumanSideBySide
   # Manifest güncelleme:
   npm run assets:manim
   ```

Repo kullanım kararları için bkz. [`docs/REPO-KULLANIMI.md`](docs/REPO-KULLANIMI.md).
