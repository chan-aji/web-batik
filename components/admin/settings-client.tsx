"use client";

import { FormEvent, useEffect, useState } from "react";
import { Save } from "lucide-react";

import type { BrandSettings } from "@/lib/admin-types";
import { getClientSettings, saveClientSettings } from "@/lib/client-store";

export function SettingsClient() {
  const [settings, setSettings] = useState<BrandSettings>({
    brandName: "",
    logoUrl: "",
    waNumber: "",
    address: "",
    instagramLink: ""
  });
  const [message, setMessage] = useState("");

  useEffect(() => {
    getClientSettings().then(setSettings);
  }, []);

  const update = (field: keyof BrandSettings, value: string) => {
    setSettings((current) => ({ ...current, [field]: value }));
    setMessage("");
  };

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    saveClientSettings(settings).then(() => setMessage("Pengaturan berhasil disimpan."));
  };

  return (
    <form onSubmit={submit} className="admin-card max-w-4xl p-5 sm:p-6">
      <div className="admin-page-heading mb-6">
        <div>
          <p>Pengaturan</p>
          <h2>Identitas Brand</h2>
        </div>
        <button className="admin-primary-button" type="submit">
          <Save className="h-4 w-4" />
          Simpan
        </button>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <label className="admin-field">
          <span>Nama brand</span>
          <input value={settings.brandName} onChange={(event) => update("brandName", event.target.value)} />
        </label>
        <label className="admin-field">
          <span>Nomor WhatsApp</span>
          <input value={settings.waNumber} onChange={(event) => update("waNumber", event.target.value)} />
        </label>
        <label className="admin-field">
          <span>Instagram link</span>
          <input value={settings.instagramLink} onChange={(event) => update("instagramLink", event.target.value)} />
        </label>
        <label className="admin-field">
          <span>Logo URL</span>
          <input value={settings.logoUrl} onChange={(event) => update("logoUrl", event.target.value)} />
        </label>
        <label className="admin-field md:col-span-2">
          <span>Alamat</span>
          <textarea rows={4} value={settings.address} onChange={(event) => update("address", event.target.value)} />
        </label>
        <label className="admin-field md:col-span-2">
          <span>Catatan pengaturan</span>
          <input value="Email dan jam operasional dapat ditambahkan pada iterasi schema berikutnya." readOnly />
        </label>
      </div>

      {message ? <p className="admin-success mt-5">{message}</p> : null}
    </form>
  );
}
