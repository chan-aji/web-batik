"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { PropsWithChildren, useEffect, useState } from "react";
import {
  Boxes,
  FolderKanban,
  Home,
  ImageIcon,
  LayoutDashboard,
  LogOut,
  Menu,
  Settings,
  ShoppingBag,
  X
} from "lucide-react";

import { getAdminSession, setAdminSession } from "@/lib/client-store";

const adminNav = [
  { label: "Dashboard", href: "/admin", icon: LayoutDashboard },
  { label: "Produk Batik", href: "/admin/produk", icon: Boxes },
  { label: "Kategori", href: "/admin/kategori", icon: FolderKanban },
  { label: "Media", href: "/admin/media", icon: ImageIcon },
  { label: "Pesanan", href: "/admin/pesanan", icon: ShoppingBag },
  { label: "Pengaturan", href: "/admin/settings", icon: Settings }
];

export function AdminShell({ children }: PropsWithChildren) {
  const pathname = usePathname();
  const router = useRouter();
  const [ready, setReady] = useState(false);
  const [open, setOpen] = useState(false);

  const isLoginPage = pathname === "/admin/login";

  useEffect(() => {
    if (!isLoginPage && !getAdminSession()) {
      router.replace("/admin/login");
      return;
    }

    setReady(true);
  }, [isLoginPage, router]);

  if (isLoginPage) {
    return <>{children}</>;
  }

  if (!ready) {
    return (
      <div className="admin-screen grid min-h-screen place-items-center">
        <div className="admin-card px-6 py-5 text-sm text-[color:var(--admin-muted)]">
          Memeriksa akses admin...
        </div>
      </div>
    );
  }

  const logout = () => {
    setAdminSession(false);
    router.replace("/admin/login");
  };

  return (
    <div className="admin-screen min-h-screen">
      <aside
        className={`admin-sidebar fixed inset-y-0 left-0 z-50 w-72 transform p-5 transition duration-300 lg:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between">
          <div>
            <p className="font-heading text-2xl tracking-[0.16em] text-white">MAHADI</p>
            <p className="mt-1 text-xs uppercase tracking-[0.28em] text-white/55">Admin Panel</p>
          </div>
          <button className="admin-icon-button lg:hidden" onClick={() => setOpen(false)} type="button">
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="mt-8 space-y-2">
          {adminNav.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href || (item.href !== "/admin" && pathname.startsWith(item.href));

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={`admin-nav-link ${active ? "admin-nav-link-active" : ""}`}
              >
                <Icon className="h-5 w-5" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="mt-auto flex flex-col gap-3 pt-8">
          <Link href="/" className="admin-nav-link">
            <Home className="h-5 w-5" />
            Lihat Website
          </Link>
          <button type="button" onClick={logout} className="admin-nav-link w-full">
            <LogOut className="h-5 w-5" />
            Logout
          </button>
        </div>
      </aside>

      {open ? (
        <button
          aria-label="Tutup menu admin"
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
          onClick={() => setOpen(false)}
          type="button"
        />
      ) : null}

      <div className="lg:pl-72">
        <header className="sticky top-0 z-30 border-b border-[color:var(--admin-line)] bg-[color:rgba(250,247,241,0.86)] px-4 py-4 backdrop-blur-xl sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4">
            <button className="admin-icon-button lg:hidden" onClick={() => setOpen(true)} type="button">
              <Menu className="h-5 w-5" />
            </button>
            <div>
              <p className="text-sm uppercase tracking-[0.28em] text-[color:var(--admin-muted)]">Dashboard Pemilik</p>
              <h1 className="font-heading text-3xl text-[color:var(--admin-ink)]">Mahadi Batik Admin</h1>
            </div>
            <div className="hidden rounded-full border border-[color:rgba(65,115,67,0.18)] bg-[color:rgba(65,115,67,0.08)] px-4 py-2 text-sm font-semibold text-[#315c32] sm:block">
              Connected to TiDB
            </div>
          </div>
        </header>

        <main className="px-4 py-6 sm:px-6 lg:px-8">{children}</main>
      </div>
    </div>
  );
}
