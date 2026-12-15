import Image from "next/image";
import { lifeLinks } from "@/data/editorial";
import { Reveal } from "../Lazy";
import { Shell } from "../Chrome";
import { ArrowRight } from "../Icons";

export function Life() {
  return (
    <section id="life" className="bg-paper pb-[clamp(56px,7vw,108px)]">
      <div className="relative isolate overflow-hidden">
        <div className="relative h-[clamp(380px,52vw,560px)]">
          <Image
            src="/photos/life/life-at-calvin.jpg"
            alt="Students together on the CIT campus."
            fill
            sizes="100vw"
            className="object-cover object-[50%_40%]"
          />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(16,17,20,0.18)_0%,rgba(16,17,20,0.82)_100%)]" />
        </div>
        <Shell className="absolute inset-x-0 bottom-0 pb-10 text-white">
          <p className="font-narrow text-[clamp(20px,2vw,26px)] font-bold uppercase tracking-[0.1em] text-gold">Life here</p>
          <h2 className="mt-3 max-w-[20ch] text-[clamp(34px,4.4vw,64px)] font-semibold leading-[1.02] tracking-[-0.04em]">
            Campus life forms part of the education.
          </h2>
          <p className="mt-4 max-w-[58ch] text-[16px] leading-[1.6] text-white/80">
            The dormitory, dining hall, chapel and cultural centre share one campus. The dormitory
            is integral to the education and required for the first two semesters; both semesters
            are free.
          </p>
        </Shell>
      </div>

      <Shell>
        <div className="grid gap-4 pt-10 md:grid-cols-2 lg:grid-cols-4">
          {lifeLinks.map((link, index) => (
            <Reveal key={link.label} delay={index * 0.05}>
              <a
                href={link.href}
                className="group flex h-full flex-col gap-2 rounded-[14px] border border-line bg-paper p-5 transition-colors hover:border-maroon"
              >
                <span className="flex items-baseline justify-between gap-3">
                  <span className="text-[17px] font-semibold leading-tight">{link.label}</span>
                  <span aria-hidden="true" className="text-gold">
                    <ArrowRight className="size-[15px]" />
                  </span>
                </span>
                <span className="text-[14.5px] leading-[1.5] text-slate-ink">{link.note}</span>
              </a>
            </Reveal>
          ))}
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          {[
            { src: "/photos/dormitory-room.jpg", alt: "A student room in the CIT dormitory." },
            { src: "/photos/choir-aula.jpg", alt: "The CIT choir singing in the aula." },
            { src: "/photos/dining-hall.jpg", alt: "Students at a meal in the dining hall." },
          ].map((photo) => (
            <div
              key={photo.src}
              className="relative aspect-[4/3] overflow-hidden rounded-[12px] bg-paper-2"
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(min-width: 640px) 30vw, 92vw"
                className="object-cover"
              />
            </div>
          ))}
        </div>
      </Shell>
    </section>
  );
}
