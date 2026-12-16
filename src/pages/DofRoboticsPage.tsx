import { ArrowUpRight } from 'lucide-react';
import { DofHumanoidRobot } from '../scene/DofHumanoidRobot';

export function DofRoboticsPage() {
  return (
    <main className="min-h-screen bg-[#050404] pt-24 pb-24 text-[#f2ede4]">
      {/* Hero with Interactive 3D Humanoid Robot */}
      <section className="mx-auto max-w-6xl px-6 py-12 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_1fr]">
          <div className="space-y-6">
            <p className="text-[11px] uppercase tracking-[0.28em] text-[#7bb4ea]">
              DOF ROBOTICS · DOF TECH
            </p>
            <h1 className="font-display text-4xl font-normal leading-[1.08] tracking-[-0.02em] sm:text-6xl">
              Simülatörden İnsansı Robota
            </h1>
            <p className="text-[15px] leading-relaxed text-[#f2ede4]/75">
              Mustafa Mertcan, Yeşilköy’deki İstanbul İhtisas Serbest Bölgesi merkezli DOF
              Robotics’in kurucusu ve yönetim kurulu başkanıdır (CEO görevi Bakıt Baydaliev’dedir).
              Şirket hareketli simülatör, robotik atraksiyon, sürükleyici eğlence ve eğitim
              teknolojileri üretiyor; halka arz sonrası çizgide kendi mekânlarını işletmeye ve
              insansı / hizmet robotlarına odaklanıyor.
            </p>

            {/* Three sourced founding milestones — never collapsed to a single year */}
            <div className="grid grid-cols-3 gap-4 border-y border-white/[0.08] py-5">
              <div>
                <p className="font-display text-2xl tabular-nums">2006</p>
                <p className="mt-1 text-[11px] text-[#f2ede4]/55">Girişim &amp; Simulator Ent.</p>
              </div>
              <div className="border-l border-white/[0.08] pl-4">
                <p className="font-display text-2xl tabular-nums">2009</p>
                <p className="mt-1 text-[11px] text-[#f2ede4]/55">İlk simülatör piyasada</p>
              </div>
              <div className="border-l border-white/[0.08] pl-4">
                <p className="font-display text-2xl tabular-nums">2014</p>
                <p className="mt-1 text-[11px] text-[#f2ede4]/55">DOF Founder (LinkedIn)</p>
              </div>
            </div>

            <blockquote className="border-l border-[#3b89db] pl-5">
              <p className="font-display text-xl italic text-[#f2ede4]">
                “Çin’den almak yerine biz üretelim, teknoloji bize ait olsun istiyoruz.”
              </p>
              <footer className="mt-2 text-xs text-[#f2ede4]/50">
                EKONOMİ Gazetesi paneli, Ekonomim · 6 Ekim 2026
              </footer>
            </blockquote>
          </div>

          {/* Dedicated Interactive 3D Humanoid Robot */}
          <DofHumanoidRobot />
        </div>
      </section>

      {/* DOFRB IPO Tabular Data */}
      <section className="mx-auto max-w-6xl border-t border-white/[0.08] px-6 py-20 sm:px-8">
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-[11px] uppercase tracking-[0.26em] text-[#f2ede4]/45">
              Borsa İstanbul Yıldız Pazar
            </p>
            <h2 className="font-display mt-2 text-3xl sm:text-4xl">DOFRB Halka Arzı</h2>
          </div>
          <a
            href="https://kap.org.tr/en/api/file/download/4028328d998eebe80199ecec2a91069f"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.18em] text-[#7bb4ea] hover:text-[#f2ede4]"
          >
            KAP Genel Kurul Bilgilendirmesi (7 Kasım 2025)
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        <div className="grid gap-px bg-white/[0.08] sm:grid-cols-2 lg:grid-cols-4">
          {[
            { k: 'Talep Toplama', v: '3–5 Eylül 2025', s: 'Borsa İstanbul Yıldız Pazar' },
            { k: 'Sabit Fiyat', v: '45 TL', s: '45M TL nominal pay (30M + 15M)' },
            { k: 'Halka Açıklık', v: '%29,03', s: '2,025 milyar TL büyüklük' },
            { k: 'KAP Ortaklık', v: '%56,77 Pay', s: '%59,43 oy hakkı (7 Kasım 2025)' },
          ].map((item) => (
            <div key={item.k} className="bg-[#050404] p-7">
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#f2ede4]/45">{item.k}</p>
              <p className="font-display mt-3 text-3xl tabular-nums">{item.v}</p>
              <p className="mt-2 text-xs text-[#f2ede4]/55">{item.s}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Global Collaborations, IAAPA, Neo Planet & DOF TECH */}
      <section className="mx-auto max-w-6xl border-t border-white/[0.08] px-6 py-20 sm:px-8">
        <div className="grid gap-12 md:grid-cols-3">
          <div className="space-y-3">
            <p className="text-[11px] uppercase tracking-[0.24em] text-[#7bb4ea]">
              Ödüller &amp; İş Birlikleri
            </p>
            <h3 className="font-display text-2xl">IAAPA Brass Ring</h3>
            <p className="text-sm leading-relaxed text-[#f2ede4]/70">
              2016’da Hurricane 360 ile En İyi Yeni Ürün, 2022’de Digital Park: Mission Space ile
              IAAPA Brass Ring ödülleri. En büyük pazar ABD; basında öne çıkan iş birlikleri: Marvel
              Studios, Universal Studios, Transformers, Şirinler, Monster Jam ve Angry Birds.
            </p>
          </div>

          <div className="space-y-3">
            <p className="text-[11px] uppercase tracking-[0.24em] text-[#7bb4ea]">
              Deneyim Ekonomisi
            </p>
            <h3 className="font-display text-2xl">Neo Planet &amp; NeoCappadocia</h3>
            <p className="text-sm leading-relaxed text-[#f2ede4]/70">
              Ekipman üreticisinden kendi mekânlarını işleten bir yapıya geçiş. Robotik sistemler,
              yazılım, oyunlaştırma ve hikâye anlatıcılığını doğrudan ziyaretçiyle buluşturan yeni
              büyüme hattı.
            </p>
          </div>

          <div className="space-y-3">
            <p className="text-[11px] uppercase tracking-[0.24em] text-[#7bb4ea]">
              İnsansı Robotlar
            </p>
            <h3 className="font-display text-2xl">DOF TECH Fabrika Planı</h3>
            <p className="text-sm leading-relaxed text-[#f2ede4]/70">
              Haziran 2026 basın haberlerinde Arnavutköy / Kuzey Marmara Özel Endüstri Bölgesi’nde
              planlanan Türkiye’nin ilk insansı robot fabrikası (DOF TECH, 25 milyon dolar yatırım
              planı) ve hizmet/kiralama modeli vizyonu.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
