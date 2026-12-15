import type { ReactNode } from "react";
import { ArrowRight } from "./Icons";

const shell = "mx-auto w-full max-w-[1280px] px-[clamp(20px,4vw,48px)]";

const tones = {
  paper: "bg-paper text-ink",
  paper2: "bg-paper-2 text-ink",
  black: "bg-[#101114] text-white",
  maroon: "bg-maroon-ink text-white",
} as const;

export function Shell({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`${shell} ${className}`}>{children}</div>;
}

/* One chapter. Every chapter shares the same vertical measure. */
export function Chapter({
  id,
  label,
  title,
  intro,
  tone = "paper",
  children,
  className = "",
  headAside,
}: {
  id?: string;
  label: string;
  title: string;
  intro?: string;
  tone?: keyof typeof tones;
  children?: ReactNode;
  className?: string;
  headAside?: ReactNode;
}) {
  const hasAside = Boolean(intro || headAside);

  return (
    <section id={id} className={`py-[clamp(56px,7vw,108px)] ${tones[tone]} ${className}`}>
      <Shell>
        <div className="grid gap-6">
          <div>
            <p className={`font-narrow text-[clamp(20px,2vw,26px)] font-bold uppercase tracking-[0.1em] ${tone === "paper" || tone === "paper2" ? "text-maroon" : "text-gold"}`}>
              {label}
            </p>
            <h2 className="mt-3 max-w-[26ch] text-[clamp(38px,5vw,84px)] font-semibold leading-[0.98] tracking-[-0.042em]">
              {title}
            </h2>
          </div>
          {hasAside && (
            <div className="max-w-[52ch]">
              {intro && (
                <p className={`text-[17px] leading-[1.6] ${tone === "paper" || tone === "paper2" ? "text-slate-ink" : "text-white/70"}`}>
                  {intro}
                </p>
              )}
              {headAside}
            </div>
          )}
        </div>
        {children}
      </Shell>
    </section>
  );
}

export function ArrowLink({
  href,
  children,
  tone = "dark",
  className = "",
}: {
  href: string;
  children: ReactNode;
  tone?: "dark" | "light";
  className?: string;
}) {
  return (
    <a
      href={href}
      className={`group inline-flex min-h-11 items-center gap-2 text-[15px] font-medium ${
        tone === "light" ? "text-white hover:text-gold" : "text-ink hover:text-maroon"
      } ${className}`}
    >
      <span className="border-b border-gold/60 pb-0.5 group-hover:border-gold">{children}</span>
      <span className="text-gold">
        <ArrowRight className="size-[17px] transition-transform group-hover:translate-x-0.5" />
      </span>
    </a>
  );
}
