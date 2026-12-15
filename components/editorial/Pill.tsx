"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { navParts, utilityGroups } from "@/data/editorial";
import { ArrowRight } from "./Icons";

export function Pill({
  onSearch,
  onMenu,
  menuOpen,
}: {
  onSearch: () => void;
  onMenu: () => void;
  menuOpen: boolean;
}) {
  const [open, setOpen] = useState<string | null>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const group = utilityGroups.find((item) => item.key === open);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(null);
    };
    const onClick = (event: MouseEvent) => {
      if (!wrapRef.current?.contains(event.target as Node)) setOpen(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, [open]);

  return (
    <div
      ref={wrapRef}
      className="pointer-events-none fixed inset-x-0 top-2 z-[60] px-[clamp(12px,2vw,24px)]"
    >
      <motion.div
        initial={{ y: -18, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="pointer-events-auto mx-auto max-w-[1240px] overflow-hidden rounded-[14px] bg-white shadow-[0_2px_4px_rgba(23,24,28,0.06),0_14px_34px_-14px_rgba(23,24,28,0.35)]"
      >
        <div className="hidden h-11 items-center justify-end gap-6 bg-[#111214] px-5 text-[14px] text-white/70 sm:flex">
          <ul className="flex items-center gap-1">
            {utilityGroups.map((item) => {
              const on = open === item.key;
              return (
                <li key={item.key}>
                  <button
                    type="button"
                    aria-expanded={on}
                    aria-controls={`utility-${item.key}`}
                    onClick={() => setOpen(on ? null : item.key)}
                    className={`inline-flex min-h-9 items-center gap-2 rounded-[6px] px-2.5 transition-colors hover:bg-white/10 hover:text-white ${
                      on ? "bg-white/10 text-white shadow-[inset_0_-2px_0_var(--color-gold)]" : ""
                    }`}
                  >
                    {item.label}
                    <span
                      aria-hidden="true"
                      className={`border-x-[3.5px] border-t-[5px] border-x-transparent border-t-current opacity-60 transition-transform ${
                        on ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="flex h-[54px] items-stretch gap-2 pl-[clamp(12px,1.6vw,20px)]">
          <a href="https://calvin.ac.id/" aria-label="Calvin Institute of Technology, home" className="flex shrink-0 items-center pr-3">
            <Image
              src="/brand/cit-logo-color.png"
              alt="Calvin Institute of Technology"
              width={3000}
              height={980}
              priority
              className="h-[38px] w-auto"
            />
          </a>

          <nav aria-label="The six parts of the institute" className="ml-auto hidden items-center lg:flex">
            {navParts.map((part) => (
              <button
                key={part.key}
                type="button"
                onClick={onMenu}
                className="inline-flex h-11 items-center px-3 text-[13.5px] font-medium hover:text-maroon"
              >
                {part.name}
              </button>
            ))}
          </nav>

          <button
            type="button"
            onClick={onSearch}
            aria-haspopup="dialog"
            className="my-[10px] flex h-[34px] shrink-0 items-center gap-2 rounded-[10px] bg-ink/[0.045] px-2.5 text-[13.5px] text-ink/60 transition-colors hover:bg-ink/[0.085] hover:text-ink max-lg:ml-auto"
          >
            <svg viewBox="0 0 20 20" aria-hidden="true" className="size-4 fill-none stroke-current stroke-[1.7]">
              <circle cx="8.5" cy="8.5" r="5.5" />
              <path d="M12.8 12.8 17 17" />
            </svg>
            <span className="max-lg:hidden">Search</span>
            <kbd className="rounded-[5px] border border-ink/10 bg-white/70 px-1.5 py-0.5 text-[10.5px] text-ink/45 max-lg:hidden">
              ⌘K
            </kbd>
          </button>

          <button
            type="button"
            onClick={onMenu}
            aria-expanded={menuOpen}
            aria-controls="editorial-menu"
            className="ml-2 flex items-center justify-center gap-3.5 bg-maroon px-5 text-[15px] font-medium text-white transition-colors hover:bg-maroon-deep"
          >
            Menu
            <span aria-hidden="true" className="grid gap-[3px]">
              <i className="block h-[2px] w-4 bg-gold" />
              <i className="block h-[2px] w-4 bg-gold" />
              <i className="block h-[2px] w-4 bg-gold" />
            </span>
          </button>
        </div>
      </motion.div>

      {/* One dropdown under the pill, in the pill's own width. */}
      <AnimatePresence>
        {group && (
          <motion.div
            key={group.key}
            id={`utility-${group.key}`}
            initial={reduce ? false : { opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -6 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className="pointer-events-auto mx-auto mt-2 hidden max-w-[1240px] overflow-hidden rounded-[14px] border border-line bg-white shadow-[0_2px_4px_rgba(23,24,28,0.06),0_24px_50px_-20px_rgba(23,24,28,0.3)] sm:block"
          >
            <div className="grid gap-2 px-7 pb-6 pt-6 lg:grid-cols-[210px_minmax(0,1fr)] lg:gap-x-8">
              <div>
                <p className="text-[clamp(22px,2.2vw,30px)] font-semibold leading-[1.1] tracking-[-0.025em] text-ink">
                  {group.label}
                </p>
                <p className="mt-2 max-w-[26ch] text-[13.5px] leading-[1.55] text-slate-ink">
                  {group.note}
                </p>
              </div>

              <ul className="grid border-t border-line sm:grid-cols-2 sm:gap-x-9">
                {group.links.map((link) => (
                  <li key={link.label} className="border-b border-line">
                    <a
                      href={link.href}
                      className="flex min-h-14 items-center justify-between gap-4 text-[15.5px] font-medium leading-[1.3] text-ink transition-colors hover:text-maroon"
                    >
                      <span>{link.label}</span>
                      <span className="text-gold">
                        <ArrowRight className="size-[15px]" />
                      </span>
                    </a>
                  </li>
                ))}
              </ul>

              {group.footnote && (
                <p className="text-[12px] leading-[1.5] text-slate-ink lg:col-start-2">
                  {group.footnote}
                </p>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
