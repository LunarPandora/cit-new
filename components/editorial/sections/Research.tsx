"use client";

import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useState } from "react";
import { researchGroups } from "@/data/editorial";
import { Reveal } from "../Lazy";
import { Shell, ArrowLink } from "../Chrome";

/* The supplied marks are drawn in CIT red. A white mask lets them read on the photo. */
function Mark({ src, className = "" }: { src: string; className?: string }) {
  const mask = `url(${src}) center / contain no-repeat`;
  return (
    <span aria-hidden="true" className={`block bg-white ${className}`} style={{ mask, WebkitMask: mask }} />
  );
}

export function Research() {
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();

  return (
    <section id="research" className="bg-[#101114] py-[clamp(56px,7vw,108px)] text-white">
      <Shell>
        <div className="grid gap-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-end lg:gap-16">
          <div>
            <p className="font-narrow text-[clamp(20px,2vw,26px)] font-bold uppercase tracking-[0.1em] text-gold">
              Research and inquiry
            </p>
            <h2 className="mt-3 max-w-[16ch] text-[clamp(40px,5.4vw,88px)] font-semibold leading-[0.98] tracking-[-0.042em]">
              Technology for Shalom
            </h2>
          </div>
          <p className="max-w-[52ch] text-[17px] leading-[1.6] text-white/72">
            Research forms part of the academic experience from the first semester. The Calvin
            Research Center runs five interdisciplinary groups on frontier and advanced research,
            backed by Rp24.75bn in industry grants.
          </p>
        </div>

        <div className="mt-9 flex flex-wrap gap-x-8 gap-y-2">
          <ArrowLink href="https://crc.calvin.ac.id/" tone="light">
            Calvin Research Center
          </ArrowLink>
          <ArrowLink href="https://calvin.ac.id/faculty/" tone="light">
            Faculty
          </ArrowLink>
        </div>

        {/* Five groups as one row on a wide screen; tapping one widens it. */}
        <div className="mt-12 hidden gap-1 lg:flex lg:h-[470px]">
          {researchGroups.map((group, index) => {
            const open = active === index;
            return (
              <motion.article
                key={group.code}
                className="relative isolate min-w-0 overflow-hidden rounded-[12px] border border-white/12"
                animate={{ flexGrow: open ? 3.4 : 1 }}
                transition={{ duration: reduce ? 0 : 0.45, ease: [0.22, 0.7, 0.2, 1] }}
                style={{ flexBasis: 0 }}
              >
                <Image
                  src={group.image}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 40vw, 92vw"
                  className="object-cover"
                />
                <div
                  className={`absolute inset-0 ${
                    open
                      ? "bg-[linear-gradient(180deg,rgba(16,17,20,0.55)_0%,rgba(16,17,20,0.86)_58%,rgba(16,17,20,0.96)_100%)]"
                      : "bg-[linear-gradient(180deg,rgba(16,17,20,0.62)_0%,rgba(16,17,20,0.92)_100%)]"
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setActive(index)}
                  aria-expanded={open}
                  className="absolute inset-0 flex w-full flex-col justify-end p-5 text-left"
                >
                  <Mark src={group.mark} className="mb-auto size-7 opacity-90" />
                  <span className="font-narrow text-[13px] uppercase tracking-[0.14em] text-gold">
                    {group.code}
                  </span>
                  <span className="mt-1 text-[19px] font-semibold leading-tight tracking-[-0.015em]">
                    {group.name}
                  </span>
                  <AnimatePresence initial={false}>
                    {open && (
                      <motion.span
                        key="body"
                        initial={reduce ? false : { opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.28, ease: "easeOut" }}
                        className="block overflow-hidden text-[14.5px] leading-[1.55] text-white/80"
                      >
                        <span className="mt-2 block max-w-[38ch]">{group.body}</span>
                      </motion.span>
                    )}
                  </AnimatePresence>
                </button>
              </motion.article>
            );
          })}
        </div>

        {/* Narrow screens: the same five, stacked. */}
        <div className="mt-12 grid gap-3 lg:hidden">
          {researchGroups.map((group) => (
            <article
              key={group.code}
              className="relative isolate overflow-hidden rounded-[12px] border border-white/12 p-5"
            >
              <Image src={group.image} alt="" fill sizes="92vw" className="object-cover opacity-45" />
              <div className="absolute inset-0 bg-[#101114]/70" />
              <div className="relative">
                <Mark src={group.mark} className="size-[26px] opacity-90" />
                <p className="mt-3 font-narrow text-[13px] uppercase tracking-[0.14em] text-gold">
                  {group.code}
                </p>
                <h3 className="mt-1 text-[19px] font-semibold leading-tight">{group.name}</h3>
                <p className="mt-2 text-[14.5px] leading-[1.55] text-white/78">{group.body}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 grid gap-8 border-t border-white/16 pt-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-center lg:gap-16">
          <Reveal>
            <div>
              <p className="text-[clamp(38px,4.6vw,68px)] font-semibold leading-none tracking-[-0.04em]">
                Rp24.75bn
              </p>
              <p className="mt-2 text-[15px] text-white/70">in industry research grants</p>
            </div>
          </Reveal>
          <div className="grid gap-4 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] sm:items-center">
            <div>
              <p className="font-narrow text-[14px] uppercase tracking-[0.12em] text-gold">
                Student research
              </p>
              <p className="mt-2 text-[15px] leading-[1.6] text-white/78">
                Students join research from the first semester through the Student Research
                Fellowship. The fellowship offers a grant of up to Rp30m and expects publication in
                a national or international peer-reviewed journal.
              </p>
            </div>
            <div className="relative aspect-[16/10] overflow-hidden rounded-[12px]">
              <Image
                src="/photos/research-lab.jpg"
                alt="Students working together in a laboratory."
                fill
                sizes="(min-width: 1024px) 30vw, 92vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </Shell>
    </section>
  );
}
