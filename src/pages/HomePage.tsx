import { EditorialHero } from '../components/EditorialHero';
import { EmotionEngineeringSection } from '../components/EmotionEngineeringSection';
import { EditorialTimeline } from '../components/EditorialTimeline';
import { PrinciplesShowcase } from '../components/PrinciplesShowcase';
import { ExploreBentoSection } from '../components/ExploreBentoSection';
import { FeaturedMediaSection } from '../components/FeaturedMediaSection';
import { SectionBridge } from '../components/MotionPrimitives';

export function HomePage() {
  return (
    <div className="overflow-x-clip bg-[#020818] text-[#ebf3ff]">
      {/* Opening Full-Viewport 2D Editorial Poster Hero */}
      <EditorialHero />

      <SectionBridge />

      {/* SECTION 1: Duyguların Mühendisliği (Human x Robot Hands + Pill Portrait Capsules) */}
      <EmotionEngineeringSection />

      <SectionBridge />

      {/* SECTION 2: Winding S-Curve Editorial Timeline with Unified Neon Emblems */}
      <EditorialTimeline />

      <SectionBridge />

      {/* SECTION 3: Nothing-Style Blueprint & Interactive Sculptural 5 Direk */}
      <PrinciplesShowcase />

      <SectionBridge />

      {/* SECTION 4: Asymmetric Dark Cobalt Neon Bento Grid ("Keşfedin") */}
      <ExploreBentoSection />

      <SectionBridge />

      {/* SECTION 5: Editorial Triptych, Live Video Lightbox & Telemetry Gauge */}
      <FeaturedMediaSection />
    </div>
  );
}
