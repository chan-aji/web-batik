import Link from "next/link";
import Image from "next/image";

import { Reveal } from "@/components/motion/reveal";
import type { CollectionItem } from "@/lib/types";

type CollectionCardProps = {
  item: CollectionItem;
  index: number;
};

export function CollectionCard({ item, index }: CollectionCardProps) {
  return (
    <Reveal delay={index * 0.06} className={item.size === "tall" ? "row-span-2" : ""}>
      <article
        className={`collection-card group overflow-hidden relative collection-card-${item.theme} ${item.size === "wide" ? "lg:col-span-2" : ""} ${
          item.size === "tall" ? "min-h-[520px]" : "min-h-[240px]"
        }`}
      >
        {item.image && (
          <Image
            src={item.image}
            alt={item.title}
            fill
            className="object-cover opacity-60 mix-blend-overlay transition-transform duration-1000 ease-out group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent pointer-events-none" />
        <div className="absolute inset-0 pattern-overlay opacity-40 pointer-events-none" />
        <div className="relative z-10 flex h-full flex-col justify-between gap-8">
          <div>
            <p className="text-xs uppercase tracking-[0.4em] opacity-70 text-[color:rgba(241,223,196,0.8)]">{item.eyebrow}</p>
            <h3 className="mt-4 max-w-[12ch] font-heading text-3xl leading-tight sm:text-4xl text-[color:var(--sand)]">
              {item.title}
            </h3>
            <p className="mt-4 max-w-sm text-sm leading-7 opacity-80 sm:text-base text-[color:rgba(245,232,214,0.82)]">
              {item.description}
            </p>
          </div>

          <div className="flex items-end justify-between gap-4">
            <Link href={item.href} className="btn-ghost">
              {item.cta}
            </Link>
            {!item.image && (
              <div className="fabric-stack pointer-events-none">
                <span />
                <span />
                <span />
              </div>
            )}
          </div>
        </div>
      </article>
    </Reveal>
  );
}
