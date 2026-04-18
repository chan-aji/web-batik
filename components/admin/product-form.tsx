"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { FormEvent, useEffect, useMemo, useState } from "react";
import { Save, Trash2 } from "lucide-react";

import { UploadthingImageUploader } from "@/components/admin/uploadthing-image-uploader";
import type { BatikCategory, BatikProduct, ProductBadge, ProductStatus } from "@/lib/admin-types";
import {
  createClientProduct,
  getClientCategories,
  getClientProduct,
  formatCurrency,
  updateClientProduct,
  slugify
} from "@/lib/client-store";

type ProductFormProps = {
  productId?: string;
};

type ProductFormState = {
  name: string;
  slug: string;
  shortDescription: string;
  longDescription: string;
  categoryId: string;
  price: string;
  badge: ProductBadge;
  status: ProductStatus;
  mainImage: string;
  gallery: string[];
  motif: string;
  dominantColor: string;
  stock: string;
  sortOrder: string;
  featured: boolean;
};

const emptyForm: ProductFormState = {
  name: "",
  slug: "",
  shortDescription: "",
  longDescription: "",
  categoryId: "",
  price: "",
  badge: "",
  status: "aktif",
  mainImage: "",
  gallery: [],
  motif: "",
  dominantColor: "",
  stock: "Tersedia",
  sortOrder: "10",
  featured: false
};

const productBadges: ProductBadge[] = ["", "premium", "baru", "unggulan"];

function productToForm(product: BatikProduct): ProductFormState {
  const images = product.images.map((image) => image.url);

  return {
    name: product.name,
    slug: product.slug,
    shortDescription: product.description,
    longDescription: product.description,
    categoryId: product.categoryId,
    price: String(product.price),
    badge: product.isFeatured ? "unggulan" : "",
    status: product.isActive ? "aktif" : "nonaktif",
    mainImage: images[0] || "",
    gallery: images.slice(1),
    motif: product.motif,
    dominantColor: product.color,
    stock: product.stock,
    sortOrder: "10",
    featured: product.isFeatured
  };
}

