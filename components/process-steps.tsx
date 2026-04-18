import type { ProcessStep } from "@/lib/types";

import { Reveal } from "@/components/motion/reveal";

type ProcessStepsProps = {
  steps: ProcessStep[];
};

export function ProcessSteps({ steps }: ProcessStepsProps) {
  return (
    <div className="grid gap-4 lg:grid-cols-4">
      {steps.map((step, index) => (
        <Reveal key={step.title} delay={index * 0.08}>
          <article className="heritage-panel relative h-full border border-[color:var(--line)] bg-[color:rgba(255,248,239,0.82)] p-6">
            <div className="absolute left-6 top-0 hidden h-px w-[calc(100%+1rem)] bg-[linear-gradient(90deg,var(--line-strong),transparent)] lg:block" />
            <div className="grid h-12 w-12 place-items-center rounded-full border border-[color:var(--line-strong)] bg-[color:rgba(119,28,44,0.08)] font-heading text-xl text-[color:var(--maroon)]">
              {step.number}
            </div>
            <p className="mt-5 text-xs uppercase tracking-[0.35em] text-[color:var(--muted)]">
              Tahap {step.number}
            </p>
            <h3 className="mt-3 font-heading text-3xl text-[color:var(--espresso)]">
              {step.title}
            </h3>
            <p className="mt-3 text-sm leading-7 text-[color:var(--body)]">
              {step.description}
            </p>
          </article>
        </Reveal>
      ))}
    </div>
  );
}
