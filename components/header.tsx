"use client";

import Link from "next/link";
import { Search, ShoppingBag } from "lucide-react";
import { useEffect, useState } from "react";

import type { NavItem } from "@/lib/types";

type HeaderProps = {
  brand: string;
  navItems: NavItem[];
};

export function Header({ brand, navItems }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);

    onScroll();
    window.addEventListener("scroll", onScroll);

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "border-b border-[color:var(--line-strong)] bg-[color:rgba(244,234,219,0.86)] shadow-[0_12px_32px_rgba(48,28,19,0.08)] backdrop-blur-xl"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-6 px-4 py-4 sm:px-6 lg:px-8">
        <div className="hidden min-w-0 flex-1 items-center gap-3 md:flex">
          <span className="h-px flex-1 bg-[linear-gradient(90deg,transparent,var(--line-strong),transparent)]" />
          <span className="text-[10px] uppercase tracking-[0.45em] text-[color:var(--muted)]">
            Heritage Luxury
          </span>
        </div>

        <div className="flex min-w-0 flex-1 items-center gap-4 md:flex-none">
          <Link href="#beranda" className="group inline-flex items-center gap-3">
            <span className="grid h-12 w-12 place-items-center rounded-full border border-[color:var(--line)] bg-[color:rgba(255,248,239,0.88)] text-lg font-semibold text-[color:var(--maroon)] shadow-[inset_0_1px_0_rgba(255,255,255,0.65)]">
              M
            </span>
            <div className="min-w-0">
              <p className="font-heading text-2xl leading-none tracking-[0.16em] text-[color:var(--espresso)]">
                {brand}
              </p>
              <p className="mt-1 text-[10px] uppercase tracking-[0.38em] text-[color:var(--muted)]">
                Batik &amp; Karya Heritage
              </p>
            </div>
          </Link>
        </div>

        <nav className="hidden items-center gap-2 lg:flex">
          {navItems.map((item) => (
            <Link key={item.label} href={item.href} className="nav-chip">
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex min-w-0 flex-1 items-center justify-end gap-2">
          <button type="button" aria-label="Cari koleksi" className="icon-shell">
            <Search className="h-4 w-4" />
          </button>
          <button type="button" aria-label="Keranjang koleksi" className="icon-shell">
            <ShoppingBag className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="border-t border-[color:var(--line)] lg:hidden">
        <nav className="no-scrollbar mx-auto flex max-w-7xl gap-2 overflow-x-auto px-4 py-3 text-sm sm:px-6 lg:px-8">
          {navItems.map((item) => (
            <Link key={item.label} href={item.href} className="nav-chip whitespace-nowrap">
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
