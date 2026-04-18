"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { Edit3, Plus, Search, Trash2 } from "lucide-react";

import type { BatikCategory, BatikProduct } from "@/lib/admin-types";
import {
  deleteClientProduct,
  formatCurrency,
  getClientCategories,
  getClientProducts,
  updateClientProduct
} from "@/lib/client-store";
import { getDisplayProductImage } from "@/lib/product-image";

type ProductFilter = "semua" | "aktif" | "nonaktif" | "unggulan";

export function ProductsClient() {
  const [products, setProducts] = useState<BatikProduct[]>([]);
  const [categories, setCategories] = useState<BatikCategory[]>([]);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<ProductFilter>("semua");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = async () => {
    setLoading(true);
    setError("");

    try {
      const [storedProducts, storedCategories] = await Promise.all([
        getClientProducts(),
        getClientCategories()
      ]);

      setProducts(storedProducts);
      setCategories(storedCategories);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Produk gagal dimuat dari database.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const categoryMap = useMemo(
    () => new Map(categories.map((category) => [category.id, category.name])),
    [categories]
  );

  const categoryName = (id: string) => categoryMap.get(id) || "Tanpa kategori";

  const filteredProducts = useMemo(() => {
    return products
      .filter((product) => {
        if (filter === "aktif") return product.isActive;
        if (filter === "nonaktif") return !product.isActive;
        if (filter === "unggulan") return product.isFeatured;
        return true;
      })
      .filter((product) => {
        const text = `${product.name} ${product.description} ${categoryMap.get(product.categoryId) || ""}`.toLowerCase();
        return text.includes(query.toLowerCase());
      })
      .sort((a, b) => a.name.localeCompare(b.name));
  }, [filter, products, query, categoryMap]);

  const updateProduct = async (updated: BatikProduct) => {
    await updateClientProduct(updated.id, {
      name: updated.name,
      slug: updated.slug,
      description: updated.description,
      price: updated.price,
      stock: updated.stock,
      motif: updated.motif,
      color: updated.color,
      isFeatured: updated.isFeatured,
      isActive: updated.isActive,
      categoryId: updated.categoryId,
      images: updated.images.map((image) => image.url)
    });
    await load();
  };

  const removeProduct = async (id: string) => {
    const product = products.find((item) => item.id === id);
    if (!product) return;

    const confirmed = window.confirm(`Hapus produk "${product.name}"? Aksi ini tidak bisa dibatalkan.`);
    if (!confirmed) return;

    await deleteClientProduct(id);
    await load();
  };

  return (
    <div className="space-y-6">
      <div className="admin-page-heading">
        <div>
          <p>Produk Batik</p>
          <h2>Kelola Koleksi Website</h2>
        </div>
        <Link href="/admin/produk/tambah" className="admin-primary-button">
          <Plus className="h-4 w-4" />
          Tambah Produk
        </Link>
      </div>

      <div className="admin-card flex flex-col gap-4 p-4 lg:flex-row lg:items-center lg:justify-between">
        <label className="relative flex-1">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[color:var(--admin-muted)]" />
          <input
            className="admin-search-input"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Cari produk, kategori, atau deskripsi..."
          />
        </label>
        <div className="flex flex-wrap gap-2">
          {(["semua", "aktif", "nonaktif", "unggulan"] as ProductFilter[]).map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setFilter(item)}
              className={`admin-filter-button ${filter === item ? "admin-filter-button-active" : ""}`}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="admin-empty-state">
          Memuat koleksi produk dari TiDB...
        </div>
      ) : error ? (
        <div className="admin-empty-state">
          <p>{error}</p>
          <button type="button" className="admin-primary-button mx-auto mt-4" onClick={load}>
            Muat Ulang Produk
          </button>
        </div>
      ) : filteredProducts.length === 0 ? (
        <div className="admin-empty-state">
          Belum ada produk sesuai filter. Tambahkan produk baru atau ubah pencarian Anda.
        </div>
      ) : (
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {filteredProducts.map((product) => (
            <article key={product.id} className="admin-card overflow-hidden">
              <div className="relative aspect-[4/3] bg-[color:var(--admin-soft)]">
                <Image
                  src={getDisplayProductImage(product)}
                  alt={product.name}
                  fill
                  className="object-cover"
                  sizes="33vw"
                />
                <div className="absolute left-4 top-4 flex flex-wrap gap-2">
                  <span className={`admin-status-pill ${product.isActive ? "admin-status-active" : ""}`}>
                    {product.isActive ? "aktif" : "nonaktif"}
                  </span>
                  {product.isFeatured ? <span className="admin-status-pill admin-status-featured">unggulan</span> : null}
                </div>
              </div>

              <div className="p-5">
                <p className="text-xs uppercase tracking-[0.24em] text-[color:var(--admin-muted)]">
                  {categoryName(product.categoryId)}
                </p>
                <h3 className="mt-2 font-heading text-3xl leading-tight text-[color:var(--admin-ink)]">
                  {product.name}
                </h3>
                <p className="mt-2 line-clamp-2 text-sm leading-6 text-[color:var(--admin-muted)]">
                  {product.description}
                </p>
                <p className="mt-3 text-base font-semibold text-[color:var(--admin-maroon)]">
                  {formatCurrency(product.price)}
                </p>

                <div className="mt-5 grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    className="admin-secondary-button justify-center"
                    onClick={() =>
                      updateProduct({
                        ...product,
                        isActive: !product.isActive
                      })
                    }
                  >
                    {product.isActive ? "Nonaktifkan" : "Aktifkan"}
                  </button>
                  <button
                    type="button"
                    className="admin-secondary-button justify-center"
                    onClick={() =>
                      updateProduct({
                        ...product,
                        isFeatured: !product.isFeatured
                      })
                    }
                  >
                    {product.isFeatured ? "Unfeatured" : "Featured"}
                  </button>
                </div>

                <div className="mt-3 grid grid-cols-2 gap-2">
                  <Link href={`/admin/produk/edit/${product.id}`} className="admin-primary-button justify-center">
                    <Edit3 className="h-4 w-4" />
                    Edit
                  </Link>
                  <button type="button" className="admin-danger-button" onClick={() => removeProduct(product.id)}>
                    <Trash2 className="h-4 w-4" />
                    Hapus
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
