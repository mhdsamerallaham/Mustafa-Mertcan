import { DofProductsHero } from '../components/DofProductsHero';
import { DofAboutHeroSection } from '../components/DofAboutHeroSection';
import { DofFounderShowcase } from '../components/DofFounderShowcase';
import { DofStockSection } from '../components/DofStockSection';
import { SectionBridge, StaggerGrid, StaggerItem } from '../components/MotionPrimitives';

export function DofRoboticsPage() {
  return (
    <main className="min-h-screen overflow-x-clip bg-[#020818] text-[#ebf3ff]">
      {/* Panoramic 3D Product Scanner Hero with Real DOF Robotics Products */}
      <DofProductsHero />

      <SectionBridge />

      {/* Adapted DOF Robotics "Biz Kimiz" (about-us) Hero & Mission/Vision/Values */}
      <div style={{ contentVisibility: 'auto', containIntrinsicSize: '1px 760px' }}>
        <DofAboutHeroSection />
      </div>

      <SectionBridge />

      {/* Split-Contrast Editorial Founder Showcase ("Yerli Mühendislikten Küresel Markaya") */}
      <div style={{ contentVisibility: 'auto', containIntrinsicSize: '1px 720px' }}>
        <DofFounderShowcase />
      </div>

      <SectionBridge />

      {/* Live TradingView BIST:DOFRB Terminal & Verified IPO / KAP Strip */}
      <div style={{ contentVisibility: 'auto', containIntrinsicSize: '1px 720px' }}>
        <DofStockSection />
      </div>

      <SectionBridge />

      {/* Global Collaborations, IAAPA, Neo Planet & DOF TECH */}
      <section
        style={{ contentVisibility: 'auto', containIntrinsicSize: '1px 420px' }}
        className="surface-navy py-16 sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-8">
          <StaggerGrid className="grid gap-6 md:grid-cols-3">
            <StaggerItem>
              <div className="h-full rounded-[24px] border border-white/[0.09] bg-[#040e28]/80 p-7 transition duration-300 hover:-translate-y-1 hover:border-[#60a5fa]/45">
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#7ca6ff]">
                  Ödüller &amp; İş Birlikleri
                </p>
                <h3 className="mt-3 text-2xl font-semibold text-[#ebf3ff]">IAAPA Brass Ring</h3>
                <p className="mt-3 text-sm leading-relaxed text-[#a8bddf]">
                  2016’da Hurricane 360 ile En İyi Yeni Ürün, 2022’de Digital Park: Mission Space
                  ile IAAPA Brass Ring ödülleri. En büyük pazar ABD; basında öne çıkan iş
                  birlikleri: Marvel Studios, Universal Studios, Transformers, Şirinler, Monster
                  Jam ve Angry Birds.
                </p>
              </div>
            </StaggerItem>

            <StaggerItem>
              <div className="h-full rounded-[24px] border border-white/[0.09] bg-[#040e28]/80 p-7 transition duration-300 hover:-translate-y-1 hover:border-[#60a5fa]/45">
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#7ca6ff]">
                  Deneyim Ekonomisi
                </p>
                <h3 className="mt-3 text-2xl font-semibold text-[#ebf3ff]">
                  Neo Planet &amp; NeoCappadocia
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#a8bddf]">
                  Ekipman üreticisinden kendi mekânlarını işleten bir yapıya geçiş. Robotik
                  sistemler, yazılım, oyunlaştırma ve hikâye anlatıcılığını doğrudan ziyaretçiyle
                  buluşturan yeni büyüme hattı.
                </p>
              </div>
            </StaggerItem>

            <StaggerItem>
              <div className="h-full rounded-[24px] border border-white/[0.09] bg-[#040e28]/80 p-7 transition duration-300 hover:-translate-y-1 hover:border-[#60a5fa]/45">
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#7ca6ff]">
                  İnsansı Robotlar
                </p>
                <h3 className="mt-3 text-2xl font-semibold text-[#ebf3ff]">
                  DOF TECH Fabrika Planı
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#a8bddf]">
                  Haziran 2026 basın haberlerinde Arnavutköy / Kuzey Marmara Özel Endüstri
                  Bölgesi’nde planlanan Türkiye’nin ilk insansı robot fabrikası (DOF TECH, 25
                  milyon dolar yatırım planı) ve hizmet/kiralama modeli vizyonu.
                </p>
              </div>
            </StaggerItem>
          </StaggerGrid>
        </div>
      </section>
    </main>
  );
}
