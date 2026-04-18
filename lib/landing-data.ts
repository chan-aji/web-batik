import {
  Award,
  Palette,
  ShieldCheck,
  Sparkles
} from "lucide-react";

import type {
  CategoryItem,
  CollectionItem,
  FeatureItem,
  FooterLinkGroup,
  GalleryItem,
  HeroPanel,
  NavItem,
  ProcessStep,
  TestimonialItem
} from "@/lib/types";

export const brandName = "MAHADI BATIK";

export const navItems: NavItem[] = [
  { label: "Beranda", href: "#beranda" },
  { label: "Koleksi", href: "#koleksi" },
  { label: "Tentang", href: "#tentang" },
  { label: "Katalog", href: "/koleksi" },
  { label: "Proses", href: "#proses" },
  { label: "Galeri", href: "#galeri" },
  { label: "Kontak", href: "#kontak" }
];

export const heroPanels: HeroPanel[] = [
  {
    eyebrow: "Signature Edit",
    title: "Batik Klasik",
    description:
      "Kurasi motif berkarakter yang menonjolkan keanggunan warisan Jawa, garis halus, dan sentuhan warna bumi yang matang.",
    cta: "Lihat Batik Klasik",
    href: "#koleksi",
    image: "/images/hero/classic-batik.png",
    theme: "maroon"
  },
  {
    eyebrow: "Contemporary Heritage",
    title: "Batik Kontemporer",
    description:
      "Perpaduan komposisi modern dan roh tradisi yang tetap menghadirkan kesan eksklusif untuk koleksi personal maupun acara formal.",
    cta: "Jelajahi Katalog",
    href: "#kategori",
    image: "/images/hero/contemporary-batik.png",
    theme: "olive"
  }
];

export const heroContent = {
  title: "Keindahan Batik Nusantara dalam Kemewahan Modern",
  subtitle:
    "Mahadi Batik merangkai batik sebagai karya heritage premium: mewah dalam detail, hangat dalam warna, dan kuat dalam identitas budaya Indonesia. Setiap komposisi dirancang untuk menghadirkan kesan klasik yang berkelas tanpa kehilangan kejernihan website modern.",
  ctas: [
    { label: "Lihat Koleksi", href: "#koleksi", variant: "primary" as const },
    { label: "Jelajahi Katalog", href: "#kategori", variant: "secondary" as const }
  ]
};

export const collections: CollectionItem[] = [
  {
    eyebrow: "Artisan Signature",
    title: "Batik Tulis Premium",
    description:
      "Pilihan motif yang dikerjakan dengan karakter garis halus dan ritme warna yang anggun untuk pencinta karya istimewa.",
    cta: "Lihat Detail",
    href: "#best-selection",
    image: "/images/collections/tulis-premium.png",
    theme: "cream",
    size: "wide"
  },
  {
    eyebrow: "Refined Series",
    title: "Batik Cap Elegan",
    description:
      "Tampilan rapi, konsisten, dan kaya nuansa untuk kebutuhan formal dengan estetika yang tetap terasa premium.",
    cta: "Lihat Detail",
    href: "#kategori",
    image: "/images/collections/cap-elegan.png",
    theme: "maroon",
    size: "compact"
  },
  {
    eyebrow: "Women Collection",
    title: "Batik Eksklusif Wanita",
    description:
      "Siluet, warna, dan karakter motif yang dirancang untuk menghadirkan pesona anggun dalam tiap kesempatan.",
    cta: "Temukan Koleksi",
    href: "#galeri",
    image: "/images/collections/eksklusif-wanita.png",
    theme: "dark",
    size: "tall"
  },
  {
    eyebrow: "Gentlemen Edit",
    title: "Batik Pria Klasik",
    description:
      "Komposisi formal yang tegas dan matang, cocok untuk penampilan profesional dengan sentuhan heritage.",
    cta: "Lihat Koleksi",
    href: "#kategori",
    image: "/images/collections/pria-klasik.png",
    theme: "olive",
    size: "compact"
  },
  {
    eyebrow: "Ceremonial Wear",
    title: "Batik Acara Formal",
    description:
      "Kurasi motif istimewa untuk undangan resmi, perayaan keluarga, dan momen yang membutuhkan kesan berkelas.",
    cta: "Jelajahi Pilihan",
    href: "#best-selection",
    image: "/images/collections/acara-formal.png",
    theme: "cream",
    size: "compact"
  },
  {
    eyebrow: "Archipelago Motif",
    title: "Batik Motif Nusantara",
    description:
      "Koleksi yang menangkap ragam inspirasi daerah dengan tata visual artistik dan harmoni warna lembut.",
    cta: "Lihat Inspirasi",
    href: "#galeri",
    image: "/images/hero/classic-batik.png",
    theme: "maroon",
    size: "wide"
  }
];

