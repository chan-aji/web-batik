"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { ArrowUpRight, Boxes, FolderKanban, Sparkles, ToggleRight } from "lucide-react";

import type { BatikCategory, BatikProduct } from "@/lib/admin-types";
import { formatCurrency, getClientCategories, getClientProducts } from "@/lib/client-store";

export function DashboardClient() {
  const [products, setProducts] = useState<BatikProduct[]>([]);
  const [categories, setCategories] = useState<BatikCategory[]>([]);

  useEffect(() => {
    const load = async () => {
      setProducts(await getClientProducts());
      setCategories(await getClientCategories());
    };

    load();
  }, []);

  const activeProducts = products.filter((product) => product.isActive);
  const featuredProducts = products.filter((product) => product.isFeatured);
  const latestProducts = useMemo(
    () => [...products].sort((a, b) => a.name.localeCompare(b.name)).slice(0, 4),
    [products]
  );

  const stats = [
    { label: "Total Produk", value: products.length, icon: Boxes },
    { label: "Total Kategori", value: categories.length, icon: FolderKanban },
    { label: "Produk Aktif", value: activeProducts.length, icon: ToggleRight },
    { label: "Produk Unggulan", value: featuredProducts.length, icon: Sparkles }
  ];

  return (
    <div className="space-y-6">
      <div className="admin-page-heading">
        <div>
          <p>Ringkasan Sistem</p>
          <h2>Dashboard Admin</h2>
        </div>
        <Link href="/admin/produk/tambah" className="admin-primary-button">
          Tambah Produk
          <ArrowUpRight className="h-4 w-4" />
        </Link>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <article key={stat.label} className="admin-card p-5">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm text-[color:var(--admin-muted)]">{stat.label}</p>
                  <p className="mt-2 font-heading text-4xl text-[color:var(--admin-ink)]">{stat.value}</p>
                </div>
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-[color:rgba(103,30,47,0.08)] text-[color:var(--admin-maroon)]">
                  <Icon className="h-5 w-5" />
                </span>
              </div>
            </article>
          );
        })}
      </div>

      <section className="admin-card p-5 sm:p-6">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.28em] text-[color:var(--admin-muted)]">Produk terbaru</p>
            <h3 className="mt-1 font-heading text-3xl text-[color:var(--admin-ink)]">
              Preview Koleksi yang Baru Diperbarui
            </h3>
          </div>
          <Link href="/admin/produk" className="admin-secondary-button">
            Kelola Produk
          </Link>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {latestProducts.map((product) => (
            <article key={product.id} className="rounded-3xl border border-[color:var(--admin-line)] bg-white p-3">
              <div className="relative aspect-square overflow-hidden rounded-2xl bg-[color:var(--admin-soft)]">
                {product.images[0]?.url ? (
                  <Image src={product.images[0].url} alt={product.name} fill className="object-cover" sizes="25vw" />
                ) : null}
              </div>
              <div className="p-2">
                <p className="text-xs uppercase tracking-[0.22em] text-[color:var(--admin-muted)]">
                  {product.isActive ? "aktif" : "nonaktif"}
                </p>
                <h4 className="mt-2 line-clamp-2 font-heading text-2xl text-[color:var(--admin-ink)]">
                  {product.name}
                </h4>
                <p className="mt-1 text-sm font-semibold text-[color:var(--admin-maroon)]">
                  {formatCurrency(product.price)}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
