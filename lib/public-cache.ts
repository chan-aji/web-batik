import { unstable_cache } from "next/cache";

import type { BatikProduct } from "@/lib/admin-types";
import { getHomepageProducts } from "@/lib/data-store";

export const publicProductsCacheTag = "public-products";

const homepageProductLimit = 8;
const maxCacheableImageLength = 300_000;

type PublicImageInput = {
  id: string;
  url: string;
  productId: string;
};

function toCacheSafeImageUrl(url?: string) {
  if (!url) return "";

  if (url.startsWith("data:") && url.length > maxCacheableImageLength) {
    return "";
  }

  return url;
}

function pickProductImage(images: PublicImageInput[]) {
  const remoteImage = images.find((image) => /^https?:\/\//.test(image.url));
  const cacheSafeImage = images.find((image) => toCacheSafeImageUrl(image.url));

  return remoteImage || cacheSafeImage;
}

export const getCachedActiveProducts = unstable_cache(
  async (): Promise<BatikProduct[]> => {
    const products = await getHomepageProducts(homepageProductLimit).catch((error) => {
      console.error("Produk publik gagal dimuat dari TiDB.", error);
      return [];
    });

    return products.map((product) => {
      const image = pickProductImage(product.images);
      const imageUrl = toCacheSafeImageUrl(image?.url);

      return {
        id: product.id,
        name: product.name,
        slug: product.slug,
        description: product.description,
        price: product.price,
        stock: product.stock,
        motif: product.motif,
        color: product.color,
        isFeatured: product.isFeatured,
        isActive: product.isActive,
        categoryId: product.categoryId,
        category: product.category
          ? {
              id: product.category.id,
              name: product.category.name,
              slug: product.category.slug,
              description: product.category.description,
              isActive: product.category.isActive
            }
          : undefined,
        images: [
          ...(imageUrl
            ? [
                {
                  id: image?.id || `${product.id}-image`,
                  url: imageUrl,
                  productId: image?.productId || product.id,
                  size: 0,
                  uploadedAt: ""
                }
              ]
            : [])
        ]
      };
    });
  },
  ["mahadi-public-active-products-v4"],
  {
    revalidate: 60,
    tags: [publicProductsCacheTag]
  }
);