export function ProductForm({ productId }: ProductFormProps) {
  const router = useRouter();
  const [categories, setCategories] = useState<BatikCategory[]>([]);
  const [editedProduct, setEditedProduct] = useState<BatikProduct | null>(null);
  const [form, setForm] = useState<ProductFormState>(emptyForm);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const isEditing = Boolean(productId);
  useEffect(() => {
    const load = async () => {
      const storedCategories = await getClientCategories();
      const product = productId ? await getClientProduct(productId) : null;

      setCategories(storedCategories);
      setEditedProduct(product);
      setForm(product ? productToForm(product) : { ...emptyForm, categoryId: storedCategories[0]?.id || "" });
    };

    load().catch((err) => setError(err instanceof Error ? err.message : "Gagal memuat data produk."));
  }, [productId]);

  const activeCategories = categories.filter((category) => category.isActive);

  const previewCategory = useMemo(
    () => categories.find((category) => category.id === form.categoryId)?.name || "Tanpa kategori",
    [categories, form.categoryId]
  );

  const updateField = <T extends keyof ProductFormState>(field: T, value: ProductFormState[T]) => {
    setForm((current) => {
      const next = { ...current, [field]: value };
      if (field === "name" && (!current.slug || current.slug === slugify(current.name))) {
        next.slug = slugify(String(value));
      }
      return next;
    });
    setError("");
    setSuccess("");
  };

  const validate = () => {
    const required = [
      [form.name, "nama produk"],
      [form.slug, "slug"],
      [form.shortDescription, "deskripsi singkat"],
      [form.longDescription, "deskripsi lengkap"],
      [form.categoryId, "kategori"],
      [form.price, "harga"],
      [form.mainImage, "gambar utama"],
      [form.motif, "motif / style"],
      [form.dominantColor, "warna dominan"],
      [form.stock, "stok / ketersediaan"]
    ];

    const missing = required.filter(([value]) => !String(value).trim());
    if (missing.length > 0) {
      return `Mohon lengkapi ${missing.map(([, label]) => label).join(", ")} terlebih dahulu.`;
    }

    if (Number.isNaN(Number(form.price)) || Number(form.price) < 0) {
      return "Harga harus berupa angka yang valid.";
    }

    return "";
  };

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validation = validate();

    if (validation) {
      setError(validation);
      return;
    }

    setLoading(true);
    const payload = {
      name: form.name.trim(),
      slug: slugify(form.slug),
      description: form.longDescription.trim() || form.shortDescription.trim(),
      categoryId: form.categoryId,
      price: Number(form.price),
      isActive: form.status === "aktif",
      images: [form.mainImage, ...form.gallery].filter(Boolean),
      motif: form.motif.trim(),
      color: form.dominantColor.trim(),
      stock: form.stock.trim(),
      isFeatured: form.featured || form.badge === "unggulan"
    };

    const save = editedProduct
      ? updateClientProduct(editedProduct.id, payload)
      : createClientProduct(payload);

    save
      .then(() => {
        setSuccess(isEditing ? "Produk berhasil diperbarui." : "Produk berhasil ditambahkan.");
        window.setTimeout(() => router.push("/admin/produk"), 650);
      })
      .catch((err) => setError(err instanceof Error ? err.message : "Gagal menyimpan produk."))
      .finally(() => setLoading(false));
  };

  return (
    <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
      <form onSubmit={submit} className="admin-card p-5 sm:p-6">
        <div className="admin-page-heading mb-6">
          <div>
            <p>{isEditing ? "Edit Produk" : "Tambah Produk"}</p>
            <h2>{isEditing ? "Perbarui Detail Batik" : "Produk Batik Baru"}</h2>
          </div>
          <button className="admin-primary-button" disabled={loading} type="submit">
            <Save className="h-4 w-4" />
            {loading ? "Menyimpan..." : "Simpan Produk"}
          </button>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <label className="admin-field">
            <span>Nama produk</span>
            <input value={form.name} onChange={(event) => updateField("name", event.target.value)} />
          </label>
          <label className="admin-field">
            <span>Slug otomatis</span>
            <input value={form.slug} onChange={(event) => updateField("slug", slugify(event.target.value))} />
          </label>
          <label className="admin-field md:col-span-2">
            <span>Deskripsi singkat</span>
            <input
              value={form.shortDescription}
              onChange={(event) => updateField("shortDescription", event.target.value)}
            />
          </label>
          <label className="admin-field md:col-span-2">
            <span>Deskripsi lengkap</span>
            <textarea
              rows={5}
              value={form.longDescription}
              onChange={(event) => updateField("longDescription", event.target.value)}
            />
          </label>
          <label className="admin-field">
            <span>Kategori</span>
            <select value={form.categoryId} onChange={(event) => updateField("categoryId", event.target.value)}>
              {activeCategories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </select>
          </label>
          <label className="admin-field">
            <span>Harga</span>
            <input
              inputMode="numeric"
              value={form.price}
              onChange={(event) => updateField("price", event.target.value.replace(/[^0-9]/g, ""))}
              placeholder="780000"
            />
          </label>
          <label className="admin-field">
            <span>Label / badge</span>
            <select value={form.badge} onChange={(event) => updateField("badge", event.target.value as ProductBadge)}>
              {productBadges.map((badge) => (
                <option key={badge || "none"} value={badge}>
                  {badge || "Tanpa label"}
                </option>
              ))}
            </select>
          </label>
          <label className="admin-field">
            <span>Status</span>
            <select value={form.status} onChange={(event) => updateField("status", event.target.value as ProductStatus)}>
              <option value="aktif">Aktif</option>
              <option value="nonaktif">Nonaktif</option>
            </select>
          </label>
          <label className="admin-field">
            <span>Motif / style</span>
            <input value={form.motif} onChange={(event) => updateField("motif", event.target.value)} />
          </label>
          <label className="admin-field">
            <span>Warna dominan</span>
            <input value={form.dominantColor} onChange={(event) => updateField("dominantColor", event.target.value)} />
          </label>
          <label className="admin-field">
            <span>Stok / ketersediaan</span>
            <input value={form.stock} onChange={(event) => updateField("stock", event.target.value)} />
          </label>
          <label className="admin-field">
            <span>Urutan tampil</span>
            <input
              inputMode="numeric"
              value={form.sortOrder}
              onChange={(event) => updateField("sortOrder", event.target.value.replace(/[^0-9]/g, ""))}
            />
          </label>
        </div>

        <div className="mt-5 grid gap-4 md:grid-cols-2">
          <UploadthingImageUploader
            title="Upload gambar utama"
            helperText="Thumbnail produk disarankan 800 x 800 px. Format JPG, JPEG, PNG, WEBP. Maksimal 8 MB."
            disabled={loading}
            onUploaded={(urls) => updateField("mainImage", urls[0] || "")}
          />
          <UploadthingImageUploader
            title="Upload galeri tambahan"
            helperText="Galeri detail disarankan 1200 x 1200 px. Bisa pilih beberapa file, maksimal 6 gambar."
            multiple
            disabled={loading}
            onUploaded={(urls) => updateField("gallery", [...form.gallery, ...urls])}
          />
        </div>

        <div className="mt-5 flex flex-wrap gap-4">
          <label className="admin-checkbox">
            <input
              type="checkbox"
              checked={form.featured}
              onChange={(event) => updateField("featured", event.target.checked)}
            />
            Jadikan produk unggulan
          </label>
        </div>

        {error ? <p className="admin-alert mt-5">{error}</p> : null}
        {success ? <p className="admin-success mt-5">{success}</p> : null}
      </form>

      <aside className="space-y-5">
        <div className="admin-card p-5">
          <p className="text-xs uppercase tracking-[0.28em] text-[color:var(--admin-muted)]">Preview Produk</p>
          <div className="mt-4 overflow-hidden rounded-3xl border border-[color:var(--admin-line)] bg-white">
            <div className="relative aspect-square bg-[color:var(--admin-soft)]">
              {form.mainImage ? (
                <Image src={form.mainImage} alt={form.name || "Preview produk"} fill className="object-cover" sizes="35vw" />
              ) : (
                <div className="grid h-full place-items-center text-sm text-[color:var(--admin-muted)]">
                  Belum ada gambar utama
                </div>
              )}
            </div>
            <div className="p-5">
              <p className="text-xs uppercase tracking-[0.24em] text-[color:var(--admin-muted)]">{previewCategory}</p>
              <h3 className="mt-2 font-heading text-3xl text-[color:var(--admin-ink)]">
                {form.name || "Nama Produk Batik"}
              </h3>
              <p className="mt-2 text-sm leading-6 text-[color:var(--admin-muted)]">
                {form.shortDescription || "Deskripsi singkat produk akan tampil di sini."}
              </p>
              <p className="mt-3 font-semibold text-[color:var(--admin-maroon)]">
                {formatCurrency(Number(form.price) || 0)}
              </p>
            </div>
          </div>
        </div>

        {form.gallery.length > 0 ? (
          <div className="admin-card p-5">
            <p className="text-xs uppercase tracking-[0.28em] text-[color:var(--admin-muted)]">Galeri Tambahan</p>
            <div className="mt-4 grid grid-cols-3 gap-3">
              {form.gallery.map((src) => (
                <div key={src} className="group relative aspect-square overflow-hidden rounded-2xl bg-[color:var(--admin-soft)]">
                  <Image src={src} alt="Galeri produk" fill className="object-cover" sizes="12vw" />
                  <button
                    type="button"
                    className="absolute right-2 top-2 grid h-8 w-8 place-items-center rounded-full bg-white/90 text-[color:var(--admin-maroon)] opacity-0 shadow transition group-hover:opacity-100"
                    onClick={() => updateField("gallery", form.gallery.filter((item) => item !== src))}
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        ) : null}
      </aside>
    </div>
  );
}
