import Image from "next/image";
import { learningFigures, learningLinks, schools } from "@/data/editorial";
import { Reveal } from "../Lazy";
import { Chapter, Shell } from "../Chrome";
import { ArrowRight } from "../Icons";

export function Learning() {
  return (
    <Chapter
      id="learning"
      label="How learning works"
      title="One curriculum holds the disciplines together."
      intro="Every programme shares one curriculum of 39 credits, about 27% of a degree. It has four parts: worldview formation, basic competences, society and culture, and conceptual thinking."
    >
      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {learningLinks.map((link, index) => (
          <Reveal key={link.label} delay={index * 0.06}>
            <a
              href={link.href}
              className="group flex h-full items-start justify-between gap-5 rounded-[16px] border border-line bg-paper p-[clamp(20px,2vw,30px)] transition-colors hover:border-maroon"
            >
              <span className="flex flex-col gap-2">
                <span className="text-[clamp(19px,1.7vw,24px)] font-semibold leading-[1.2] tracking-[-0.01em]">
                  {link.label}
                </span>
                <span className="text-[clamp(15px,1.2vw,17px)] leading-[1.5] text-slate-ink">
                  {link.note}
                </span>
              </span>
              <span
                aria-hidden="true"
                className="grid size-10 shrink-0 place-items-center rounded-full border border-gold/70 text-gold"
              >
                <ArrowRight className="size-[17px]" />
              </span>
            </a>
          </Reveal>
        ))}
      </div>

      <dl className="mt-12 grid gap-x-8 gap-y-8 border-t border-line pt-10 sm:grid-cols-2 lg:grid-cols-4">
        {learningFigures.map((row, index) => (
          <Reveal key={row.figure} delay={index * 0.05}>
            <div className="flex h-full flex-col gap-2">
              <dt className="text-[clamp(26px,2.6vw,34px)] font-semibold leading-none tracking-[-0.03em] text-maroon">
                {row.figure}
              </dt>
              <dd className="text-[15px] font-medium leading-[1.4]">{row.label}</dd>
              <dd className="text-[14px] leading-[1.5] text-slate-ink">{row.note}</dd>
            </div>
          </Reveal>
        ))}
      </dl>
    </Chapter>
  );
}

/* The two schools and their ten programme pages. */
export function LearningProgrammes() {
  return (
    <div className="bg-paper pb-[clamp(56px,7vw,108px)]">
      <Shell>
        {schools.map((school) => (
          <div key={school.name} className="border-t border-line pt-8 first:border-t-0 first:pt-0 [&+&]:mt-12">
            <div className="mb-6 flex flex-wrap items-end justify-between gap-2">
              <h3 className="text-[clamp(22px,2.2vw,28px)] font-semibold tracking-[-0.02em]">
                {school.name}
              </h3>
              <p className="font-narrow text-[14px] uppercase tracking-[0.12em] text-slate-ink">
                {school.count}
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {school.programmes.map((programme, index) => (
                <Reveal key={programme.code} delay={index * 0.04}>
                  <a
                    href={programme.href}
                    className="group flex h-full flex-col overflow-hidden rounded-[14px] border border-line bg-paper transition-colors hover:border-maroon"
                  >
                    <div className="relative aspect-[16/10] overflow-hidden bg-paper-2">
                      <Image
                        src={programme.image}
                        alt=""
                        fill
                        sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 92vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </div>
                    <div className="flex flex-1 flex-col gap-2 p-[clamp(18px,1.7vw,24px)]">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <p className="font-narrow text-[13px] uppercase tracking-[0.12em] text-maroon">
                            {programme.code}
                          </p>
                          <h4 className="mt-1 text-[clamp(18px,1.5vw,21px)] font-semibold leading-[1.25] tracking-[-0.01em]">
                            {programme.name}
                          </h4>
                        </div>
                        <span
                          aria-hidden="true"
                          className="grid size-9 shrink-0 place-items-center rounded-full border border-gold/70 text-gold"
                        >
                          <ArrowRight className="size-4" />
                        </span>
                      </div>
                      <p className="text-[15px] leading-[1.55] text-slate-ink">
                        <span className="font-semibold text-ink">{programme.noteLabel}:</span>{" "}
                        {programme.note}
                      </p>
                    </div>
                  </a>
                </Reveal>
              ))}
            </div>
          </div>
        ))}
      </Shell>
    </div>
  );
}
