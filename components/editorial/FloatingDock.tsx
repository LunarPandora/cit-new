"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

const actions = [
  {
    label: "Apply Now",
    href: "https://apply.calvin.ac.id/",
    path: (
      <>
        <path d="M12 3v11m0 0 4-4m-4 4-4-4" />
        <path d="M5 15v4a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-4" />
      </>
    ),
  },
  {
    label: "Visit Calvin",
    href: "https://cit.to/calvinvisit",
    path: (
      <>
        <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
        <circle cx="12" cy="10" r="2.5" />
      </>
    ),
  },
  {
    label: "Request Info",
    href: "https://cit.to/askcalvin",
    path: (
      <>
        <path d="M20 11.5a7.5 7.5 0 0 1-7.5 7.5H7l-3 2v-5.5a7.5 7.5 0 1 1 16-4Z" />
        <path d="M8 11h8m-8 3h5" />
      </>
    ),
  },
];

/* The floating admissions shortcuts. They wait below the hero, stand down over
   the footer, and close when the menu opens. */
export function FloatingDock({ hidden = false }: { hidden?: boolean }) {
  const [open, setOpen] = useState(false);
  const [pastHero, setPastHero] = useState(false);
  const [atFooter, setAtFooter] = useState(false);
  const dockRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const actionsRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setPastHero(window.scrollY > window.innerHeight * 0.85);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const footer = document.getElementById("site-footer");
    if (!footer) return;
    const observer = new IntersectionObserver(([entry]) => setAtFooter(entry.isIntersecting), {
      threshold: 0.05,
    });
    observer.observe(footer);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onDown = (event: PointerEvent) => {
      if (!dockRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      event.preventDefault();
      setOpen(false);
      toggleRef.current?.focus();
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  useEffect(() => {
    if (hidden) setOpen(false);
  }, [hidden]);

  const shown = pastHero && !atFooter && !hidden;

  return (
    <div
      ref={dockRef}
      className={`fixed bottom-[max(12px,calc(2vw+env(safe-area-inset-bottom,0px)))] right-[clamp(12px,2vw,28px)] z-[70] flex flex-col items-end gap-3 transition-opacity duration-200 ${
        shown ? "opacity-100" : "pointer-events-none opacity-0"
      }`}
      aria-hidden={!shown}
    >
      <AnimatePresence>
        {open && shown && (
          <motion.div
            ref={actionsRef}
            id="floating-actions"
            role="group"
            aria-label="Quick links"
            initial={reduce ? false : { opacity: 0, y: 10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget as Node)) setOpen(false);
            }}
            className="w-[min(264px,calc(100vw-24px))] rounded-[12px] border border-[rgba(122,112,96,0.28)] bg-[rgba(252,251,248,0.96)] p-[7px] shadow-[0_3px_8px_rgba(26,24,21,0.08),0_16px_36px_rgba(26,24,21,0.18)] backdrop-blur-md"
          >
            {actions.map((action) => (
              <a
                key={action.label}
                href={action.href}
                className="flex min-h-[50px] items-center gap-3 rounded-[8px] px-3 text-[14px] font-semibold leading-[1.2] text-ink transition-colors hover:bg-maroon/[0.07] hover:text-maroon"
              >
                <svg
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                  className="size-5 shrink-0 fill-none stroke-current stroke-[1.7] [stroke-linecap:round] [stroke-linejoin:round]"
                >
                  {action.path}
                </svg>
                {action.label}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <button
        ref={toggleRef}
        type="button"
        aria-expanded={open}
        aria-controls="floating-actions"
        aria-label={open ? "Close quick links" : "Open quick links"}
        onClick={() => setOpen((value) => !value)}
        onKeyDown={(event) => {
          if (event.key !== "ArrowDown" || open) return;
          event.preventDefault();
          setOpen(true);
          requestAnimationFrame(() => actionsRef.current?.querySelector("a")?.focus());
        }}
        className="relative grid size-[58px] place-items-center rounded-full border border-white/45 bg-maroon text-gold shadow-[0_3px_8px_rgba(26,24,21,0.16),0_12px_28px_rgba(26,24,21,0.2)] transition-transform hover:scale-[1.03] active:scale-100"
      >
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute -inset-1 rounded-full border border-maroon/40 ${
            open || reduce ? "opacity-0" : "animate-[dock-pulse_2.4s_ease-out_infinite]"
          }`}
        />
        <svg
          viewBox="0 0 24 24"
          aria-hidden="true"
          className={`size-6 fill-none stroke-current stroke-[1.8] transition-transform duration-200 [stroke-linecap:round] ${
            open ? "rotate-45" : ""
          }`}
        >
          <path d="M12 5v14M5 12h14" />
        </svg>
      </button>
    </div>
  );
}