export const storyContent = {
  title: "Cerita di Balik Setiap Lembar Batik",
  paragraphs: [
    "Bagi Mahadi Batik, selembar kain bukan sekadar produk, melainkan medium yang membawa filosofi, keterampilan, dan martabat budaya Indonesia. Setiap motif dipilih agar mampu bercerita dengan cara yang halus namun berkesan.",
    "Kami merangkai koleksi dengan pendekatan kuratorial: menghormati akar tradisi, menjaga kualitas bahan, dan menyusun presentasi yang terasa mewah, artistik, serta relevan untuk gaya hidup modern yang menghargai heritage."
  ],
  buttonLabel: "Pelajari Lebih Lanjut"
};

export const categories: CategoryItem[] = [
  {
    title: "Batik Wanita",
    description: "Pilihan yang lembut, anggun, dan artistik untuk tampilan formal maupun sosial berkelas.",
    href: "#best-selection",
    image: "/images/categories/batik-wanita.png"
  },
  {
    title: "Batik Pria",
    description: "Motif matang dengan nuansa kuat dan rapi untuk tampilan profesional yang elegan.",
    href: "#best-selection",
    image: "/images/categories/batik-pria.png"
  },
  {
    title: "Batik Formal",
    description: "Koleksi dengan ritme warna dan ornamen yang tepat untuk seremoni, gala, dan pertemuan penting.",
    href: "#best-selection",
    image: "/images/categories/batik-formal.png"
  },
  {
    title: "Batik Kasual",
    description: "Lebih ringan namun tetap berkarakter, nyaman untuk dipakai sehari-hari dengan kesan premium.",
    href: "#galeri",
    image: "/images/categories/batik-kasual.png"
  },
  {
    title: "Kain Batik",
    description: "Lembar kain pilihan untuk penjahit, desainer, dan kolektor yang membutuhkan kualitas visual terbaik.",
    href: "#proses",
    image: "/images/categories/kain-batik.png"
  },
  {
    title: "Aksesori Batik",
    description: "Sentuhan detail yang menyempurnakan gaya dengan nuansa tradisional yang lebih subtil.",
    href: "#kontak",
    image: "/images/categories/aksesori-batik.png"
  }
];

export const featuredSelection = [
  {
    label: "Pilihan Terbaik",
    title: "Koleksi Unggulan Mahadi",
    description:
      "Dirancang bagi penikmat karya yang mencari batik dengan rasa eksklusif, warna matang, dan detail yang memikat sejak pandangan pertama."
  },
  {
    label: "Motif Favorit",
    title: "Seri Parang Emas",
    description:
      "Menonjolkan ritme motif klasik dengan aksen keemasan lembut untuk karakter yang berwibawa namun tetap artistik."
  },
  {
    label: "Editor’s Choice",
    title: "Seri Sogan Lembayung",
    description:
      "Permainan maroon, coklat tua, dan krem hangat yang terasa mewah untuk acara formal dan koleksi khusus."
  }
];

