"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { Trash2 } from "lucide-react";

import type { ProductImage } from "@/lib/admin-types";
import { getClientMediaAssets } from "@/lib/client-store";

export function MediaClient() {
  const [media, setMedia] = useState<ProductImage[]>([]);

  const load = async () => setMedia(await getClientMediaAssets());

  useEffect(() => {
    load();
  }, []);

  const deleteAsset = () => {
    window.alert("Hapus media langsung belum tersedia. Hapus atau ganti gambar melalui form edit produk.");
  };

  return (
    <div className="space-y-6">
      <div className="admin-page-heading">
        <div>
          <p>Media</p>
          <h2>Library Gambar Upload</h2>
        </div>
      </div>

      <div className="admin-card p-5">
        <p className="text-sm leading-7 text-[color:var(--admin-muted)]">
          Media yang tampil di sini berasal dari gambar produk di database. Upload gambar dilakukan lewat form tambah/edit produk.
        </p>
      </div>

      {media.length === 0 ? (
        <div className="admin-empty-state">Belum ada media produk. Tambahkan gambar dari form produk.</div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {media.map((asset) => (
            <article key={asset.id} className="admin-card overflow-hidden">
              <div className="relative aspect-square bg-[color:var(--admin-soft)]">
                <Image src={asset.url} alt={asset.product?.name || "Media produk"} fill className="object-cover" sizes="25vw" />
              </div>
              <div className="p-4">
                <h3 className="truncate font-semibold text-[color:var(--admin-ink)]">{asset.product?.name || "Gambar produk"}</h3>
                <p className="mt-1 text-sm text-[color:var(--admin-muted)]">
                  {(asset.size / 1024).toFixed(1)} KB · {new Date(asset.uploadedAt).toLocaleDateString("id-ID")}
                </p>
                <button type="button" className="admin-danger-button mt-4 w-full" onClick={deleteAsset}>
                  <Trash2 className="h-4 w-4" />
                  Hapus
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
