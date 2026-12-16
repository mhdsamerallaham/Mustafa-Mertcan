export interface SourceLink {
  label: string;
  url: string;
  date?: string;
}

export interface VerifiedQuote {
  text: string;
  source: string;
  date: string;
}

export interface ScreenItem {
  id: number;
  slug: string;
  ring: number; // 0 (top/wide) -> 2 (bottom/narrow)
  indexInRing: number; // 0..2
  kicker: string;
  title: string;
  subtitle: string;
  summary: string;
  bodyParagraphs: string[];
  highlights: string[];
  quote?: VerifiedQuote;
  sources: SourceLink[];
  image: string;
  diagramType?: 'ipo-timeline' | 'ocean-aquarium' | 'robot-human';
  scrollFeedLines: string[];
}

export const PROFILE_META = {
  name: 'Mustafa Mertcan',
  role: 'DOF Robotics Kurucusu ve Yönetim Kurulu Başkanı',
  sloganPrimary: "WHAT'S NEXT?",
  sloganSecondary: 'Duyguların Mühendisliği / Engineering of Emotions',
  location: 'İstanbul · Yeşilköy, İstanbul İhtisas Serbest Bölgesi',
  links: {
    youtube: 'https://youtube.com/@mertcanmustafa',
    dunya: 'https://www.dunya.com/yazar/mustafa-mertcan/1416',
    deik: 'https://www.deik.org.tr/turkiye-avrupa-is-konseyleri-turkiye-portekiz-is-konseyi',
  },
};

