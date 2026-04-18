"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { ArrowUpRight, Gem, ScrollText } from "lucide-react";

import { CategoryCard } from "@/components/category-card";
import { OrnamentalSection } from "@/components/ornamental-section";
import type { BatikCategory, BatikProduct } from "@/lib/admin-types";
import { formatCurrency, getClientCategories, getClientProducts } from "@/lib/client-store";

function PublicProductCard({ product }: { product: BatikProduct }) {
  return (
    <article className="collection-card collection-card-dark group min-h-[360px]">
      <Image
        src={product.images[0]?.url || "/images/collections/tulis-premium.png"}
        alt={product.name}
        fill
        className="object-cover opacity-64 mix-blend-overlay transition-transform duration-1000 ease-out group-hover:scale-105"
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/72 via-black/24 to-transparent" />
      <div className="absolute inset-0 pattern-overlay opacity-35" />
      <div className="relative z-10 flex h-full flex-col justify-between gap-8">
        <div>
          <div className="flex flex-wrap gap-2">
            {product.isFeatured ? (
              <span className="rounded-full border border-[color:rgba(220,186,124,0.32)] bg-[color:rgba(255,248,239,0.08)] px-3 py-1 text-[10px] uppercase tracking-[0.26em] text-[color:var(--gold)]">
                unggulan
              </span>
            ) : null}
          </div>
          <h3 className="mt-5 max-w-[12ch] font-heading text-4xl leading-tight text-[color:var(--sand)]">
            {product.name}
          </h3>
          <p className="mt-4 max-w-sm text-sm leading-7 text-[color:rgba(245,232,214,0.84)]">
            {product.description}
          </p>
        </div>
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.28em] text-[color:rgba(245,232,214,0.66)]">
              {product.motif} · {product.stock}
            </p>
            <p className="mt-2 text-lg font-semibold text-[color:var(--gold)]">
              {formatCurrency(product.price)}
            </p>
          </div>
          <Link href="/koleksi" className="btn-ghost">
            Detail
          </Link>
        </div>
      </div>
    </article>
  );
}

export function DynamicStorefrontSections() {
  const [products, setProducts] = useState<BatikProduct[]>([]);
  const [categories, setCategories] = useState<BatikCategory[]>([]);

  useEffect(() => {
    const load = () => {
      getClientProducts().then(setProducts);
      getClientCategories().then(setCategories);
    };

    load();
  }, []);

  const activeProducts = useMemo(
    () =>
      products
        .filter((product) => product.isActive)
        .sort((a, b) => a.name.localeCompare(b.name)),
    [products]
  );

  const activeCategories = useMemo(
    () => categories.filter((category) => category.isActive),
    [categories]
  );

  const featuredProducts = activeProducts.filter((product) => product.isFeatured).slice(0, 3);

  return (
    <>
      <OrnamentalSection
        id="koleksi"
        theme="light"
        eyebrow="Koleksi Unggulan"
        title="Kurasi Batik dari Data Admin"
        description="Produk aktif yang dikelola dari admin otomatis tampil di area koleksi utama website."
        action={
          <Link href="/koleksi" className="btn-secondary">
            Buka Katalog
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        }
      >
        {activeProducts.length === 0 ? (
          <div className="heritage-panel border border-[color:var(--line)] bg-[color:rgba(255,248,239,0.7)] p-6 text-center text-[color:var(--body)]">
            Belum ada produk aktif. Tambahkan produk dari admin untuk menampilkannya di sini.
          </div>
        ) : (
          <div className="grid auto-rows-[minmax(320px,auto)] gap-5 lg:grid-cols-3">
            {activeProducts.slice(0, 6).map((product, index) => (
              <div
                key={product.id}
                className={`${index === 0 ? "lg:col-span-2" : ""} ${index === 2 ? "lg:row-span-2" : ""}`}
              >
                <PublicProductCard product={product} />
              </div>
            ))}
          </div>
        )}
      </OrnamentalSection>

      <OrnamentalSection
        id="kategori"
        theme="maroon"
        eyebrow="Kategori Produk"
        title="Kategori yang Dikelola dari Admin"
        description="Kategori aktif dari admin dipakai sebagai struktur katalog publik dan siap dihubungkan ke filter produk."
        className="mt-4"
      >
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {activeCategories.map((category, index) => (
            <CategoryCard
              key={category.id}
              image="/images/categories/kain-batik.png"
              title={category.name}
              description={category.description}
              href="/koleksi"
              index={index}
            />
          ))}
        </div>
      </OrnamentalSection>

      <OrnamentalSection
        id="best-selection"
        theme="olive"
        eyebrow="Best Selection"
        title="Produk Unggulan Pilihan Admin"
        description="Aktifkan toggle featured di admin untuk mengatur produk mana yang tampil sebagai pilihan terbaik."
        className="mt-4"
      >
        <div className="grid gap-5 lg:grid-cols-[1.15fr_0.85fr_0.85fr]">
          {featuredProducts.length === 0 ? (
            <div className="heritage-panel border border-[color:rgba(220,186,124,0.26)] bg-[color:rgba(255,248,239,0.08)] p-6 text-[color:var(--sand)] lg:col-span-3">
              Belum ada produk unggulan. Tandai produk sebagai featured dari halaman admin produk.
            </div>
          ) : (
            featuredProducts.map((product, index) => (
              <article
                key={product.id}
                className="heritage-panel relative overflow-hidden border border-[color:rgba(220,186,124,0.26)] bg-[color:rgba(255,248,239,0.08)] p-6"
              >
                <div className="pattern-overlay opacity-40" />
                <div className="relative z-10 flex h-full flex-col justify-between gap-10">
                  <div>
                    <p className="text-xs uppercase tracking-[0.4em] text-[color:rgba(245,232,214,0.74)]">
                      {index === 0 ? "Pilihan Terbaik" : "Koleksi Unggulan"}
                    </p>
                    <h3 className="mt-4 font-heading text-4xl text-[color:var(--sand)]">{product.name}</h3>
                    <p className="mt-4 max-w-md text-sm leading-7 text-[color:rgba(245,232,214,0.82)]">
                      {product.description}
                    </p>
                  </div>
                  <span className="inline-flex w-fit items-center gap-2 rounded-full border border-[color:rgba(220,186,124,0.3)] px-4 py-2 text-xs uppercase tracking-[0.28em] text-[color:var(--gold)]">
                    {index === 0 ? <Gem className="h-4 w-4" /> : <ScrollText className="h-4 w-4" />}
                    {formatCurrency(product.price)}
                  </span>
                </div>
              </article>
            ))
          )}
        </div>
      </OrnamentalSection>
    </>
  );
}
