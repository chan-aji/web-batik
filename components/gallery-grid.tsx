import Image from "next/image";
import type { GalleryItem } from "@/lib/types";

import { Reveal } from "@/components/motion/reveal";

type GalleryGridProps = {
  items: GalleryItem[];
};

export function GalleryGrid({ items }: GalleryGridProps) {
  return (
    <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
      {items.map((item, index) => (
        <Reveal key={item.title} delay={index * 0.06}>
          <figure
            className={`gallery-card group gallery-card-${item.theme} ${
              item.featured ? "xl:col-span-2" : ""
            }`}
          >
            <div className="pattern-overlay opacity-35 z-10 pointer-events-none" />
            <div className={`relative mb-6 w-full ${item.featured ? "aspect-[16/9] md:aspect-[4/3] xl:aspect-[2/1]" : "aspect-[4/3]"} overflow-hidden rounded-xl bg-black/10`}>
              <Image
                src={item.image}
                alt={item.title}
                fill
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none opacity-50 transition-opacity duration-300 group-hover:opacity-20" />
            </div>
            <figcaption className="relative z-10 mt-5">
              <p className="text-[11px] uppercase tracking-[0.35em] opacity-70">
                {item.eyebrow}
              </p>
              <h3 className="mt-3 font-heading text-3xl">{item.title}</h3>
              <p className="mt-3 text-sm leading-7 opacity-80">{item.description}</p>
            </figcaption>
          </figure>
        </Reveal>
      ))}
    </div>
  );
}
