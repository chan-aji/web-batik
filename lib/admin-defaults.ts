const now = "2026-04-17T00:00:00.000Z";

export const defaultCategories = [
  {
    id: "cat-wanita",
    name: "Batik Wanita",
    slug: "batik-wanita",
    description: "Koleksi anggun untuk tampilan formal maupun sosial berkelas.",
    image: "/images/categories/batik-wanita.png",
    status: "aktif",
    createdAt: now,
    updatedAt: now
  },
  {
    id: "cat-pria",
    name: "Batik Pria",
    slug: "batik-pria",
    description: "Motif matang dengan nuansa kuat untuk penampilan profesional.",
    image: "/images/categories/batik-pria.png",
    status: "aktif",
    createdAt: now,
    updatedAt: now
  },
  {
    id: "cat-formal",
    name: "Batik Formal",
    slug: "batik-formal",
    description: "Koleksi premium untuk seremoni, gala, dan acara penting.",
    image: "/images/categories/batik-formal.png",
    status: "aktif",
    createdAt: now,
    updatedAt: now
  },
  {
    id: "cat-kain",
    name: "Kain Batik",
    slug: "kain-batik",
    description: "Lembar kain pilihan untuk kolektor, penjahit, dan desainer.",
    image: "/images/categories/kain-batik.png",
    status: "aktif",
    createdAt: now,
    updatedAt: now
  }
];

export const defaultProducts = [
  {
    id: "prd-tulis-premium",
    name: "Batik Tulis Sogan Maharani",
    slug: "batik-tulis-sogan-maharani",
    shortDescription: "Batik tulis premium dengan warna sogan matang dan detail motif yang halus.",
    longDescription:
      "Koleksi batik tulis bernuansa klasik dengan perpaduan coklat tua, maroon lembut, dan aksen krem yang elegan untuk acara formal.",
    categoryId: "cat-formal",
    price: 1450000,
    badge: "premium",
    status: "aktif",
    mainImage: "/images/collections/tulis-premium.png",
    gallery: ["/images/gallery/detail-motif.png"],
    motif: "Parang Sogan",
    dominantColor: "Coklat Sogan",
    stock: "Tersedia terbatas",
    sortOrder: 1,
    featured: true,
    createdAt: now,
    updatedAt: now
  },
  {
    id: "prd-cap-elegan",
    name: "Batik Cap Laras Maroon",
    slug: "batik-cap-laras-maroon",
    shortDescription: "Batik cap elegan dengan komposisi maroon dan garis motif yang rapi.",
    longDescription:
      "Pilihan batik cap yang cocok untuk kebutuhan kerja, acara keluarga, dan tampilan semi-formal dengan nuansa heritage.",
    categoryId: "cat-pria",
    price: 580000,
    badge: "unggulan",
    status: "aktif",
    mainImage: "/images/collections/cap-elegan.png",
    gallery: ["/images/gallery/kain-pilihan.png"],
    motif: "Kawung Laras",
    dominantColor: "Maroon",
    stock: "Tersedia",
    sortOrder: 2,
    featured: true,
    createdAt: now,
    updatedAt: now
  },
  {
    id: "prd-wanita",
    name: "Batik Anggun Sekar Arum",
    slug: "batik-anggun-sekar-arum",
    shortDescription: "Koleksi wanita dengan karakter motif lembut dan tampilan editorial.",
    longDescription:
      "Dirancang untuk menghadirkan siluet feminin, warna hangat, dan kesan mewah yang tenang.",
    categoryId: "cat-wanita",
    price: 780000,
    badge: "baru",
    status: "aktif",
    mainImage: "/images/collections/eksklusif-wanita.png",
    gallery: ["/images/gallery/lookbook.png"],
    motif: "Sekar Arum",
    dominantColor: "Ivory Maroon",
    stock: "Pre-order 7 hari",
    sortOrder: 3,
    featured: false,
    createdAt: now,
    updatedAt: now
  }
];

export const defaultSettings = {
  brandName: "MAHADI BATIK",
  whatsapp: "087815813560",
  email: "halo@mahadibatik.id",
  address: "Jl. Wijaya Kusuma No. 28, Yogyakarta",
  operationalHours: "Senin - Sabtu, 09.00 - 20.00 WIB",
  logo: ""
};

export const defaultOrders = [];
