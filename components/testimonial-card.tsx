import { Star } from "lucide-react";

import { Reveal } from "@/components/motion/reveal";
import type { TestimonialItem } from "@/lib/types";

type TestimonialCardProps = {
  item: TestimonialItem;
  index: number;
};

export function TestimonialCard({ item, index }: TestimonialCardProps) {
  return (
    <Reveal delay={index * 0.07}>
      <article className="heritage-panel h-full border border-[color:var(--line)] bg-[color:rgba(255,248,239,0.78)] p-6">
        <div className="flex items-center gap-1 text-[color:var(--gold)]">
          {Array.from({ length: item.rating }).map((_, idx) => (
            <Star key={`${item.name}-${idx}`} className="h-4 w-4 fill-current" />
          ))}
        </div>
        <blockquote className="mt-5 font-heading text-2xl leading-relaxed text-[color:var(--espresso)]">
          “{item.quote}”
        </blockquote>
        <div className="mt-6 border-t border-[color:var(--line)] pt-4">
          <p className="text-base font-semibold tracking-[0.12em] text-[color:var(--maroon)]">
            {item.name}
          </p>
          <p className="mt-1 text-sm uppercase tracking-[0.28em] text-[color:var(--muted)]">
            {item.role}
          </p>
        </div>
      </article>
    </Reveal>
  );
}
