import { prisma } from "@/lib/prisma";
import type { BrandSettings } from "@/lib/admin-types";

export const productInclude = {
  category: true,
  images: true
} as const;

export const productListInclude = {
  category: true,
  images: {
    where: {
      NOT: {
        url: {
          startsWith: "data:"
        }
      }
    },
    take: 1
  }
} as const;

export async function getProducts() {
  return prisma.product.findMany({
    include: productListInclude,
    orderBy: [{ isFeatured: "desc" }, { name: "asc" }]
  });
}

export async function getActiveProducts() {
  return prisma.product.findMany({
    where: { isActive: true },
    include: productInclude,
    orderBy: [{ isFeatured: "desc" }, { name: "asc" }]
  });
}

export async function getHomepageProducts(limit = 8) {
  return prisma.product.findMany({
    where: { isActive: true },
    include: productListInclude,
    orderBy: [{ isFeatured: "desc" }, { name: "asc" }],
    take: limit
  });
}

export async function getProductById(id: string) {
  return prisma.product.findUnique({
    where: { id },
    include: productInclude
  });
}

export async function deleteProduct(id: string) {
  return prisma.product.delete({ where: { id } });
}

export async function getCategories() {
  return prisma.category.findMany({
    include: { _count: { select: { products: true } } },
    orderBy: { name: "asc" }
  });
}

export async function getActiveCategories() {
  return prisma.category.findMany({
    where: { isActive: true },
    orderBy: { name: "asc" }
  });
}

export async function deleteCategory(id: string) {
  return prisma.category.delete({ where: { id } });
}

export async function getMediaAssets() {
  return prisma.productImage.findMany({
    include: { product: { select: { name: true } } },
    orderBy: { id: "desc" }
  });
}

export async function getOrderInquiries() {
  return prisma.orderInquiry.findMany({
    orderBy: { createdAt: "desc" }
  });
}

export async function getSettings() {
  const settings = await prisma.setting.findUnique({ where: { id: "default" } });

  return (
    settings ?? {
      id: "default",
      brandName: "MAHADI BATIK",
      logoUrl: "",
      waNumber: "087815813560",
      address: "Jl. Wijaya Kusuma No. 28, Yogyakarta",
      instagramLink: "https://instagram.com"
    }
  );
}

export async function upsertSettings(settings: BrandSettings) {
  return prisma.setting.upsert({
    where: { id: "default" },
    create: {
      id: "default",
      brandName: settings.brandName,
      logoUrl: settings.logoUrl,
      waNumber: settings.waNumber,
      address: settings.address,
      instagramLink: settings.instagramLink
    },
    update: {
      brandName: settings.brandName,
      logoUrl: settings.logoUrl,
      waNumber: settings.waNumber,
      address: settings.address,
      instagramLink: settings.instagramLink
    }
  });
}

export function slugify(value: string) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function formatCurrency(value: number) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0
  }).format(value);
}
