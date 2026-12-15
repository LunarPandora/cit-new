"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
import { Shell } from "../Chrome";
import { ArrowRight, ArrowDown } from "../Icons";

/* One line of the hero, lifted and faded in on load. */
function Line({ children, delay }: { children: ReactNode; delay: number }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function Hero() {
  const reduce = useReducedMotion();

  return (
    <section className="relative isolate overflow-hidden bg-maroon-ink text-white">
      <motion.div
        className="absolute inset-0 -z-10"
        initial={reduce ? false : { opacity: 0, scale: 1.04 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
      >
        <Image
          src="/photos/students-forecourt.jpg"
          alt="Students on the forecourt at Menara Calvin."
          fill
          priority
          sizes="100vw"
          className="object-cover object-[50%_38%]"
        />
        {/* CIT maroon over the photograph, even from top to bottom. */}
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(58,2,3,0.52)_0%,rgba(58,2,3,0.6)_46%,rgba(58,2,3,0.88)_100%)]" />
      </motion.div>

      <Shell className="flex min-h-[clamp(620px,92svh,900px)] flex-col justify-end pb-[clamp(44px,6vw,80px)] pt-[clamp(190px,24vh,260px)]">
        <Line delay={0.05}>
          <p className="flex items-center gap-3.5 text-[clamp(17px,1.6vw,21px)] font-bold uppercase leading-[1.4] tracking-[0.1em] text-white">
            <span aria-hidden="true" className="h-px w-10 shrink-0 bg-gold" />
            Calvin Institute of Technology
          </p>
        </Line>

        <Line delay={0.16}>
          <h1 className="mt-6 max-w-[12em] text-[clamp(34px,4.85vw,78px)] font-semibold leading-[1.06] tracking-[-0.035em] [text-wrap:balance]">
            God&rsquo;s People for God&rsquo;s Glory — shaping a life every day.
          </h1>
        </Line>

        <Line delay={0.28}>
          <p className="mt-7 max-w-[46ch] text-[clamp(16px,1.25vw,20px)] leading-[1.6] text-white/85">
            Calvin Institute of Technology brings technology, business and the
            Reformed Liberal Arts tradition together in Kemayoran, Jakarta,
            pursuing academic excellence without compromising faith.
          </p>
        </Line>

        <Line delay={0.4}>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="https://apply.calvin.ac.id/"
              className="group inline-flex min-h-12 items-center gap-2 rounded-[10px] bg-gold px-6 text-[15px] font-semibold text-maroon-ink transition-colors hover:bg-[#ffc341]"
            >
              Apply
              <ArrowRight className="size-[17px] transition-transform group-hover:translate-x-0.5" />
            </a>
            <a
              href="https://calvin.ac.id/tuition-fee/"
              className="inline-flex min-h-12 items-center rounded-[10px] border border-white/55 px-6 text-[15px] font-medium text-white transition-colors hover:border-white hover:bg-white/10"
            >
              What a year costs
            </a>
            <a
              href="https://cit.to/calvinvisit"
              className="group inline-flex min-h-12 items-center gap-2 border-b border-gold pb-0.5 text-[15px] font-medium text-white transition-colors hover:text-gold"
            >
              Visit the campus{" "}
              <ArrowRight className="size-[17px] transition-transform group-hover:translate-x-0.5" />
            </a>
          </div>
        </Line>

        <Line delay={0.52}>
          <a
            href="#introduction"
            className="mt-10 inline-flex w-fit items-center gap-2 text-[14px] text-white/75 hover:text-white"
          >
            The introduction <ArrowDown className="size-4 text-gold" />
          </a>
        </Line>
      </Shell>
    </section>
  );
}
