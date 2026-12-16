# Repo Kullanım Raporu (`REPO-KULLANIMI.md`)

Bu belge, projede değerlendirilen 7 dış kütüphane/reponun hangisinin nerede ve nasıl kullanıldığını, hangilerinin ise neden doğrudan entegre edilmediğini şeffaf biçimde belgeler.

---

## 1. `pmndrs/react-three-rapier` — **KULLANILDI (Runtime)**
- **Amaç**: Bir ekran tıklandığında duvardan kopma anında kısa süreli fizik tepkisi (hafif sarkma, salınım ve kameraya doğru açılma öncesi ağırlık hissi) ve kuyu tabanındaki çarpışma zemini.
- **Uygulama**: `src/scene/WellScene.tsx` ve `src/scene/CurvedScreen.tsx` içinde `<Physics paused={!physicsActive}>` yapısıyla entegre edildi.
- **Performans Koruması**: Fizik motoru (`@react-three/rapier`) yalnızca bir ekran tıklandığında (~1.1 saniyelik kopuş/sallanma penceresi) aktif edilir (`paused={false}`), geri kalan scroll ve bekleme anlarında duraklatılarak masaüstü 60 fps hedefi korunur.

## 2. `librosa` (Python, Build-Time) — **KULLANILDI (Build-Time Pipeline + Scipy STFT Fallback)**
- **Amaç**: Web Audio ile sentezlenen 3 ses katmanının (ratchet tıkırtısı, rüzgâr, oda tonu) onset/tempo/spektral analizini yapıp `public/assets/audio-analysis.json` üretmek.
- **Uygulama**: `scripts/analyze_audio.py` dosyasında `librosa` mevcutsa doğrudan `librosa.onset.onset_detect`, `beat_track`, `spectral_centroid` ve `rms` çağrılır; geliştirme makinesinde Python 3.14 üzerinde `librosa`/`numba` tekerleği bulunmadığında birebir aynı şemayı üreten `scipy.signal.stft` pozitif spektral akı (spectral flux) analizcisi otomatik devreye girer.
- **Runtime Bağlantısı**: `src/audio/SoundEngine.ts` ve `src/scene/ZoetropeScreen.tsx` yalnızca `public/assets/audio-analysis.json` dosyasını okur; runtime'da Python çalışmaz. Ratchet tıkırtılarının zaman aralıkları ve zoetrope slit dönüş hızı bu JSON'daki `meanIntervalMs` ve `zoetropeSlitsPerSecond` değerlerine bağlıdır.

## 3. `3b1b/manim` (Build-Time) — **KULLANILDI (Scene Tanımları + Procedural WebGL Fallback)**
- **Amaç**: 3 ekran için kısa matematiksel/diyagram animasyonları üretmek:
  1. Halka arz zaman çizelgesi (3–5 Eylül 2025, DOFRB, 45 TL, %29,03) — Ekran #2
  2. "Dünya bir okyanus, Türkiye bir akvaryum" metaforu — Ekran #4
  3. Robot–insan "yan yana" diyagramı — Ekran #7
- **Uygulama**: `scripts/manim_scenes.py` içinde üç gerçek Manim `Scene` sınıfı (`IPOTimelineScene`, `OceanAquariumScene`, `RobotHumanSideBySide`) tanımlı ve `manim -qm --format=webm` komutuyla doğrudan dışa aktarılabilir. Ortamda Manim/LaTeX/FFmpeg kurulu değilse aynı diyagramlar `src/scene/ScreenTextureCanvas.ts` içindeki yüksek çözünürlüklü animasyonlu 2D Canvas dokuları tarafından 60 fps'de birebir görsel dille oynatılır; WebM dosyaları `public/assets/clips/` altına konduğunda otomatik olarak video dokusuna geçer.

## 4. `ahujasid/mcp-for-blender` — **KULLANILDI (Blender 5.1 Headless Pipeline)**
- **Amaç**: `raw_assets/model.glb` avatarını hazırlamak (ölçek/pivot düzeltme, Prusya mavisi ışıkta doğal görünecek PBR roughness/specular ayarı, iskelet varsa Idle/HeadTurn animasyonu ekleme, Draco GLB olarak dışa aktarma) ve kuyunun alt zemin/ışık havuzu mesh'ini üretmek.
- **Uygulama**: Bu oturumda çalışan bir Blender MCP sunucusu yerine makinede kurulu **Blender 5.1** doğrudan `scripts/blender_prepare_avatar.py` ile çalıştırıldı (script `ahujasid/mcp-for-blender`'ın `execute_blender_code` arayüzüyle birebir uyumlu `bpy` komutlarını kullanır). Çıktılar:
  - `public/assets/mustafa-avatar.glb` (Draco sıkıştırmalı, 11 mesh, boy 1.78m, pivot ayak tabanında)
  - `public/assets/well-floor.glb` (Draco sıkıştırmalı kuyu tabanı ve Prusya mavisi ışık havuzu halkaları)
  - `public/assets/avatar-meta.json`

## 5. `patch-gg/pixelfx` — **KISMEN UYARLANDI (Shader Dither/Pixel Dokunuşu)**
- **İnceleme**: `patch-gg/pixelfx`, kod tabanlı 200+ deterministik piksel sanat efekti ve sprite-sheet üreteci (ateş, patlama, UI efektleri vb.) sunar; doğrudan bir Three.js postprocessing paketi değildir.
- **Karar**: Kütüphanenin kendisi ağır sprite-sheet / oyun motoru hattı gerektirdiği için zorla npm bağımlılığı olarak eklenmedi. Bunun yerine `pixelfx`'in deterministik piksel/dither estetiğinden ilham alınarak `src/scene/SpeedStreakEffect.ts` özel postprocessing shader'ına scroll hızıyla tetiklenen ince bir Bayer ordered-dither + speed-streak + chromatic kayma katmanı yazıldı.

## 6. `Vincentwei1021/video-shotcraft` — **DOĞRUDAN KULLANILMADI**
- **İnceleme**: `video-shotcraft`, Claude Code / Codex için **Remotion** tabanlı MP4 promo/tanıtım videosu üreten bir ajan becerisidir (skill).
- **Karar**: Bu portfolyo statik MP4 promo videoları yerine tarayıcıda gerçek zamanlı scroll hızına tepki veren (velocity-driven) yukarıdan aşağıya akan canlı ekran dokuları gerektirir. Remotion + Chromium headless render pipeline'ı eklemek gereksiz bağımlılık yükü getireceği için entegre edilmedi; ekran kayıtları `ScreenTextureCanvas.ts` üzerinden gerçek zamanlı akıtılır.

## 7. `lemo-ai/lemo-opuscar` — **DOĞRUDAN KULLANILMADI**
- **İnceleme**: `lemo-opuscar` (`lemomo-ai/lemo-opuscar`), kodlama ajanları için kısa film tarzı/senaryo şablonları ve yerel render rehberleri sunan bir film yapım araç kutusudur; web runtime'ında kullanılacak bir JS/Three.js kütüphanesi değildir.
- **Karar**: Zorla entegre edilmedi. Sinematik kamera geçişleri (kuyu inişi → dip avatar bakışı → final ışık halkasına yükseliş) doğrudan React Three Fiber kamera rig'i (`src/scene/CameraRig.tsx`) ve Lenis scroll eğrileriyle kodlandı.
