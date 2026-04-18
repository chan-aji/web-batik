import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Eye, Sparkles } from "lucide-react";

import { OrnamentalSection } from "@/components/ornamental-section";
import { WhatsAppOrderButton } from "@/components/storefront/whatsapp-order-button";
import type { BatikProduct } from "@/lib/admin-types";
import { formatCurrency } from "@/lib/data-store";
import { getDisplayProductImage } from "@/lib/product-image";
import { getCachedActiveProducts } from "@/lib/public-cache";

function ProductCard({ product }: { product: BatikProduct }) {
  const productImage = getDisplayProductImage(product);

  return (
    <article className="heritage-panel group flex h-full flex-col overflow-hidden border border-[color:var(--line)] bg-[color:rgba(255,248,239,0.88)] p-3 transition duration-500 hover:-translate-y-1 hover:border-[color:var(--line-strong)] hover:shadow-[0_22px_54px_rgba(58,34,24,0.14)]">
      <div className="relative aspect-[4/5] overflow-hidden rounded-[1.35rem] bg-[color:var(--beige)]">
        <Image
          src={productImage}
          alt={product.name}
          fill
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 25vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/26 via-transparent to-transparent" />
        {product.isFeatured ? (
          <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-[color:rgba(241,223,196,0.48)] bg-[color:rgba(103,30,47,0.92)] px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.22em] text-[color:var(--sand)] shadow-[0_12px_26px_rgba(38,20,14,0.2)]">
            <Sparkles className="h-3 w-3 text-[color:var(--gold)]" />
            Unggulan
          </span>
        ) : null}
      </div>

      <div className="flex flex-1 flex-col justify-between px-2 pb-3 pt-5">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-[color:var(--muted)]">
            {product.category?.name || "Koleksi Batik"}
          </p>
          <h3 className="mt-3 line-clamp-2 font-heading text-3xl leading-tight text-[color:var(--espresso)]">
            {product.name}
          </h3>
          <p className="mt-3 line-clamp-3 min-h-[4.85rem] text-sm leading-7 text-[color:var(--body)]">
            {product.description}
          </p>
        </div>

        <div className="mt-5">
          <div>
            <p className="text-xs uppercase tracking-[0.24em] text-[color:var(--muted)]">
              {product.motif} - {product.stock}
            </p>
            <p className="mt-2 text-xl font-semibold text-[color:var(--maroon)]">
              {formatCurrency(product.price)}
            </p>
          </div>

          <div className="mt-4 grid grid-cols-[1fr_auto] gap-3">
            <WhatsAppOrderButton product={product} label="Pesan" compact />
            <Link
              href="/koleksi"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[color:var(--line)] bg-[color:rgba(255,252,246,0.86)] text-[color:var(--maroon)] transition duration-300 hover:-translate-y-0.5 hover:border-[color:var(--gold)] hover:bg-[color:rgba(194,151,85,0.12)]"
              aria-label={`Lihat detail ${product.name}`}
            >
              <Eye className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}

export async function ProductCatalogSection() {
  const activeProducts = await getCachedActiveProducts();

  return (
    <div id="kategori">
      <OrnamentalSection
        id="koleksi"
        theme="light"
        eyebrow="Katalog Mahadi"
        title="Koleksi Batik Kami"
        description="Jelajahi koleksi batik pilihan yang dikurasi dengan detail, karakter, dan sentuhan heritage yang elegan."
        action={
          <Link href="/koleksi" className="btn-secondary">
            Lihat Semua Koleksi
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        }
      >
        {activeProducts.length === 0 ? (
          <div className="heritage-panel border border-[color:var(--line)] bg-[color:rgba(255,248,239,0.72)] p-8 text-center">
            <p className="font-heading text-4xl text-[color:var(--espresso)]">Koleksi sedang disiapkan.</p>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-[color:var(--body)]">
              Produk batik pilihan Mahadi akan segera hadir untuk Anda.
            </p>
          </div>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
            {activeProducts.slice(0, 8).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </OrnamentalSection>
    </div>
  );
}
