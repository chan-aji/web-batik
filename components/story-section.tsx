import Link from "next/link";

import { Reveal } from "@/components/motion/reveal";

type StorySectionProps = {
  title: string;
  paragraphs: string[];
  buttonLabel: string;
};

export function StorySection({
  title,
  paragraphs,
  buttonLabel
}: StorySectionProps) {
  return (
    <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr_0.85fr] lg:items-center">
      <Reveal className="hidden lg:block">
        <div className="seal-shell mx-auto">
          <div className="seal-core">
            <span>M</span>
          </div>
        </div>
      </Reveal>

      <Reveal className="text-center">
        <p className="section-eyebrow justify-center">Nilai Artistik Mahadi</p>
        <h3 className="section-title mt-4">{title}</h3>
        <div className="mt-5 space-y-4 text-base leading-8 text-[color:var(--body)]">
          {paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <Link href="#tentang" className="btn-primary mt-8">
          {buttonLabel}
        </Link>
      </Reveal>

      <Reveal className="hidden lg:block">
        <div className="seal-shell mx-auto">
          <div className="seal-core">
            <span>∞</span>
          </div>
        </div>
      </Reveal>
    </div>
  );
}
