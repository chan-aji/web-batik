import Link from "next/link";
import Image from "next/image";

import { Reveal } from "@/components/motion/reveal";

type CategoryCardProps = {
  image: string;
  title: string;
  description: string;
  href: string;
  index: number;
};

export function CategoryCard({
  image,
  title,
  description,
  href,
  index
}: CategoryCardProps) {
  return (
    <Reveal delay={index * 0.06}>
      <article className="heritage-panel group h-full flex flex-col border border-[color:var(--line)] bg-[color:rgba(255,248,239,0.78)] p-6 transition duration-500 hover:-translate-y-1 hover:border-[color:var(--line-strong)] hover:shadow-[0_18px_48px_rgba(58,34,24,0.12)]">
        <div className="relative mb-6 w-full aspect-[4/3] md:aspect-square lg:aspect-[4/3] overflow-hidden rounded-xl border border-[color:var(--line)] bg-[color:rgba(119,28,44,0.04)]">
          <Image
            src={image}
            alt={title}
            fill
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        </div>
        <div className="flex items-start justify-between gap-4">
          <span className="text-[11px] uppercase tracking-[0.35em] text-[color:var(--muted)]">
            Signature
          </span>
        </div>
        <h3 className="mt-4 font-heading text-3xl text-[color:var(--espresso)]">{title}</h3>
        <p className="mt-3 mb-6 text-sm flex-grow leading-7 text-[color:var(--body)]">{description}</p>
        <div className="mt-auto">
          <Link href={href} className="btn-inline">
            Lihat Kategori
          </Link>
        </div>
      </article>
    </Reveal>
  );
}
