"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { navParts } from "@/data/editorial";
import { ArrowRight } from "./Icons";

export function Menu({
  open,
  onClose,
  onSearch,
}: {
  open: boolean;
  onClose: () => void;
  onSearch: () => void;
}) {
  const [active, setActive] = useState(navParts[0].key);
  const reduce = useReducedMotion();
  const part = navParts.find((item) => item.key === active) ?? navParts[0];

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          id="editorial-menu"
          role="dialog"
          aria-modal="true"
          aria-label="The six parts of the institute"
          className="fixed inset-0 z-[80] overflow-y-auto bg-maroon-ink text-white"
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2, ease: "easeOut" }}
        >
          <div className="mx-auto w-full max-w-[1280px] px-[clamp(20px,4vw,48px)] pb-16 pt-[clamp(96px,12vh,140px)]">
            <div className="mb-8 flex items-center justify-between gap-6">
              <p className="text-[15px] uppercase tracking-[0.14em] text-gold">The six parts</p>
              <button
                type="button"
                onClick={onClose}
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/30 px-4 text-[14px] hover:border-gold hover:text-gold"
              >
                Close <span aria-hidden="true">✕</span>
              </button>
            </div>

            <div className="grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
              <ul className="grid gap-1">
                {navParts.map((item, index) => {
                  const on = item.key === active;
                  return (
                    <motion.li
                      key={item.key}
                      initial={reduce ? false : { opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.03 * index, duration: 0.35 }}
                    >
                      <button
                        type="button"
                        onClick={() => setActive(item.key)}
                        aria-current={on ? "true" : undefined}
                        className={`flex w-full items-center justify-between gap-4 border-b border-white/16 py-4 text-left text-[clamp(26px,3.6vw,44px)] font-medium leading-tight tracking-[-0.03em] transition-colors ${
                          on ? "text-gold" : "text-white/80 hover:text-white"
                        }`}
                      >
                        {item.name}
                        <span className={on ? "text-gold" : "text-white/30"}>
                          <ArrowRight className="size-4" />
                        </span>
                      </button>
                    </motion.li>
                  );
                })}
              </ul>

              <div className="min-h-[380px] border-white/16 lg:border-l lg:pl-12">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={part.key}
                    initial={reduce ? false : { opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <h3 className="text-[clamp(24px,2.6vw,32px)] font-semibold tracking-[-0.02em]">
                      {part.name}
                    </h3>
                    <p className="mt-2 max-w-[46ch] text-[15.5px] leading-[1.55] text-white/70">
                      {part.line}
                    </p>

                    <ul className="mt-6 grid gap-1">
                      {part.links.map((link) => (
                        <li key={link.href}>
                          <a
                            href={link.href}
                            className="flex min-h-12 items-center justify-between gap-4 border-b border-white/12 text-[17px] hover:text-gold"
                          >
                            {link.label}
                            <span className="text-gold">
                              <ArrowRight className="size-[15px]" />
                            </span>
                          </a>
                        </li>
                      ))}
                    </ul>

                    <a
                      href={part.open.href}
                      className="mt-6 inline-flex min-h-11 items-center gap-2 border-b-2 border-gold pb-1 text-[17px] font-semibold hover:text-gold"
                    >
                      Open {part.open.label} <ArrowRight className="size-[17px]" />
                    </a>

                    <div className="mt-8 border-t border-white/16 pt-5">
                      <p className="text-[15px] text-white/60">Also from here</p>
                      <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
                        {part.also.map((key) => {
                          const other = navParts.find((item) => item.key === key);
                          if (!other) return null;
                          return (
                            <button
                              key={key}
                              type="button"
                              onClick={() => setActive(key)}
                              className="min-h-10 text-[15px] text-white/80 underline decoration-gold/50 underline-offset-4 hover:text-white"
                            >
                              {other.name}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            <div className="mt-10 flex flex-wrap gap-x-8 gap-y-2 border-t border-white/16 pt-6 text-[15px]">
              <button type="button" onClick={onSearch} className="hover:text-gold">Find a page</button>
              <a href="https://calvin.ac.id/?s=" className="hover:text-gold">Site search</a>
              <button type="button" onClick={onClose} className="hover:text-gold">Back to the page</button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