export const galleryItems: GalleryItem[] = [
  {
    eyebrow: "Detail Motif",
    title: "Jejak Garis yang Halus",
    description:
      "Panel editorial untuk menonjolkan kedalaman motif, tekstur kain, dan pertemuan warna yang subtil.",
    image: "/images/gallery/detail-motif.png",
    theme: "cream",
    featured: true
  },
  {
    eyebrow: "Proses Membatik",
    title: "Ritme Tangan Perajin",
    description:
      "Merekam ketelitian gerak, pengulangan motif, dan keheningan proses yang membentuk nilai sebuah batik.",
    image: "/images/gallery/proses-membatik.png",
    theme: "maroon"
  },
  {
    eyebrow: "Lookbook",
    title: "Siluet yang Berkelas",
    description:
      "Presentasi busana batik dengan framing editorial yang menjadikan setiap koleksi tampak eksklusif.",
    image: "/images/gallery/lookbook.png",
    theme: "olive"
  },
  {
    eyebrow: "Kain Pilihan",
    title: "Lapis Tekstur dan Warna",
    description:
      "Visual yang menyorot karakter kain serta kombinasi palet earth tone yang kaya namun tetap rapi.",
    image: "/images/gallery/kain-pilihan.png",
    theme: "dark",
    featured: true
  }
];

export const features: FeatureItem[] = [
  {
    title: "Motif Otentik",
    description: "Tiap koleksi membawa ruh motif tradisi dengan penataan yang dikurasi agar terasa eksklusif.",
    icon: Sparkles
  },
  {
    title: "Bahan Berkualitas",
    description: "Pemilihan material dilakukan untuk menjaga jatuh kain, kenyamanan, dan tampilan yang elegan.",
    icon: ShieldCheck
  },
  {
    title: "Dikerjakan Detail",
    description: "Ketelitian pada pola, warna, dan finishing menjadi elemen utama dalam kualitas presentasi produk.",
    icon: Palette
  },
  {
    title: "Sentuhan Budaya",
    description: "Identitas Indonesia tetap terasa kuat tanpa membuat pengalaman visual website menjadi berat.",
    icon: Award
  }
];

export const processSteps: ProcessStep[] = [
  {
    number: "01",
    title: "Perancangan Motif",
    description:
      "Sketsa awal disusun untuk menjaga makna, ritme, dan karakter visual sebelum masuk ke material akhir."
  },
  {
    number: "02",
    title: "Pemilihan Kain",
    description:
      "Kain dipilih berdasarkan kualitas permukaan, jatuh bahan, serta kemampuannya menampilkan warna dengan kaya."
  },
  {
    number: "03",
    title: "Pewarnaan",
    description:
      "Lapisan warna dibangun secara hati-hati untuk mendapatkan kedalaman tone yang mewah dan seimbang."
  },
  {
    number: "04",
    title: "Finishing",
    description:
      "Tahap akhir memastikan setiap detail terasa bersih, siap tampil, dan pantas menjadi bagian dari koleksi premium."
  }
];

export const testimonials: TestimonialItem[] = [
  {
    name: "Nadira Wicaksana",
    role: "Kolektor & Konsultan Brand",
    quote:
      "Mahadi Batik berhasil menghadirkan rasa heritage yang kuat tanpa terlihat tua. Presentasinya rapi, motifnya berkelas, dan terasa sangat personal.",
    rating: 5
  },
  {
    name: "Rama Pradipta",
    role: "Profesional Kreatif",
    quote:
      "Saya menyukai bagaimana koleksi ini terasa formal namun tetap artistik. Ada kesan mewah yang tenang dan tidak berlebihan.",
    rating: 5
  },
  {
    name: "Alya Maheswari",
    role: "Kurator Acara Privat",
    quote:
      "Untuk kebutuhan acara premium, visual seperti ini sangat meyakinkan. Nuansa batiknya terasa eksklusif dan memorable.",
    rating: 5
  }
];

export const footerGroups: FooterLinkGroup[] = [
  {
    title: "Navigasi",
    links: navItems
  },
  {
    title: "Layanan",
    links: [
      { label: "Konsultasi Koleksi", href: "#koleksi" },
      { label: "Kurasi Motif", href: "#best-selection" },
      { label: "Permintaan Katalog", href: "#kontak" }
    ]
  }
];
