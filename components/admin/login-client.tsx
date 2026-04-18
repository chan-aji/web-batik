"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { LockKeyhole } from "lucide-react";

import { adminCredentials } from "@/lib/admin-auth";
import { setAdminSession } from "@/lib/client-store";

export function LoginClient() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (email !== adminCredentials.email || password !== adminCredentials.password) {
      setError("Email atau password belum sesuai. Silakan cek kembali akses admin.");
      return;
    }

    setAdminSession(true);
    router.replace("/admin");
  };

  return (
    <main className="admin-screen grid min-h-screen place-items-center px-4 py-10">
      <form onSubmit={submit} className="admin-card w-full max-w-md p-6 sm:p-8">
        <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-[color:var(--admin-maroon)] text-white">
          <LockKeyhole className="h-6 w-6" />
        </div>
        <div className="mt-6 text-center">
          <p className="text-xs uppercase tracking-[0.32em] text-[color:var(--admin-muted)]">
            MAHADI BATIK
          </p>
          <h1 className="mt-2 font-heading text-4xl text-[color:var(--admin-ink)]">
            Login Admin
          </h1>
          <p className="mt-3 text-sm leading-6 text-[color:var(--admin-muted)]">
            Masuk untuk mengelola produk, kategori, media, pesanan, dan pengaturan website.
          </p>
        </div>

        <div className="mt-7 space-y-4">
          <label className="admin-field">
            <span>Email admin</span>
            <input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="admin@mahadibatik.local"
            />
          </label>
          <label className="admin-field">
            <span>Password</span>
            <input
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="Masukkan password"
            />
          </label>
        </div>

        {error ? <p className="admin-alert mt-4">{error}</p> : null}

        <button type="submit" className="admin-primary-button mt-6 w-full">
          Masuk Dashboard
        </button>

        <p className="mt-5 text-center text-xs leading-6 text-[color:var(--admin-muted)]">
          Default lokal: admin@mahadibatik.local / mahadi123. Bisa diganti melalui env publik.
        </p>
      </form>
    </main>
  );
}
