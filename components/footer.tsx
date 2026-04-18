"use client";

import { FormEvent, useState } from "react";
import { CheckCircle2, MessageCircle, Send, Sparkles } from "lucide-react";

type FooterProps = {
  brand: string;
};

type OrderFormState = {
  name: string;
  whatsapp: string;
  orderType: string;
  category: string;
  quantity: string;
  notes: string;
};

const initialFormState: OrderFormState = {
  name: "",
  whatsapp: "",
  orderType: "",
  category: "",
  quantity: "",
  notes: ""
};

const orderTypes = [
  "Pesan Batik",
  "Konsultasi Koleksi",
  "Request Katalog",
  "Custom / Pre-order"
];

const batikCategories = [
  "Batik Tulis Premium",
  "Batik Cap Elegan",
  "Batik Wanita",
  "Batik Pria",
  "Batik Formal",
  "Lainnya"
];

const benefits = [
  "Bisa tanya stok",
  "Bisa konsultasi motif",
  "Bisa request koleksi formal / casual",
  "Bisa pesan untuk pribadi atau acara"
];

const badges = [
  "Respon cepat",
  "Konsultasi ramah",
  "Cocok untuk pesanan personal & formal"
];

const whatsappTarget = "6287815813560";

export function Footer({ brand }: FooterProps) {
  const [form, setForm] = useState<OrderFormState>(initialFormState);
  const [error, setError] = useState("");

  const updateField = (field: keyof OrderFormState, value: string) => {
    setForm((current) => ({ ...current, [field]: value }));
    if (error) {
      setError("");
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const missingFields = [
      ["name", "nama lengkap"],
      ["whatsapp", "nomor WhatsApp"],
      ["orderType", "jenis pesanan"],
      ["category", "kategori batik"],
      ["quantity", "jumlah / kebutuhan"],
      ["notes", "catatan tambahan"]
    ].filter(([field]) => !form[field as keyof OrderFormState].trim());

    if (missingFields.length > 0) {
      setError(
        `Mohon lengkapi ${missingFields.map(([, label]) => label).join(", ")} terlebih dahulu.`
      );
      return;
    }

    const message = [
      "Halo MAHADI BATIK, saya ingin melakukan pemesanan / konsultasi.",
      "",
      `Nama: ${form.name}`,
      `No. WhatsApp: ${form.whatsapp}`,
      `Jenis Pesanan: ${form.orderType}`,
      `Kategori Batik: ${form.category}`,
      `Jumlah/Kebutuhan: ${form.quantity}`,
      `Catatan: ${form.notes}`,
      "",
      "Mohon info lebih lanjut. Terima kasih."
    ].join("\n");

    window.open(
      `https://wa.me/${whatsappTarget}?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <footer id="kontak" className="pb-8 pt-10">
      <section className="section-shell relative overflow-hidden border border-[color:var(--line)] bg-[color:rgba(255,248,239,0.9)] px-6 py-8 sm:px-8 sm:py-10 lg:px-12">
        <div className="pattern-overlay opacity-50" />
        <div className="absolute -left-16 top-12 h-48 w-48 rounded-full border border-[color:var(--line-strong)] opacity-35" />
        <div className="absolute -right-20 bottom-8 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(217,183,123,0.22),transparent_68%)]" />

        <div className="relative z-10 grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div className="lg:pr-8">
            <p className="section-eyebrow">Free Order Mahadi</p>
            <h2 className="mt-4 font-heading text-5xl leading-[0.95] tracking-[0.05em] text-[color:var(--espresso)] sm:text-6xl">
              Konsultasi &amp; Pemesanan Batik
            </h2>
            <p className="mt-5 max-w-xl text-base leading-8 text-[color:var(--body)] sm:text-lg">
              Silakan isi kebutuhan Anda. Tim kami akan membantu pilihan motif, model, ukuran, dan detail pesanan melalui WhatsApp.
            </p>

            <div className="mt-7 grid gap-3 sm:grid-cols-2">
              {benefits.map((benefit) => (
                <div
                  key={benefit}
                  className="heritage-panel flex items-start gap-3 border border-[color:var(--line)] bg-[color:rgba(255,248,239,0.68)] p-4"
                >
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[color:var(--maroon)]" />
                  <span className="text-sm leading-6 text-[color:var(--body)]">{benefit}</span>
                </div>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              {badges.map((badge) => (
                <span
                  key={badge}
                  className="inline-flex items-center gap-2 rounded-full border border-[color:var(--line-strong)] bg-[color:rgba(103,30,47,0.06)] px-4 py-2 text-xs uppercase tracking-[0.22em] text-[color:var(--maroon)]"
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  {badge}
                </span>
              ))}
            </div>

            <div className="mt-8 rounded-[1.5rem] border border-[color:var(--line)] bg-[linear-gradient(135deg,rgba(103,30,47,0.08),rgba(217,183,123,0.1))] p-5">
              <p className="font-heading text-2xl text-[color:var(--espresso)]">{brand}</p>
              <p className="mt-2 text-sm leading-7 text-[color:var(--body)]">
                Isi form singkat ini untuk memulai percakapan langsung dengan tim kami tanpa proses checkout yang rumit.
              </p>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="heritage-panel border border-[color:var(--line)] bg-[color:rgba(255,252,246,0.78)] p-5 shadow-[0_24px_70px_rgba(58,34,24,0.12)] sm:p-7"
          >
            <div className="mb-6 flex items-center justify-between gap-4 border-b border-[color:var(--line)] pb-5">
              <div>
                <p className="text-xs uppercase tracking-[0.34em] text-[color:var(--muted)]">
                  Form Pemesanan
                </p>
                <h3 className="mt-2 font-heading text-3xl text-[color:var(--espresso)]">
                  Pesan Batik Favorit Anda
                </h3>
              </div>
              <span className="hidden h-12 w-12 place-items-center rounded-full border border-[color:var(--line-strong)] bg-[color:rgba(103,30,47,0.08)] text-[color:var(--maroon)] sm:grid">
                <MessageCircle className="h-5 w-5" />
              </span>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <label className="order-field">
                <span>Nama lengkap</span>
                <input
                  type="text"
                  value={form.name}
                  onChange={(event) => updateField("name", event.target.value)}
                  placeholder="Nama Anda"
                />
              </label>

              <label className="order-field">
                <span>Nomor WhatsApp</span>
                <input
                  type="tel"
                  value={form.whatsapp}
                  onChange={(event) => updateField("whatsapp", event.target.value)}
                  placeholder="08xxxxxxxxxx"
                />
              </label>

              <label className="order-field">
                <span>Jenis pesanan</span>
                <select
                  value={form.orderType}
                  onChange={(event) => updateField("orderType", event.target.value)}
                >
                  <option value="">Pilih jenis pesanan</option>
                  {orderTypes.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </label>

              <label className="order-field">
                <span>Kategori batik</span>
                <select
                  value={form.category}
                  onChange={(event) => updateField("category", event.target.value)}
                >
                  <option value="">Pilih kategori</option>
                  {batikCategories.map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
              </label>

              <label className="order-field sm:col-span-2">
                <span>Jumlah / kebutuhan</span>
                <input
                  type="text"
                  value={form.quantity}
                  onChange={(event) => updateField("quantity", event.target.value)}
                  placeholder="2 pcs / 1 set / untuk acara keluarga"
                />
              </label>

              <label className="order-field sm:col-span-2">
                <span>Catatan tambahan</span>
                <textarea
                  value={form.notes}
                  onChange={(event) => updateField("notes", event.target.value)}
                  placeholder="Tuliskan motif, warna, ukuran, atau kebutuhan khusus Anda"
                  rows={5}
                />
              </label>
            </div>

            {error ? (
              <p className="mt-4 rounded-2xl border border-[color:rgba(103,30,47,0.18)] bg-[color:rgba(103,30,47,0.07)] px-4 py-3 text-sm leading-6 text-[color:var(--maroon)]">
                {error}
              </p>
            ) : null}

            <button type="submit" className="btn-primary mt-6 w-full">
              <MessageCircle className="h-4 w-4" />
              Kirim ke WhatsApp
              <Send className="h-4 w-4" />
            </button>

            <p className="mt-4 text-center text-sm leading-6 text-[color:var(--muted)]">
              Tim kami akan merespons melalui WhatsApp pada jam operasional.
            </p>
          </form>
        </div>
      </section>
    </footer>
  );
}