export const SCREENS_DATA: ScreenItem[] = [
  {
    id: 1,
    slug: 'dof-robotics',
    ring: 0,
    indexInRing: 0,
    kicker: '01 · DOF ROBOTICS',
    title: 'Simülatörden İnsansı Robota',
    subtitle: 'Kurucu ve Yönetim Kurulu Başkanı · Yeşilköy, İstanbul',
    summary:
      'Hareketli simülatör, robotik atraksiyon, sürükleyici eğlence ve eğitim teknolojileri üreten DOF Robotics; küresel iş birlikleri ve IAAPA Brass Ring ödülleriyle öne çıkıyor.',
    bodyParagraphs: [
      'Mustafa Mertcan, DOF Robotics’in kurucusu ve yönetim kurulu başkanıdır (şirketin CEO görevi Bakıt Baydaliev’dedir). Yeşilköy’deki İstanbul İhtisas Serbest Bölgesi merkezli şirket; hareketli simülatörler, robotik atraksiyonlar, sürükleyici eğlence ve eğitim teknolojileri geliştiriyor.',
      'Girişim yolculuğu kaynaklarda üç ayrı milatla yer alıyor: 2006 (öğrencilikte yolun ve Simulator Entertainment kaydının başlangıcı), 2009 (ilk simülatörün piyasaya çıkışı ve LinkedIn About metnindeki kuruluş ifadesi) ve Nisan 2014 (LinkedIn deneyim kartındaki DOF Founder başlangıcı). Şirket 2018’de Ar-Ge merkezi statüsü kazandı.',
      'En büyük pazarı ABD olan şirketin basında öne çıkan iş birlikleri arasında Marvel Studios, Universal Studios, Transformers, Şirinler, Monster Jam ve Angry Birds yer alıyor. DOF Robotics, 2016’da Hurricane 360 ile En İyi Yeni Ürün, 2022’de ise Digital Park: Mission Space ile IAAPA Brass Ring ödüllerini aldı.',
    ],
    highlights: [
      'Unvan: Kurucu ve Yönetim Kurulu Başkanı (CEO: Bakıt Baydaliev)',
      'Milatlar: 2006 girişim · 2009 ilk simülatör · 2014 DOF Founder · 2018 Ar-Ge merkezi',
      'IAAPA Brass Ring Ödülleri: 2016 (Hurricane 360) ve 2022 (Digital Park: Mission Space)',
      'Küresel iş birlikleri: Marvel Studios, Universal Studios, Transformers, Şirinler, Monster Jam, Angry Birds',
    ],
    sources: [
      {
        label: 'Anadolu Ajansı — IAAPA Expo 2022 Brass Ring',
        url: 'https://www.aa.com.tr',
        date: '17 Kasım 2022',
      },
      {
        label: 'Ekonomim — Rüştü Bozkurt Söyleşisi',
        url: 'https://www.ekonomim.com',
        date: '24 Haziran 2021',
      },
    ],
    image: '/assets/images/mustafa-01.webp',
    scrollFeedLines: [
      'DOF ROBOTICS // YEŞİLKÖY İSTANBUL',
      'KURUCU VE YÖNETİM KURULU BAŞKANI',
      '2006 GİRİŞİM · 2009 İLK SİMÜLATÖR · 2014 DOF FOUNDER',
      '2016 IAAPA BRASS RING — HURRICANE 360',
      '2018 AR-GE MERKEZİ STATÜSÜ',
      '2022 IAAPA BRASS RING — DIGITAL PARK: MISSION SPACE',
      'MARVEL STUDIOS · UNIVERSAL STUDIOS · TRANSFORMERS',
      'ŞİRİNLER · MONSTER JAM · ANGRY BIRDS',
      'DUYGULARIN MÜHENDİSLİĞİ / ENGINEERING OF EMOTIONS',
    ],
  },
  {
    id: 2,
    slug: 'halka-arz-dofrb',
    ring: 0,
    indexInRing: 1,
    kicker: '02 · BORSA İSTANBUL · DOFRB',
    title: 'Yıldız Pazar Halka Arzı',
    subtitle: '3–5 Eylül 2025 · Pay Başı 45 TL · %29,03 Halka Açıklık',
    summary:
      'DOF Robotics, 3–5 Eylül 2025 tarihlerinde DOFRB koduyla Borsa İstanbul Yıldız Pazar’da halka arz edildi.',
    bodyParagraphs: [
      'Forbes Türkiye (2 Eylül 2025) ve şirket duyurularına göre DOF Robotics halka arzı 3–5 Eylül 2025 tarihlerinde Borsa İstanbul Yıldız Pazar’da DOFRB koduyla gerçekleştirildi.',
      'Pay başı 45 TL sabit fiyatla toplam 45 milyon TL nominal pay (30 milyon TL sermaye artırımı, 15 milyon TL ortak satışı) yatırımcılara sunuldu. Halka açıklık oranı %29,03, toplam halka arz büyüklüğü ise 2,025 milyar TL olarak kayda geçti.',
      'KAP’ın 7 Kasım 2025 tarihli genel kurul bilgilendirmesinde Mustafa Mertcan’ın halka arz sonrası payı %56,77, oy hakkı ise %59,43 olarak açıklandı.',
    ],
    highlights: [
      'Pazar & Kod: Borsa İstanbul Yıldız Pazar · DOFRB',
      'Tarih: 3–5 Eylül 2025 · Sabit Fiyat: 45 TL',
      '45 milyon TL nominal pay (30M sermaye artırımı, 15M ortak satışı)',
      'Halka açıklık: %29,03 · Büyüklük: 2,025 milyar TL',
      'KAP (7 Kasım 2025): %56,77 pay · %59,43 oy hakkı',
    ],
    quote: {
      text: 'Ben halka arzımı yaparım sonra da kurumsallaşırım denilecek bir alan değil maalesef burası.',
      source: 'Halka arzda başarıya giden yol, Dünya Gazetesi',
      date: '26 Haziran 2024',
    },
    sources: [
      {
        label: 'Forbes Türkiye — Halka Arz',
        url: 'https://www.forbes.com.tr/para-yatirim/dof-robotics-yatirimci-destegiyle-buyume-planini-hizlandiriyor',
        date: '2 Eylül 2025',
      },
      {
        label: 'KAP — Genel Kurul Bilgilendirmesi',
        url: 'https://kap.org.tr/en/api/file/download/4028328d998eebe80199ecec2a91069f',
        date: '7 Kasım 2025',
      },
      {
        label: 'Dünya — Halka arzda başarıya giden yol',
        url: 'https://www.dunya.com/kose-yazisi/halka-arzda-basariya-giden-yol-stratejik-planlama-teknoloji-markalasma/733814',
        date: '26 Haziran 2024',
      },
    ],
    image: '/assets/images/mustafa-02.webp',
    diagramType: 'ipo-timeline',
    scrollFeedLines: [
      'BORSA İSTANBUL YILDIZ PAZAR // DOFRB',
      '3–5 EYLÜL 2025 · PAY BAŞI 45 TL SABİT FİYAT',
      '45 MİLYON TL NOMİNAL PAY (30M + 15M)',
      'HALKA AÇIKLIK: %29,03 · BÜYÜKLÜK: 2,025 MİLYAR TL',
      'KAP 7 KASIM 2025 // PAY %56,77 · OY HAKKI %59,43',
      'ÖNCE NAKİT AKIŞI, MARKA VE KURUMSALLAŞMA',
    ],
  },
  {
    id: 3,
    slug: 'ntv-dijital-beyin',
    ring: 0,
    indexInRing: 2,
    kicker: '03 · TELEVİZYON · NTV',
    title: 'NTV Dijital Beyin',
    subtitle: 'Eylül 2024’ten Beri · Zehra Küçük ile Yapay Zekâ Programı',
    summary:
      '9 Eylül 2024’ten bu yana Zehra Küçük’ün sunduğu NTV Dijital Beyin programında daimi konuk ve programcı olarak yapay zekânın dönüşümünü anlatıyor.',
    bodyParagraphs: [
      'Mustafa Mertcan, 9 Eylül 2024’ten itibaren Zehra Küçük’ün sunduğu ve GrayCats Medya yapımcılığındaki NTV Dijital Beyin programında daimi konuk / programcı olarak yer alıyor.',
      'İlk sezonda Pazartesi 16.30’da ekrana gelen program, 2025–2026 yayın dönemi duyurularında Perşembe 16.30 kuşağında izleyicilerle buluşuyor.',
      'Programda yapay zekânın iş dünyasına, mesleklere ve gündelik hayata etkileri somut sorular üzerinden ele alınıyor; yayın kayıtları ve program klipleri YouTube ve sosyal medya kanallarında paylaşılıyor.',
    ],
    highlights: [
      'Başlangıç: 9 Eylül 2024 · Kanal: NTV',
      'Sunucu: Zehra Küçük · Yapımcı: GrayCats Medya',
      'Yayın kuşağı: İlk sezon Pazartesi 16.30 · 2025–2026 Perşembe 16.30',
      'Kişisel YouTube kanalı: youtube.com/@mertcanmustafa',
    ],
    sources: [
      {
        label: 'Mustafa Mertcan YouTube Kanalı',
        url: 'https://youtube.com/@mertcanmustafa',
      },
    ],
    image: '/assets/images/mustafa-03.webp',
    scrollFeedLines: [
      'NTV DİJİTAL BEYİN // 9 EYLÜL 2024’TEN BERİ',
      'SUNUCU: ZEHRA KÜÇÜK · YAPIMCI: GRAYCATS MEDYA',
      'PERŞEMBE 16.30 · YAPAY ZEKÂ VE GELECEK',
      'TV PROGRAMMER @NTVDIJITALBEYIN',
      'MESLEKLERİN DÖNÜŞÜMÜ VE UYUM HATTI',
      'YOUTUBE.COM/@MERTCANMUSTAFA',
    ],
  },
  {
    id: 4,
    slug: 'dunya-gelecekten-haber',
    ring: 1,
    indexInRing: 0,
    kicker: '04 · DÜNYA GAZETESİ',
    title: 'Gelecekten Haber Köşesi',
    subtitle: '29 Kasım 2022 – 26 Haziran 2024 · 16 Köşe Yazısı',
    summary:
      'Dünya Gazetesi’nde “Gelecekten Haber” başlığı altında yayımlanan 16 köşe yazısında ihracat, yapay zekâ, kurumsallaşma ve liderlik temalarını işledi.',
    bodyParagraphs: [
      'Mustafa Mertcan’ın kendi imzasıyla yayımlanan köşe yazıları Dünya Gazetesi’nde “Gelecekten Haber” başlığı altında 29 Kasım 2022 ile 26 Haziran 2024 tarihleri arasında okurlarla buluştu.',
      'Yazılar; ihracat vizyonu (“Herkes ihracat yapabilir mi?”), yapay zekâ ve robotların mesleklere etkisi (“Robotlar işimizi elimizden alabilir mi?”, “Yapay zekâ neden binlerce girişimi tehdit ediyor?”), deprem hazırlığı (“Teknoloji ile kurtarılabilecek hayatlar”), kriz yönetimi (“İş dünyasının yeni sınavı: Ye kürküm ye!”) ve sermaye piyasaları (“Halka arzda başarıya giden yol”) ekseninde şekillendi.',
      'Not: EKONOMİ Gazetesi / Ekonomim ise Mustafa Mertcan’ı köşe yazarı olarak değil; 2021 Rüştü Bozkurt söyleşisi, 2025 halka arz profili ve 6 Ekim 2026 paneliyle haber, röportaj ve panel konuğu olarak izledi.',
    ],
    highlights: [
      'Halka arzda başarıya giden yol (26 Haziran 2024)',
      'Yapay zekâ teknolojileri hız kesmiyor (7 Haziran 2024)',
      'Yapay zekâ neden binlerce girişimi tehdit ediyor? (24 Mayıs 2024)',
      'Elektrikli araçların geleceği (10 Mayıs 2024) · Yapay zekâ üretime de el atıyor! (26 Nisan 2024)',
      'Apple Vision Pro ne kadar yeni? (9 Haziran 2023) · Teknoloji ile kurtarılabilecek hayatlar (25 Şubat 2023)',
      'İş dünyasının yeni sınavı: Ye kürküm ye! (20 Ocak 2023) · Herkes ihracat yapabilir mi? (14 Aralık 2022)',
      'Robotlar işimizi elimizden alabilir mi? (9 Aralık 2022) · Çin’in sınavı, Türkiye’nin fırsatı (29 Kasım 2022)',
    ],
    quote: {
      text: 'Dünya bir okyanus ve Türkiye, okyanusun içindeki bir akvaryum; eğer büyük balık olmak istiyorsak bu akvaryumdan çıkmak zorundayız.',
      source: 'Herkes ihracat yapabilir mi?, Dünya Gazetesi',
      date: '14 Aralık 2022',
    },
    sources: [
      {
        label: 'Dünya Gazetesi Yazar Sayfası',
        url: 'https://www.dunya.com/yazar/mustafa-mertcan/1416',
        date: '2022–2024',
      },
      {
        label: 'Herkes ihracat yapabilir mi?',
        url: 'https://www.dunya.com/kose-yazisi/herkes-ihracat-yapabilir-mi/677231',
        date: '14 Aralık 2022',
      },
      {
        label: 'İş dünyasının yeni sınavı: Ye kürküm ye!',
        url: 'https://www.dunya.com/kose-yazisi/is-dunyasinin-yeni-sinavi-ye-kurkum-ye/683136',
        date: '20 Ocak 2023',
      },
      {
        label: 'Teknoloji ile kurtarılabilecek hayatlar',
        url: 'https://www.dunya.com/kose-yazisi/teknoloji-ile-kurtarilabilecek-hayatlar/686661',
        date: '25 Şubat 2023',
      },
    ],
    image: '/assets/images/mustafa-04.webp',
    diagramType: 'ocean-aquarium',
    scrollFeedLines: [
      'DÜNYA GAZETESİ // GELECEKTEN HABER',
      '29 KASIM 2022 — 26 HAZİRAN 2024',
      'HALKA ARZDA BAŞARIYA GİDEN YOL · 26 HAZ 2024',
      'YAPAY ZEKÂ NEDEN BİNLERCE GİRİŞİMİ TEHDİT EDİYOR?',
      'TEKNOLOJİ İLE KURTARILABİLECEK HAYATLAR · 25 ŞUB 2023',
      'İŞ DÜNYASININ YENİ SINAVI: YE KÜRKÜM YE!',
      'HERKES İHRACAT YAPABİLİR Mİ? · 14 ARA 2022',
      'ROBOTLAR İŞİMİZİ ELİMİZDEN ALABİLİR Mİ? · 9 ARA 2022',
      'DÜNYA BİR OKYANUS, TÜRKİYE BİR AKVARYUM',
    ],
  },
  {
    id: 5,
    slug: 'deik-turkiye-portekiz',
    ring: 1,
    indexInRing: 1,
    kicker: '05 · EKONOMİ DİPLOMASİSİ',
    title: 'DEİK Türkiye–Portekiz İş Konseyi',
    subtitle: 'Başkanlık Görevi · 2025–2027 Dönemi',
    summary:
      '19 Ocak 2026’da açıklanan DEİK 2025–2027 dönemi listesinde Türkiye–Portekiz İş Konseyi Başkanlığı görevine yeniden seçildi.',
    bodyParagraphs: [
      'Mustafa Mertcan, Dış Ekonomik İlişkiler Kurulu (DEİK) bünyesinde Türkiye–Portekiz İş Konseyi Başkanı olarak görev yapıyor.',
      '19 Ocak 2026 tarihinde açıklanan 2025–2027 dönemi iş konseyleri başkanları listesinde yeniden bu görevin başına getirildi.',
      'Teknoloji ihracatı, Lizbon Web Summit temasları ve iki ülke arasındaki ticari diplomasi köprüsü bu görevin ana odak alanlarını oluşturuyor.',
    ],
    highlights: [
      'Görev: DEİK Türkiye–Portekiz İş Konseyi Başkanı',
      'Dönem: 2025–2027 (19 Ocak 2026 açıklamasıyla yenilendi)',
      'Odak: Ekonomi diplomasisi, teknoloji ve ihracat iş birlikleri, Web Summit Lizbon',
    ],
    sources: [
      {
        label: 'CNBC-e — DEİK Yeni Dönem İş Konseyi Başkanları',
        url: 'https://www.cnbce.com/haberler/deikte-yeni-donem-is-konseylerinin-baskanlari-belli-oldu-h23294',
        date: '19 Ocak 2026',
      },
      {
        label: 'DEİK Resmi Konsey Sayfası',
        url: 'https://www.deik.org.tr/turkiye-avrupa-is-konseyleri-turkiye-portekiz-is-konseyi',
      },
    ],
    image: '/assets/images/mustafa-05.webp',
    scrollFeedLines: [
      'DEİK // DIŞ EKONOMİK İLİŞKİLER KURULU',
      'TÜRKİYE–PORTEKİZ İŞ KONSEYİ BAŞKANI',
      '2025–2027 DÖNEMİ YENİDEN GÖREVDE (19 OCAK 2026)',
      'LİZBON WEB SUMMIT · EKONOMİ DİPLOMASİSİ',
      'TEKNOLOJİ İHRACATI VE KÜRESEL İŞ BİRLİĞİ',
    ],
  },
  {
    id: 6,
    slug: 'neo-planet-neocappadocia',
    ring: 1,
    indexInRing: 2,
    kicker: '06 · DENEYİM EKONOMİSİ',
    title: 'Neo Planet & NeoCappadocia',
    subtitle: 'Üreticiden İşletmeciye Stratejik Dönüşüm',
    summary:
      'Halka arz sonrası stratejik eksen, yalnızca ekipman ve simülatör satmaktan kendi deneyim mekânlarını işletmeye doğru genişliyor.',
    bodyParagraphs: [
      'Yıllar boyunca dünyanın dört bir yanındaki eğlence merkezlerine hareketli simülatör ve robotik atraksiyon sağlayan DOF Robotics, halka arz sonrası çizgisinde kendi mekânlarını işleten bir deneyim ekonomisi modeline geçiyor.',
      'Neo Planet ve NeoCappadocia projeleri, donanım mühendisliğini yazılım, oyunlaştırma ve hikâye anlatıcılığıyla birleştirerek doğrudan son ziyaretçiyle buluşturan bu dönüşümün vitrini olarak konumlanıyor.',
      'Daily Sabah (4 Mayıs 2026) ve Dr. Soner Gökten röportajında (15 Mayıs 2026) bu vizyon, Türkiye’yi teknoloji odaklı bir deneyim merkezine dönüştürme hedefiyle birlikte aktarılıyor.',
    ],
    highlights: [
      'Dönüşüm: Makine ve ekipman üreticisinden deneyim işletmeciliğine geçiş',
      'Projeler: Neo Planet ve NeoCappadocia',
      'Bileşenler: Robotik sistemler, yazılım, oyun, hikâye anlatıcılığı ve bütünleşik deneyim',
    ],
    quote: {
      text: 'We are not just a manufacturer of machines and toys. We bring together robotic systems, software, games, storytelling, and overall experience.',
      source: 'Dr. Soner Gökten röportajı şirket özeti',
      date: '15 Mayıs 2026',
    },
    sources: [
      {
        label: 'Dr. Soner Gökten YouTube Röportajı',
        url: 'https://www.youtube.com/watch?v=DtzbzDDFv2k',
        date: '15 Mayıs 2026',
      },
      {
        label: 'Daily Sabah — Technology-Driven Experience Hub',
        url: 'https://www.dailysabah.com',
        date: '4 Mayıs 2026',
      },
    ],
    image: '/assets/images/mustafa-06.webp',
    scrollFeedLines: [
      'NEO PLANET // NEOCAPPADOCIA',
      'ÜRETİCİDEN İŞLETMECİYE DÖNÜŞÜM',
      'PEOPLE ARE NOW BUYING EXPERIENCES',
      'ROBOTİK SİSTEMLER + YAZILIM + HİKÂYE ANLATICILIĞI',
      'DAILY SABAH (4 MAYIS 2026) · SONER GÖKTEN (15 MAYIS 2026)',
    ],
  },
  {
    id: 7,
    slug: 'dof-tech-insansi-robot',
    ring: 2,
    indexInRing: 0,
    kicker: '07 · DOF TECH',
    title: 'İnsansı Robot Fabrikası Planı',
    subtitle: 'Arnavutköy / Kuzey Marmara Özel Endüstri Bölgesi',
    summary:
      'Türkiye’nin ilk insansı robot fabrikası planı DOF TECH ile teknolojiyi yalnızca ithal eden değil, geliştiren ve üreten bir ekosistem hedefleniyor.',
    bodyParagraphs: [
      'Halka arz sonrası büyüme ekseninde insansı ve hizmet robotları önemli bir yer tutuyor. CNBC-e (4 Eylül 2025), Swipeline (18 Haziran 2026) ve EKONOMİ Gazetesi paneli (6 Ekim 2026) haberlerinde Türkiye’nin ilk insansı robot fabrikası planı DOF TECH öne çıkıyor.',
      'Haziran 2026 tarihli haberlerde Arnavutköy / Kuzey Marmara Özel Endüstri Bölgesi’nde planlanan DOF TECH yatırımı (25 milyon dolar) aktarıldı.',
      'Mustafa Mertcan, 6 Ekim 2026’daki EKONOMİ Gazetesi panelinde robotik teknolojilerde asıl meselenin bu teknolojinin kimin kontrolünde olacağı olduğunu vurgulayarak, yüksek yatırım maliyetine katlanmadan yararlanılabilen hizmet ve kiralama modellerine de dikkat çekti.',
    ],
    highlights: [
      'Proje: DOF TECH — Türkiye’nin ilk insansı robot fabrikası planı',
      'Konum: Arnavutköy / Kuzey Marmara Özel Endüstri Bölgesi',
      'Yaklaşım: Yeni teknolojilere karşı değil, yan yana yürümek',
    ],
    quote: {
      text: 'Çin’den almak yerine biz üretelim, teknoloji bize ait olsun istiyoruz.',
      source: 'EKONOMİ Gazetesi paneli, Ekonomim',
      date: '6 Ekim 2026',
    },
    sources: [
      {
        label: 'Ekonomim — EKONOMİ Gazetesi Paneli',
        url: 'https://www.ekonomim.com/ekonomi/yatirim-ve-uretim-anlayisi-teknoloji-ile-yeniden-sekilleniyor-haberi-922747',
        date: '6 Ekim 2026',
      },
      {
        label: 'Dünya — Robotlar işimizi elimizden alabilir mi?',
        url: 'https://www.dunya.com/kose-yazisi/robotlar-isimizi-elimizden-alabilir-mi/676668',
        date: '9 Aralık 2022',
      },
    ],
    image: '/assets/images/mustafa-07.webp',
    diagramType: 'robot-human',
    scrollFeedLines: [
      'DOF TECH // İNSANSI ROBOT FABRİKASI PLANI',
      'ARNAVUTKÖY / KUZEY MARMARA ÖZEL ENDÜSTRİ BÖLGESİ',
      'ÇİN’DEN ALMAK YERİNE BİZ ÜRETELİM',
      'EĞER TEKNOLOJİ BİZDEYSE KORKMAMIZA GEREK YOK',
      'YENİ TEKNOLOJİLERE KARŞI DEĞİL, YAN YANA',
    ],
  },
  {
    id: 8,
    slug: 'tepea-ve-konusmalar',
    ring: 2,
    indexInRing: 1,
    kicker: '08 · TEPEA & SAHNE',
    title: 'TEPEA ve Konuşmalar',
    subtitle: 'Sektör Temsili, Üniversiteler ve İş Basını Yayınları',
    summary:
      'TEPEA kurucu başkanlığından Yüksek İstişare Kurulu üyeliğine; IEEE IZU’dan Swipeline Live ve Bloomberg HT’ye uzanan kamusal anlatı.',
    bodyParagraphs: [
      'Mustafa Mertcan, Tüm Eğlence Park Etkinlik ve Atraksiyon Derneği’nin (TEPEA) kurucu başkanı olarak görev yaptı; KAP özgeçmişine göre halen derneğin Yüksek İstişare Kurulu üyesidir.',
      'Girişimcilik, yapay zekâ uyumu ve teknoloji ihracatı üzerine üniversite sahnelerinde ve ekonomi yayınlarında konuşmalar gerçekleştiriyor.',
      'Öne çıkan yayın ve sahneler arasında Dr. Soner Gökten YouTube (2026), Swipeline Live (26 Haziran 2026), EKONOMİ Gazetesi Paneli (6 Ekim 2026), IEEE IZU (Mayıs 2025), Ekotürk Gün Ortası (Ocak 2025), NTV Pasaport (Ocak 2025), Bloomberg HT Varlık Yönetimi (Eylül 2024), Halkbank Gençiz (Volkswagen Arena) ve BTÜ Konuşmaları (bölüm 64) yer alıyor.',
    ],
    highlights: [
      'TEPEA (Tüm Eğlence Park Etkinlik ve Atraksiyon Derneği) kurucu başkanı · YİK üyesi',
      'Swipeline Live (26 Haziran 2026) · Dr. Soner Gökten YouTube (2026)',
      'Bloomberg HT Varlık Yönetimi (Eylül 2024) · Ekotürk & NTV Pasaport (Ocak 2025)',
      'IEEE IZU (Mayıs 2025) · Halkbank Gençiz (Volkswagen Arena) · BTÜ Konuşmaları #64',
    ],
    quote: {
      text: 'Biz onlarla uyum içinde yaşayıp kendimizi yeni mesleklere ve alanlara yönlendirebilecek miyiz? Yoksa vah vah başımıza gelenler diye ağlayacak mıyız?',
      source: 'Robotlar işimizi elimizden alabilir mi?, Dünya Gazetesi',
      date: '9 Aralık 2022',
    },
    sources: [
      {
        label: 'Dr. Soner Gökten YouTube Röportajı',
        url: 'https://www.youtube.com/watch?v=DtzbzDDFv2k',
        date: '2026',
      },
      {
        label: 'Ekonomim — EKONOMİ Paneli',
        url: 'https://www.ekonomim.com/ekonomi/yatirim-ve-uretim-anlayisi-teknoloji-ile-yeniden-sekilleniyor-haberi-922747',
        date: '6 Ekim 2026',
      },
    ],
    image: '/assets/images/mustafa-08.webp',
    scrollFeedLines: [
      'TEPEA // KURUCU BAŞKAN & YİK ÜYESİ',
      'SWIPELINE LIVE (26 HAZ 2026) · SONER GÖKTEN (2026)',
      'BLOOMBERG HT · EKOTÜRK · NTV PASAPORT',
      'IEEE IZU (MAYIS 2025) · HALKBANK GENÇİZ',
      'BTÜ KONUŞMALARI #64 · EKONOMİ PANELİ (6 EKİM 2026)',
    ],
  },
  {
    id: 9,
    slug: 'kisisel-hikaye-koyden-kahraman',
    ring: 2,
    indexInRing: 2,
    kicker: '09 · KİŞİSEL HİKÂYE',
    title: 'Pınarbaşı’ndan Dünyaya',
    subtitle: 'Sekiz Kardeşin En Küçüğü · Meslek Lisesi · “Köyden Kahraman”',
    summary:
      '1981’de Kastamonu Pınarbaşı’nda başlayan, Almanya’da kaynak ustası bir babanın emeği ve meslek lisesiyle şekillenen bir teknoloji girişimciliği hikâyesi.',
    bodyParagraphs: [
      '1981 yılında Kastamonu’nun Pınarbaşı ilçesinde, sekiz kardeşin en küçüğü olarak dünyaya geldi. Babası Almanya’da kaynak ustası olarak çalıştı.',
      'İş hayatına meslek lisesinde başladı; LinkedIn deneyim kaydında 1997–98 döneminde Ülker stajı yer alıyor. 2001–2006 yılları arasında Zonguldak Karaelmas / Bülent Ecevit Üniversitesi Teknik Eğitim Fakültesi’nde eğitim gördü ve simülatör merakı bu yıllarda filizlendi.',
      'LinkedIn profiline göre evli ve üç çocuk babası olan Mustafa Mertcan, Pınarbaşı’ndan Yeşilköy’e ve oradan küresel sahnelere uzanan yolculuğunda kendi toprağından teknoloji kahramanları çıkabileceğine olan inancını vurguluyor.',
    ],
    highlights: [
      'Doğum: 1981, Pınarbaşı, Kastamonu · Sekiz kardeşin en küçüğü',
      'Aile: Kaynak ustası baba (Almanya) · Evli, üç çocuk',
      'Eğitim: Meslek lisesi · Zonguldak Karaelmas / Bülent Ecevit Üni. Teknik Eğitim Fak. (2001–2006)',
      'İlk adımlar: 1997–98 Ülker stajı · Üniversitede başlayan simülatör merakı',
    ],
    quote: {
      text: 'Kendi köyümüzden kahraman çıkacağına inanmamız lazım.',
      source: 'Swipeline Live özeti',
      date: '29 Haziran 2026',
    },
    sources: [
      {
        label: 'Kastamonu İstiklal — Portre',
        url: 'https://www.kastamonuistiklal.com/yapay-zekanin-gelecegini-turkiyeye-bir-kastamonulu-anlatiyor',
        date: '15 Eylül 2024',
      },
      {
        label: 'Ekonomist — Sibel Atik Röportajı',
        url: 'https://www.ekonomist.com.tr/makale/yuzde-29-unu-halka-arz-edip-yurt-disi-yatirimlari-hizlandiracak--64484',
        date: '29 Ağustos 2025',
      },
    ],
    image: '/assets/images/mustafa-09.webp',
    scrollFeedLines: [
      '1981 // PINARBAŞI, KASTAMONU',
      'SEKİZ KARDEŞİN EN KÜÇÜĞÜ',
      'ALMANYA’DA KAYNAK USTASI BİR BABA',
      'MESLEK LİSESİ · 1997–98 ÜLKER STAJI',
      'ZONGULDAK KARAELMAS / BÜLENT ECEVİT ÜNİ. (2001–2006)',
      'KENDİ KÖYÜMÜZDEN KAHRAMAN ÇIKACAĞINA İNANMAMIZ LAZIM',
    ],
  },
];
