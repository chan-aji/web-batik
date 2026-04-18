import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Sparkles } from "lucide-react";

import { Reveal } from "@/components/motion/reveal";
import type { HeroPanel } from "@/lib/types";

type HeroSplitProps = {
  title: string;
  subtitle: string;
  ctas: { label: string; href: string; variant?: "primary" | "secondary" }[];
  panels: HeroPanel[];
};

export function HeroSplit({ title, subtitle, ctas, panels }: HeroSplitProps) {
  return (
    <section id="beranda" className="relative pb-8 pt-6 sm:pb-10 sm:pt-10">
      <div className="hero-backdrop absolute inset-x-0 top-0 -z-10 h-[760px]" />

      <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:gap-10 lg:px-8">
        <Reveal className="flex flex-col justify-center">
          <div className="inline-flex w-fit items-center gap-3 rounded-full border border-[color:var(--line-strong)] bg-[color:rgba(255,248,239,0.72)] px-4 py-2 text-[11px] uppercase tracking-[0.35em] text-[color:var(--muted)] backdrop-blur">
            <Sparkles className="h-3.5 w-3.5 text-[color:var(--gold)]" />
            Signature Collection of Indonesia
          </div>

          <h1 className="mt-7 max-w-3xl font-heading text-5xl leading-[0.92] tracking-[0.04em] text-[color:var(--espresso)] sm:text-6xl lg:text-7xl">
            {title}
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-8 text-[color:var(--body)] sm:text-lg">
            {subtitle}
          </p>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            {ctas.map((cta, index) => (
              <Link
                key={cta.label}
                href={cta.href}
                className={cta.variant === "secondary" ? "btn-secondary" : "btn-primary"}
              >
                {cta.label}
                {index === 0 ? <ArrowRight className="h-4 w-4" /> : null}
              </Link>
            ))}
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {[
              ["Kurasi Eksklusif", "Motif pilihan yang disusun untuk momen formal, seremoni, dan koleksi pribadi."],
              ["Nuansa Heritage", "Warna bumi, detail emas, dan komposisi artistik yang menonjolkan karakter nusantara."],
              ["Siap Berkembang", "Fondasi visual dan struktur komponen siap diperluas ke katalog premium."]
            ].map(([heading, text], index) => (
              <Reveal
                key={heading}
                delay={index * 0.1}
                className="heritage-panel h-full border border-[color:var(--line)] bg-[color:rgba(255,248,239,0.78)] p-4"
              >
                <p className="font-heading text-xl text-[color:var(--espresso)]">{heading}</p>
                <p className="mt-2 text-sm leading-7 text-[color:var(--body)]">{text}</p>
              </Reveal>
            ))}
          </div>
        </Reveal>

        <div className="grid gap-5">
          {panels.map((panel, index) => (
            <Reveal key={panel.title} delay={0.1 + index * 0.12}>
              <article
                className={`split-panel split-panel-${panel.theme} group relative min-h-[300px] overflow-hidden p-6 sm:p-8`}
              >
                {panel.image && (
                  <Image
                    src={panel.image}
                    alt={panel.title}
                    fill
                    className="object-cover opacity-60 mix-blend-overlay transition-transform duration-1000 ease-out group-hover:scale-105"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent pointer-events-none" />
                <div className="absolute inset-0 pattern-overlay opacity-40 pointer-events-none" />
                
                {/* Fallback styling for panels without images */}
                {!panel.image && (
                  <>
                    <div className="absolute -right-10 -top-8 h-40 w-40 rounded-full bg-[radial-gradient(circle,rgba(233,211,165,0.34),transparent_70%)] pointer-events-none" />
                    <div className="absolute -bottom-12 left-4 h-44 w-44 rounded-full border border-[color:rgba(246,224,181,0.2)] pointer-events-none" />
                    <div className="visual-orbit absolute bottom-4 right-4 pointer-events-none">
                      <div className="fabric-disc fabric-disc-lg" />
                      <div className="fabric-disc fabric-disc-md" />
                      <div className="fabric-roll" />
                    </div>
                  </>
                )}

                <div className="relative z-10 max-w-sm">
                  <p className="text-xs uppercase tracking-[0.45em] text-[color:rgba(241,223,196,0.8)]">
                    {panel.eyebrow}
                  </p>
                  <h2 className="mt-4 font-heading text-4xl leading-tight text-[color:var(--sand)] sm:text-5xl">
                    {panel.title}
                  </h2>
                  <p className="mt-4 max-w-xs text-sm leading-7 text-[color:rgba(245,232,214,0.82)] sm:text-base">
                    {panel.description}
                  </p>
                  <Link href={panel.href} className="btn-ghost mt-7">
                    {panel.cta}
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
