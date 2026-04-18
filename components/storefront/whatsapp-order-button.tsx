"use client";

import type { BatikProduct } from "@/lib/admin-types";
import { formatCurrency } from "@/lib/client-store";

const whatsappNumber = "6287815813560";

function WhatsAppIcon() {
  return (
    <svg
      aria-hidden="true"
      className="h-4 w-4"
      fill="currentColor"
      viewBox="0 0 24 24"
    >
      <path d="M20.52 3.48A11.86 11.86 0 0 0 12.08 0C5.49 0 .13 5.36.13 11.94c0 2.1.55 4.16 1.6 5.97L0 24l6.25-1.64a11.94 11.94 0 0 0 5.83 1.49h.01c6.58 0 11.94-5.36 11.94-11.94 0-3.19-1.24-6.18-3.51-8.43ZM12.09 21.83h-.01a9.91 9.91 0 0 1-5.05-1.38l-.36-.21-3.71.97.99-3.62-.23-.37a9.89 9.89 0 1 1 8.37 4.61Zm5.43-7.4c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.25-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.2 5.09 4.49.71.31 1.27.49 1.7.63.71.23 1.36.2 1.88.12.57-.09 1.76-.72 2.01-1.42.25-.7.25-1.29.17-1.42-.07-.13-.27-.2-.57-.35Z" />
    </svg>
  );
}

export function WhatsAppOrderButton({
  product,
  label = "Pesan Sekarang",
  compact = false
}: {
  product: BatikProduct;
  label?: string;
  compact?: boolean;
}) {
  const handleClick = () => {
    const message = `Halo, saya tertarik dengan produk berikut:

Nama Produk: ${product.name}
Kategori: ${product.category?.name || "Koleksi Batik"}
Harga: ${formatCurrency(product.price)}

Apakah masih tersedia?`;

    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      className={`inline-flex items-center justify-center gap-2 rounded-full border border-[color:rgba(241,223,196,0.42)] bg-[linear-gradient(135deg,#7a2638,#c29755)] font-medium text-white shadow-[0_12px_28px_rgba(103,30,47,0.18)] transition-all duration-300 hover:scale-[1.03] hover:shadow-[0_16px_36px_rgba(103,30,47,0.26)] active:scale-[0.97] ${
        compact ? "px-4 py-2 text-sm" : "px-5 py-2.5 text-sm"
      }`}
    >
      <WhatsAppIcon />
      {label}
    </button>
  );
}
