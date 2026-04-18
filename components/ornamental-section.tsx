import type { PropsWithChildren, ReactNode } from "react";

type OrnamentTheme = "light" | "maroon" | "olive" | "dark";

type OrnamentalSectionProps = PropsWithChildren<{
  id?: string;
  eyebrow?: string;
  title?: string;
  description?: string;
  align?: "left" | "center";
  theme?: OrnamentTheme;
  action?: ReactNode;
  className?: string;
  contentClassName?: string;
}>;

const themeClasses: Record<OrnamentTheme, string> = {
  light:
    "bg-[color:rgba(255,248,239,0.82)] text-[color:var(--espresso)] border-[color:var(--line)]",
  maroon:
    "bg-[linear-gradient(135deg,rgba(90,31,39,0.98),rgba(58,22,26,0.96))] text-[color:var(--sand)] border-[color:rgba(220,186,124,0.28)]",
  olive:
    "bg-[linear-gradient(135deg,rgba(78,78,44,0.96),rgba(53,58,31,0.96))] text-[color:var(--sand)] border-[color:rgba(220,186,124,0.28)]",
  dark:
    "bg-[linear-gradient(135deg,rgba(42,27,18,0.98),rgba(28,19,14,0.95))] text-[color:var(--sand)] border-[color:rgba(220,186,124,0.2)]"
};

export function OrnamentalSection({
  id,
  eyebrow,
  title,
  description,
  align = "left",
  theme = "light",
  action,
  className = "",
  contentClassName = "",
  children
}: OrnamentalSectionProps) {
  return (
    <section id={id} className={`relative py-8 sm:py-10 ${className}`}>
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-3 top-3 h-16 w-16 rounded-tl-[2rem] border-l border-t border-[color:var(--line-strong)] opacity-60 sm:left-6 sm:top-6 sm:h-24 sm:w-24" />
        <div className="absolute right-3 top-3 h-16 w-16 rounded-tr-[2rem] border-r border-t border-[color:var(--line-strong)] opacity-60 sm:right-6 sm:top-6 sm:h-24 sm:w-24" />
        <div className="absolute bottom-3 left-3 h-16 w-16 rounded-bl-[2rem] border-b border-l border-[color:var(--line-strong)] opacity-60 sm:bottom-6 sm:left-6 sm:h-24 sm:w-24" />
        <div className="absolute bottom-3 right-3 h-16 w-16 rounded-br-[2rem] border-b border-r border-[color:var(--line-strong)] opacity-60 sm:bottom-6 sm:right-6 sm:h-24 sm:w-24" />
      </div>

      <div className={`section-shell relative overflow-hidden border ${themeClasses[theme]}`}>
        <div className="pattern-overlay opacity-60" />

        {(title || eyebrow || description || action) && (
          <div
            className={`relative z-10 flex flex-col gap-5 border-b border-[color:rgba(176,132,91,0.14)] px-6 py-6 sm:px-8 sm:py-8 lg:flex-row lg:items-end lg:justify-between ${
              align === "center" ? "text-center lg:text-center" : ""
            }`}
          >
            <div className={`max-w-3xl ${align === "center" ? "mx-auto lg:mx-auto" : ""}`}>
              {eyebrow ? <p className="section-eyebrow">{eyebrow}</p> : null}
              {title ? <h2 className="section-title mt-3">{title}</h2> : null}
              {description ? <p className="section-description mt-4">{description}</p> : null}
            </div>
            {action ? <div className="relative z-10">{action}</div> : null}
          </div>
        )}

        <div className={`relative z-10 px-6 py-6 sm:px-8 sm:py-8 ${contentClassName}`}>
          {children}
        </div>
      </div>
    </section>
  );
}
