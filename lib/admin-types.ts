export type ProductStatus = "aktif" | "nonaktif";

export type ProductBadge = "premium" | "baru" | "unggulan" | "";

export type BatikProduct = {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  stock: string;
  motif: string;
  color: string;
  isFeatured: boolean;
  isActive: boolean;
  categoryId: string;
  category?: BatikCategory;
  images: ProductImage[];
};

export type BatikCategory = {
  id: string;
  name: string;
  slug: string;
  description: string;
  isActive: boolean;
  _count?: {
    products: number;
  };
};

export type ProductImage = {
  id: string;
  url: string;
  productId: string;
  size: number;
  uploadedAt: string;
  product?: {
    name: string;
  };
};

export type MediaAsset = {
  id: string;
  name: string;
  src: string;
  size: number;
  type: string;
  uploadedAt: string;
};

export type BrandSettings = {
  brandName: string;
  logoUrl: string;
  waNumber: string;
  address: string;
  instagramLink: string;
};

export type OrderLog = {
  id: string;
  customerName: string;
  whatsapp: string;
  orderType: string;
  category: string;
  quantity: string;
  notes: string;
  createdAt: string;
};
