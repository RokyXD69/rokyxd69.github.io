const products = [
  {
    id: 1,
    name: "Yamaha YZF-R1",
    price: 18000,
    category: "motor",
    image: "images/2026_YZF-R1_DPBMC_AUS_STU_001_750x600.jpg",
    description: "Yamaha R1 je vrhunski sportski motocikl s iznimnim performansama, agresivnim dizajnom i tehnologijom preuzetom iz MotoGP-a.",
    specs: [
      "Zapremina: 998 cc",
      "Snaga: 200 KS",
      "Tip: SuperSport",
      "Gorivo: Benzin",
      "Težina: 201 kg",
      "Godina: 2024"
    ]
  },
  {
    id: 2,
    name: "Suzuki Avenis 125cc",
    price: 2500,
    category: "skuter",
    image: "images/Suzuki-Avenis-125-m3-color-silver-1.png",
    description: "Praktičan i ekonomičan skuter idealan za gradske vožnje. Niska potrošnja goriva i jednostavno održavanje.",
    specs: [
      "Zapremina: 125 cc",
      "Snaga: 11 KS",
      "Tip: Skuter",
      "Gorivo: Benzin",
      "Težina: 118 kg",
      "Max. brzina: 90 km/h"
    ]
  },
  {
    id: 3,
    name: "Lanac motora",
    price: 120,
    category: "dio",
    image: "images/djelovi/lancuch-napedowy-118-ogniw-mini-cross_1_m2.webp",
    description: "Visokokvalitetan lanac za motocikl, izrađen od čvrste legure čelika za dugotrajnu izdržljivost.",
    specs: [
      "Tip: Lanac",
      "Dužina: 118 karika",
      "Materijal: Čelik",
      "Kompatibilnost: Mini cross",
      "Garancija: 2 godine"
    ]
  },
  {
    id: 4,
    name: "Kaciga AGV",
    price: 600,
    category: "oprema",
    image: "images/oprema/8200124-1902-r3_s-r10-helmet_abdb0829-511c-483a-9bed-4a82ab5a855a-1.webp",
    description: "Premium integralna kaciga s naprednom tehnologijom za maksimalnu sigurnost i udobnost.",
    specs: [
      "Tip: Integralna kaciga",
      "Certifikat: ECE 22.06",
      "Ventilacija: Da",
      "Vizir: Uključen",
      "Veličine: S, M, L, XL"
    ]
  },
  {
    id: 5,
    name: "Suzuki GSX-R1000",
    price: 28000,
    category: "motor",
    image: "images/GSX-R1000R_M6_blue.png",
    description: "Legenda među sportskim motorima. Izuzetne performanse na stazi i cesti.",
    specs: [
      "Zapremina: 999 cc",
      "Snaga: 202 KS",
      "Tip: SuperSport",
      "Gorivo: Benzin",
      "Težina: 203 kg",
      "Godina: 2024"
    ]
  },
  {
    id: 6,
    name: "Kawasaki KX-250F",
    price: 48000,
    category: "motor",
    image: "images/kawasaki-kx250-2025-1.jpg",
    description: "Profesionalni motocross motor za najzahtjevnije vozače i utrke.",
    specs: [
      "Zapremina: 249 cc",
      "Snaga: 45 KS",
      "Tip: Motocross",
      "Gorivo: Benzin",
      "Težina: 107 kg",
      "Suspenzija: Fully adjustable"
    ]
  },
  {
    id: 7,
    name: "Yamaha MT-07",
    price: 8500,
    category: "motor",
    image: "images/14_boja_2022-Yamaha-MT07-EU-Tech_Black-Studio-001-03.jpg",
    description: "Nagradivani naked bike s izuzetnim performansama i agilnim voznim karakteristikama.",
    specs: [
      "Zapremina: 689 cc",
      "Snaga: 74 KS",
      "Tip: Naked",
      "Gorivo: Benzin",
      "Težina: 184 kg",
      "Godina: 2024"
    ]
  },
  {
    id: 8,
    name: "Honda PCX 125",
    price: 3200,
    category: "skuter",
    image: "images/25YM_PCX_04.jpg",
    description: "Moderan i praktičan skuter s ekonomičnom potrošnjom i ugodnom vožnjom.",
    specs: [
      "Zapremina: 125 cc",
      "Snaga: 12 KS",
      "Potrošnja: 2.1 L/100km",
      "Težina: 132 kg",
      "Kapacitet rezervoara: 8 L"
    ]
  },
  {
    id: 9,
    name: "Pirelli Diablo Rosso IV",
    price: 280,
    category: "dio",
    image: "images/djelovi/pirelli_moto_diablo_rosso_4_base_992x992.png",
    description: "Visokokvalitetne sportske gume za suho i vlažno vrijeme.",
    specs: [
      "Dimenzije: 120/70 ZR17",
      "Tip: Sportske gume",
      "Sezona: Ljetne",
      "Trajnost: 8000-10000 km",
      "Garancija: 5 godina"
    ]
  },
  {
    id: 10,
    name: "Jakna Alpinestars",
    price: 350,
    category: "oprema",
    image: "images/oprema/alpinestars-moto-jakna-air-v2-white-Jacket-1.jpg",
    description: "Kožna jakna s protektorima za maksimalnu zaštitu i stil.",
    specs: [
      "Materijal: Koža",
      "Protektori: Ramena, laktovi, leda",
      "Ventilacija: Da",
      "Vodootporna: Da",
      "Veličine: S-XXL"
    ]
  },
  {
    id: 11,
    name: "Kawasaki Ninja 400",
    price: 6500,
    category: "motor",
    image: "images/kawasaki-ninja-400-se-399-cm3-slika-125906633.jpg",
    description: "Savršen motor za početnike i iskusne vozače koji traže zabavu.",
    specs: [
      "Zapremina: 399 cc",
      "Snaga: 45 KS",
      "Tip: Sport-Touring",
      "Težina: 168 kg",
      "Godina: 2024"
    ]
  },
  {
    id: 12,
    name: "Vespa Primavera 50",
    price: 2800,
    category: "skuter",
    image: "images/Vespa-Primavera-boja-blu-energico-glossy.webp",
    description: "Kultni talijanski skuter s retro dizajnom i modernom tehnologijom.",
    specs: [
      "Zapremina: 50 cc",
      "Snaga: 4.2 KS",
      "Vozačka dozvola: AM (50cc)",
      "Težina: 99 kg",
      "Boje: Crvena, Plava, Crna"
    ]
  },
  {
    id: 13,
    name: "Akumulator Yuasa",
    price: 85,
    category: "dio",
    image: "images/djelovi/akumulator-yuasa-yb9l-b_1.webp",
    description: "Visokokvalitetan bezodržavni akumulator za sve tipove motocikala.",
    specs: [
      "Kapacitet: 12V 9Ah",
      "Dimenzije: 150x87x93 mm",
      "Polaritet: Normal",
      "Garancija: 2 godine",
      "Odličan za: Yamaha, Honda, Suzuki"
    ]
  },
  {
    id: 14,
    name: "Rukavice Dainese",
    price: 120,
    category: "oprema",
    image: "images/oprema/products-9388.webp",
    description: "Sportsko-turističke rukavice s karbonskim protektorima.",
    specs: [
      "Materijal: Koža + mesh",
      "Protektori: Karbonski knuckle",
      "Ventilacija: Da",
      "Touchscreen: Da",
      "Veličine: XS-XXL"
    ]
  },
  {
    id: 15,
    name: "BMW R 1250 GS",
    price: 22000,
    category: "motor",
    image: "images/010-637925203585672143-bmw-r-1250-gs.webp",
    description: "Vrhunski adventure motor za sve terene i udaljene destinacije.",
    specs: [
      "Zapremina: 1254 cc",
      "Snaga: 136 KS",
      "Tip: Adventure",
      "Težina: 249 kg",
      "Godina: 2024"
    ]
  },
  {
    id: 16,
    name: "Piaggio Liberty 150",
    price: 3800,
    category: "skuter",
    image: "images/2021_liberty_bronzo_3-4 ant Dx_62352_bianco-1100x786-550x550w.jpg",
    description: "Pouzdan i moderan skuter za dnevnu upotrebu u gradu.",
    specs: [
      "Zapremina: 155 cc",
      "Snaga: 14 KS",
      "ABS: Da",
      "Težina: 122 kg",
      "Bočna vrećica: Opcija"
    ]
  },
  {
    id: 17,
    name: "Pločice kočnica EBC",
    price: 65,
    category: "dio",
    image: "images/djelovi/prednji-set-ebc-pd03kf125-kocioni-disk-premium-oe-kocione-plocice-yellowstuff.jpg",
    description: "Visokokvalitetne pločice kočnica za bolje kočenje i trajnost.",
    specs: [
      "Tip: Sinter metal",
      "Kompatibilnost: Većina japanskih motora",
      "Trajnost: 15000-20000 km",
      "Pakovanje: 4 komada",
      "Boja: Crvena"
    ]
  },
  {
    id: 18,
    name: "Čizme TCX",
    price: 220,
    category: "oprema",
    image: "images/oprema/7655-NERS_01_grande.webp",
    description: "Turističke čizme s visokom zaštitom i udobnošću za dugotrajnu vožnju.",
    specs: [
      "Visina: do gležnja",
      "Materijal: Koža + tekstil",
      "Vodootpornost: Gore-Tex",
      "Podesive kopče: Da",
      "Veličine: 39-48"
    ]
  },
  {
    id: 19,
    name: "Ducati Panigale V4",
    price: 32000,
    category: "motor",
    image: "images/ducati-panigale-v4_1.jpg",
    description: "Ekskluzivni italijanski supersport s MotoGP tehnologijom.",
    specs: [
      "Zapremina: 1103 cc",
      "Snaga: 214 KS",
      "Tip: Superbike",
      "Težina: 198 kg",
      "0-100 km/h: 2.9s"
    ]
  },
  {
    id: 20,
    name: "Podloga za motor",
    price: 45,
    category: "dio",
    image: "images/oprema/0004312_podloga-za-motormalabijela-420x340mm_1200.jpeg",
    description: "Čvrsta podloga za parking i održavanje motocikla.",
    specs: [
      "Materijal: PVC",
      "Dimenzije: 120x60 cm",
      "Debljina: 8 mm",
      "Boja: Bjela",
      "Otpornost na ulje: Da"
    ]
  },
  {
    id: 21,
    name: "KTM 1290 Super Duke R",
    price: 19500,
    category: "motor",
    image: "images/001-638047874847317257-ktm-1290-super-duke-r.webp",
    description: "Naked motocikl s brutalnom snagom i preciznim upravljanjem za iskusne vozače.",
    specs: [
      "Zapremina: 1301 cc",
      "Snaga: 180 KS",
      "Tip: Naked",
      "Gorivo: Benzin",
      "Težina: 189 kg",
      "Godina: 2024"
    ]
  },
  {
    id: 22,
    name: "Nosač za mobitel Quad Lock",
    price: 70,
    category: "oprema",
    image: "images/oprema/quad.webp",
    description: "Pouzdani nosač za pametni telefon s antivibracijskim modulom.",
    specs: [
      "Tip: Nosač za volan",
      "Materijal: Aluminij/Polikarbonat",
      "Antivibracija: Da",
      "Rotacija: 360 stupnjeva",
      "Kompatibilnost: Univerzalni"
    ]
  },
  {
    id: 23,
    name: "Motul 7100 4T 10W-40 ulje",
    price: 20,
    category: "dio",
    image: "images/djelovi/motul-7100-ma2-ester-10w40-4l-syntetyczny-olej-silnikowy_2.webp",
    description: "100% sintetičko ulje za 4-taktne motore, pruža vrhunsku zaštitu.",
    specs: [
      "Zapremina: 1 L",
      "Viskozitet: 10W-40",
      "Tip: Sintetičko",
      "Primjena: Motocikli",
      "Norma: JASO MA2"
    ]
  },
  {
    id: 24,
    name: "Štitnici za koljena Fox Racing",
    price: 85,
    category: "oprema",
    image: "images/oprema/i-10.webp",
    description: "Ergonomski štitnici za koljena koji ne sputavaju pokrete.",
    specs: [
      "Materijal: Plastika/Pjena",
      "Tip: Štitnici za koljena",
      "Zatvaranje: Čičak",
      "Certifikat: EN 1621-1",
      "Veličina: Univerzalna"
    ]
  },
  {
    id: 25,
    name: "SYM Symphony ST 125",
    price: 2600,
    category: "skuter",
    image: "images/SYMPHONY_ST_125_LC_ABS_MAT_BLACK-778x584.webp",
    description: "Elegancija i praktičnost u gradskoj vožnji s velikim kotačima.",
    specs: [
      "Zapremina: 125 cc",
      "Snaga: 11.5 KS",
      "Tip: Skuter",
      "Gorivo: Benzin",
      "Težina: 122 kg",
      "Max. brzina: 95 km/h"
    ]
  }
];