import Link from "next/link";

import { Reveal } from "@/components/motion/reveal";

type CtaBannerProps = {
  title: string;
  description: string;
  actions: { label: string; href: string; variant?: "primary" | "secondary" }[];
};

export function CtaBanner({ title, description, actions }: CtaBannerProps) {
  return (
    <Reveal>
      <section className="heritage-panel relative overflow-hidden border border-[color:rgba(220,186,124,0.28)] bg-[linear-gradient(135deg,rgba(80,31,39,0.98),rgba(45,24,18,0.96))] px-6 py-10 text-[color:var(--sand)] sm:px-8 lg:px-12 lg:py-12">
        <div className="pattern-overlay opacity-45" />
        <div className="absolute -left-12 top-8 h-40 w-40 rounded-full border border-[color:rgba(220,186,124,0.14)]" />
        <div className="absolute -right-8 bottom-6 h-52 w-52 rounded-full bg-[radial-gradient(circle,rgba(226,192,126,0.2),transparent_68%)]" />

        <div className="relative z-10 flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-3xl">
            <p className="section-eyebrow text-[color:rgba(245,232,214,0.74)]">
              Koleksi Signature Mahadi
            </p>
            <h2 className="section-title mt-4 text-[color:var(--sand)]">{title}</h2>
            <p className="mt-4 max-w-2xl text-base leading-8 text-[color:rgba(245,232,214,0.82)]">
              {description}
            </p>
          </div>

          <div className="flex flex-col gap-4 sm:flex-row">
            {actions.map((action) => (
              <Link
                key={action.label}
                href={action.href}
                className={action.variant === "secondary" ? "btn-secondary-light" : "btn-primary"}
              >
                {action.label}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </Reveal>
  );
}
