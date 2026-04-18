import type { BatikProduct } from "@/lib/admin-types";

const defaultTemplateImage = "/images/collections/tulis-premium.png";

function fallbackImageForProduct(product: Pick<BatikProduct, "name" | "motif" | "category">) {
  const text = `${product.name} ${product.motif} ${product.category?.name || ""}`.toLowerCase();

  if (text.includes("wanita") || text.includes("floral")) return "/images/collections/eksklusif-wanita.png";
  if (text.includes("pria") || text.includes("parang")) return "/images/collections/pria-klasik.png";
  if (text.includes("cap")) return "/images/collections/cap-elegan.png";
  if (text.includes("formal")) return "/images/collections/acara-formal.png";

  return defaultTemplateImage;
}

export function getDisplayProductImage(
  product: Pick<BatikProduct, "name" | "motif" | "category" | "images">
) {
  const urls = product.images.map((image) => image.url).filter(Boolean);
  const remoteImage = urls.find((url) => /^https?:\/\//.test(url));

  if (remoteImage) return remoteImage;

  const localImage = urls.find((url) => !url.startsWith("data:") && url !== defaultTemplateImage);

  return localImage || fallbackImageForProduct(product);
}
