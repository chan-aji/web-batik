import type { LucideIcon } from "lucide-react";

import { Reveal } from "@/components/motion/reveal";

type FeatureBadgeProps = {
  icon: LucideIcon;
  title: string;
  description: string;
  index: number;
};

export function FeatureBadge({
  icon: Icon,
  title,
  description,
  index
}: FeatureBadgeProps) {
  return (
    <Reveal delay={index * 0.08}>
      <article className="heritage-panel h-full border border-[color:rgba(220,186,124,0.28)] bg-[color:rgba(255,249,241,0.08)] p-6 text-[color:var(--sand)]">
        <span className="grid h-14 w-14 place-items-center rounded-full border border-[color:rgba(220,186,124,0.32)] bg-[color:rgba(220,186,124,0.08)] text-[color:var(--gold)]">
          <Icon className="h-6 w-6" />
        </span>
        <h3 className="mt-5 font-heading text-3xl text-[color:var(--sand)]">{title}</h3>
        <p className="mt-3 text-sm leading-7 text-[color:rgba(245,232,214,0.78)]">{description}</p>
      </article>
    </Reveal>
  );
}
