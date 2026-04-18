"use client";

import Image from "next/image";
import { FormEvent, useEffect, useState } from "react";
import { ImagePlus, Plus, Trash2 } from "lucide-react";

import type { BatikCategory, ProductStatus } from "@/lib/admin-types";
import {
  createClientCategory,
  deleteClientCategory,
  fileToDataUrl,
  getClientCategories,
  slugify,
  updateClientCategory
} from "@/lib/client-store";

type CategoryForm = {
  id?: string;
  name: string;
  slug: string;
  description: string;
  image: string;
  status: ProductStatus;
};

const emptyCategory: CategoryForm = {
  name: "",
  slug: "",
  description: "",
  image: "",
  status: "aktif"
};

export function CategoriesClient() {
  const [categories, setCategories] = useState<BatikCategory[]>([]);
  const [form, setForm] = useState<CategoryForm>(emptyCategory);
  const [message, setMessage] = useState("");

  const load = async () => setCategories(await getClientCategories());

  useEffect(() => {
    load();
  }, []);

  const updateField = <T extends keyof CategoryForm>(field: T, value: CategoryForm[T]) => {
    setForm((current) => {
      const next = { ...current, [field]: value };
      if (field === "name" && (!current.slug || current.slug === slugify(current.name))) {
        next.slug = slugify(String(value));
      }
      return next;
    });
    setMessage("");
  };

  const uploadImage = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const src = await fileToDataUrl(file);
    updateField("image", src);
  };

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!form.name.trim() || !form.slug.trim() || !form.description.trim()) {
      setMessage("Mohon lengkapi nama, slug, dan deskripsi kategori.");
      return;
    }

    const payload = {
      name: form.name.trim(),
      slug: slugify(form.slug),
      description: form.description.trim(),
      isActive: form.status === "aktif"
    };

    const save = form.id ? updateClientCategory(form.id, payload) : createClientCategory(payload);
    save
      .then(async () => {
        await load();
        setForm(emptyCategory);
        setMessage("Kategori berhasil disimpan.");
      })
      .catch((err) => setMessage(err instanceof Error ? err.message : "Gagal menyimpan kategori."));
  };

  const editCategory = (category: BatikCategory) => {
    setForm({
      id: category.id,
      name: category.name,
      slug: category.slug,
      description: category.description,
      image: "",
      status: category.isActive ? "aktif" : "nonaktif"
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const deleteCategory = (id: string) => {
    const category = categories.find((item) => item.id === id);
    if (!category) return;
    if (!window.confirm(`Hapus kategori "${category.name}"?`)) return;
    deleteClientCategory(id).then(load).catch((err) => setMessage(err instanceof Error ? err.message : "Gagal menghapus kategori."));
  };

  return (
    <div className="grid gap-6 xl:grid-cols-[0.85fr_1.15fr]">
      <form onSubmit={submit} className="admin-card p-5 sm:p-6">
        <div className="admin-page-heading mb-6">
          <div>
            <p>Kategori</p>
            <h2>{form.id ? "Edit Kategori" : "Tambah Kategori"}</h2>
          </div>
          <button type="submit" className="admin-primary-button">
            <Plus className="h-4 w-4" />
            Simpan
          </button>
        </div>

        <div className="space-y-4">
          <label className="admin-field">
            <span>Nama kategori</span>
            <input value={form.name} onChange={(event) => updateField("name", event.target.value)} />
          </label>
          <label className="admin-field">
            <span>Slug</span>
            <input value={form.slug} onChange={(event) => updateField("slug", slugify(event.target.value))} />
          </label>
          <label className="admin-field">
            <span>Deskripsi singkat</span>
            <textarea rows={4} value={form.description} onChange={(event) => updateField("description", event.target.value)} />
          </label>
          <label className="admin-field">
            <span>Status</span>
            <select value={form.status} onChange={(event) => updateField("status", event.target.value as ProductStatus)}>
              <option value="aktif">Aktif</option>
              <option value="nonaktif">Nonaktif</option>
            </select>
          </label>
          <label className="admin-upload-box">
            <ImagePlus className="h-5 w-5" />
            <span>Upload icon / gambar kategori</span>
            <small>Gunakan JPG, PNG, atau WEBP. Rekomendasi 800 x 800 px.</small>
            <input type="file" accept="image/jpeg,image/jpg,image/png,image/webp" onChange={uploadImage} />
          </label>
        </div>

        {message ? <p className="admin-success mt-5">{message}</p> : null}
      </form>

      <section className="admin-card p-5 sm:p-6">
        <div className="admin-page-heading mb-6">
          <div>
            <p>Daftar Kategori</p>
            <h2>Kategori Katalog</h2>
          </div>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {categories.map((category) => (
            <article key={category.id} className="rounded-3xl border border-[color:var(--admin-line)] bg-white p-4">
              <div className="flex gap-4">
                <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl bg-[color:var(--admin-soft)]">
                  <Image src="/images/categories/kain-batik.png" alt={category.name} fill className="object-cover" sizes="80px" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-xs uppercase tracking-[0.22em] text-[color:var(--admin-muted)]">{category.isActive ? "aktif" : "nonaktif"}</p>
                  <h3 className="font-heading text-2xl text-[color:var(--admin-ink)]">{category.name}</h3>
                  <p className="line-clamp-2 text-sm leading-6 text-[color:var(--admin-muted)]">{category.description}</p>
                </div>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-2">
                <button type="button" className="admin-secondary-button justify-center" onClick={() => editCategory(category)}>
                  Edit
                </button>
                <button type="button" className="admin-danger-button" onClick={() => deleteCategory(category.id)}>
                  <Trash2 className="h-4 w-4" />
                  Hapus
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
