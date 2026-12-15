"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useMemo, useRef, useState } from "react";
import { finderPages, navParts } from "@/data/editorial";

const opening = navParts.map((part) => ({
  label: part.open.label,
  href: part.open.href,
  part: part.name,
}));

function normalise(value: string) {
  return value.toLowerCase().replace(/[^\p{L}\p{N} ]+/gu, " ");
}

export function Finder({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const input = useRef<HTMLInputElement>(null);
  const reduce = useReducedMotion();

  const results = useMemo(() => {
    const tokens = normalise(query).split(" ").filter(Boolean);
    if (!tokens.length) return opening.slice(0, 8);
    return finderPages
      .map((page) => {
        const label = normalise(page.label);
        const part = normalise(page.part);
        if (!tokens.every((token) => label.includes(token) || part.includes(token))) return null;
        return { ...page, score: tokens.reduce((sum, token) => sum + (label.startsWith(token) ? 4 : 2), 0) };
      })
      .filter((page): page is (typeof finderPages)[number] & { score: number } => page !== null)
      .sort((a, b) => b.score - a.score)
      .slice(0, 8);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    setActive(0);
    const timer = window.setTimeout(() => input.current?.focus(), 30);
    document.body.style.overflow = "hidden";
    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => setActive(0), [query]);

  function onKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActive((index) => Math.min(results.length - 1, index + 1));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActive((index) => Math.max(0, index - 1));
    } else if (event.key === "Enter" && results[active]) {
      event.preventDefault();
      window.location.href = results[active].href;
    } else if (event.key === "Escape") {
      event.preventDefault();
      onClose();
    }
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[140] flex items-start justify-center px-4 pb-6 pt-[clamp(52px,15vh,160px)]"
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
        >
          <button
            type="button"
            aria-label="Close the page finder"
            onClick={onClose}
            className="absolute inset-0 bg-[rgba(17,18,22,0.3)] backdrop-blur-[8px]"
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Find a page"
            className="relative w-full max-w-[660px] overflow-hidden rounded-[22px] bg-[rgba(251,250,247,0.82)] shadow-[0_0_0_0.5px_rgba(23,24,28,0.12),0_32px_80px_-28px_rgba(17,18,22,0.55),0_2px_6px_rgba(17,18,22,0.08),inset_0_1px_0_rgba(255,255,255,0.65)] backdrop-blur-[40px] max-sm:rounded-[18px]"
            initial={reduce ? false : { opacity: 0, y: -6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -4, scale: 0.98 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="flex items-center gap-3 border-b border-ink/[0.07] pl-5 pr-3">
              <svg viewBox="0 0 20 20" aria-hidden="true" className="size-[22px] shrink-0 fill-none stroke-ink/45 stroke-[1.7]">
                <circle cx="8.5" cy="8.5" r="5.5" />
                <path d="M12.8 12.8 17 17" />
              </svg>
              <input
                ref={input}
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                onKeyDown={onKeyDown}
                type="text"
                role="combobox"
                aria-expanded="true"
                aria-controls="finder-results"
                aria-autocomplete="list"
                placeholder="Search every CIT page"
                autoComplete="off"
                spellCheck={false}
                className="h-[70px] min-w-0 flex-1 bg-transparent text-[21px] tracking-[-0.015em] outline-none placeholder:text-ink/35 max-sm:h-[60px] max-sm:text-[18px]"
              />
              <button
                type="button"
                onClick={onClose}
                className="rounded-[7px] border border-ink/10 bg-white/70 px-2.5 py-1 text-[12px] text-ink/50 hover:bg-white hover:text-ink"
              >
                esc
              </button>
            </div>

            <ul id="finder-results" role="listbox" aria-label="Pages" className="max-h-[min(56vh,430px)] overflow-y-auto p-2">
              {results.length === 0 && (
                <li className="px-3 py-4 text-[14px] leading-[1.5] text-ink/55">
                  No page in the menu matches &ldquo;{query}&rdquo;. CIT site search can look at
                  the whole site.
                </li>
              )}
              {results.map((page, index) => (
                <li key={`${page.part}-${page.href}`} role="option" aria-selected={index === active}>
                  <a
                    href={page.href}
                    onMouseEnter={() => setActive(index)}
                    className={`flex items-center justify-between gap-4 rounded-[10px] px-3 py-2.5 text-[15px] ${
                      index === active ? "bg-maroon text-white" : "hover:bg-ink/5"
                    }`}
                  >
                    <span>{page.label}</span>
                    <span
                      className={`shrink-0 text-[11px] uppercase tracking-[0.09em] ${
                        index === active ? "text-white/70" : "text-ink/40"
                      }`}
                    >
                      {page.part}
                    </span>
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={`https://calvin.ac.id/?s=${encodeURIComponent(query)}`}
                  className="mt-1 flex items-center justify-between gap-4 rounded-[10px] px-3 py-2.5 text-[14px] font-medium hover:bg-ink/5"
                >
                  Search calvin.ac.id
                  <span className="text-[11px] uppercase tracking-[0.09em] text-ink/40">Site search</span>
                </a>
              </li>
            </ul>

            <p className="px-5 pb-3.5 pt-1 text-[12px] text-ink/40">
              {results.length} page{results.length === 1 ? "" : "s"}
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
