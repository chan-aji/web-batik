"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { Search } from "lucide-react";

import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { WhatsAppOrderButton } from "@/components/storefront/whatsapp-order-button";
import type { BatikCategory, BatikProduct } from "@/lib/admin-types";
import { formatCurrency, getClientCategories, getClientProducts } from "@/lib/client-store";
import { brandName, navItems } from "@/lib/landing-data";

export function CatalogClient() {
  const [products, setProducts] = useState<BatikProduct[]>([]);
  const [categories, setCategories] = useState<BatikCategory[]>([]);
  const [query, setQuery] = useState("");
  const [categoryId, setCategoryId] = useState("semua");

  useEffect(() => {
    const load = () => {
      getClientProducts().then(setProducts);
      getClientCategories().then(setCategories);
    };
    load();
  }, []);

  const activeCategories = categories.filter((category) => category.isActive);
  const categoryName = (id: string) => categories.find((category) => category.id === id)?.name || "Tanpa kategori";

  const filteredProducts = useMemo(
    () =>
      products
        .filter((product) => product.isActive)
        .filter((product) => categoryId === "semua" || product.categoryId === categoryId)
        .filter((product) =>
          `${product.name} ${product.description} ${product.motif}`.toLowerCase().includes(query.toLowerCase())
        )
        .sort((a, b) => a.name.localeCompare(b.name)),
    [categoryId, products, query]
  );

  return (
    <main className="relative overflow-x-hidden">
      <Header brand={brandName} navItems={navItems} />
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <section className="section-shell relative overflow-hidden border border-[color:var(--line)] bg-[color:rgba(255,248,239,0.86)] p-6 sm:p-8">
          <div className="pattern-overlay opacity-50" />
          <div className="relative z-10">
            <p className="section-eyebrow">Katalog Publik</p>
            <h1 className="mt-4 font-heading text-5xl leading-none tracking-[0.05em] text-[color:var(--espresso)] sm:text-6xl">
              Koleksi Batik Mahadi
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-8 text-[color:var(--body)]">
              Jelajahi pilihan batik Mahadi yang disusun untuk menghadirkan karakter, keanggunan, dan nuansa heritage dalam setiap detail.
            </p>

            <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center">
              <label className="relative flex-1">
                <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[color:var(--muted)]" />
                <input
                  className="w-full rounded-full border border-[color:var(--line)] bg-[color:rgba(255,252,246,0.86)] py-3 pl-11 pr-4 outline-none focus:border-[color:var(--line-strong)]"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Cari nama produk, motif, atau deskripsi..."
                />
              </label>
              <select
                className="rounded-full border border-[color:var(--line)] bg-[color:rgba(255,252,246,0.86)] px-4 py-3 outline-none focus:border-[color:var(--line-strong)]"
                value={categoryId}
                onChange={(event) => setCategoryId(event.target.value)}
              >
                <option value="semua">Semua kategori</option>
                {activeCategories.map((category) => (
                  <option key={category.id} value={category.id}>
                    {category.name}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </section>

        <section className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {filteredProducts.map((product) => (
            <article key={product.id} className="heritage-panel overflow-hidden border border-[color:var(--line)] bg-[color:rgba(255,248,239,0.84)]">
              <div className="relative aspect-[4/3] bg-[color:var(--beige)]">
                <Image src={product.images[0]?.url || "/images/collections/tulis-premium.png"} alt={product.name} fill className="object-cover" sizes="33vw" />
                {product.isFeatured ? (
                  <span className="absolute left-4 top-4 rounded-full bg-[color:rgba(103,30,47,0.92)] px-3 py-1 text-xs uppercase tracking-[0.24em] text-[color:var(--sand)]">
                    unggulan
                  </span>
                ) : null}
              </div>
              <div className="p-5">
                <p className="text-xs uppercase tracking-[0.28em] text-[color:var(--muted)]">
                  {categoryName(product.categoryId)}
                </p>
                <h2 className="mt-2 font-heading text-3xl leading-tight text-[color:var(--espresso)]">
                  {product.name}
                </h2>
                <p className="mt-3 text-sm leading-7 text-[color:var(--body)]">{product.description}</p>
                <div className="mt-5 flex items-center justify-between gap-4">
                  <p className="font-semibold text-[color:var(--maroon)]">{formatCurrency(product.price)}</p>
                  <WhatsAppOrderButton product={product} label="Pesan" compact />
                </div>
              </div>
            </article>
          ))}
        </section>

        {filteredProducts.length === 0 ? (
          <div className="heritage-panel mt-8 border border-[color:var(--line)] bg-[color:rgba(255,248,239,0.84)] p-8 text-center text-[color:var(--body)]">
            Koleksi sedang disiapkan.
          </div>
        ) : null}

        <Footer brand={brandName} />
      </div>
    </main>
  );
}
