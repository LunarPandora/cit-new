import Image from "next/image";
import { Shell } from "../Chrome";
import { ArrowRight } from "../Icons";

const fade = "linear-gradient(180deg, #000 84%, transparent 100%)";

export function Scholarship() {
  return (
    <section className="relative overflow-hidden bg-maroon text-white">
      <Shell className="relative py-[clamp(56px,7vw,108px)] lg:min-h-[clamp(520px,44vw,700px)] lg:flex lg:items-center">
        <div className="md:grid md:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)] md:items-center md:gap-[clamp(24px,4vw,64px)]">
          <div>
            <p className="font-narrow text-[clamp(17px,1.3vw,20px)] font-bold uppercase tracking-[0.18em] text-gold">
              The scholarship
            </p>
            <blockquote className="mt-5 max-w-[15em] text-[clamp(30px,4.6vw,68px)] font-semibold leading-[1.1] tracking-[-0.035em] lg:mt-6">
              &ldquo;Yang memiliki{" "}
              <span className="text-gold">kemampuan belajar,</span> harus
              mendapat <span className="text-gold">kesempatan belajar.</span>
              &rdquo;
            </blockquote>
            <figcaption className="mt-6 text-[17px] leading-[1.5] lg:mt-9">
              <span className="font-semibold">Pdt. David Tong, Ph.D.</span>
              <span className="mt-1 block italic text-white/60">
                Rector of Calvin Institute of Technology
              </span>
            </figcaption>
            <a
              href="https://calvin.ac.id/beasiswa/"
              className="mt-6 inline-flex min-h-11 items-center gap-2.5 border-b border-white/45 pb-0.5 text-[17px] font-semibold hover:border-gold hover:text-gold lg:mt-9"
            >
              Read the scholarship page <ArrowRight className="size-[17px]" />
            </a>
          </div>

          {/* Tablet and desktop: the portrait sits beside the words, its feet fading out. */}
          <div
            className="relative mx-auto hidden aspect-[1280/992] w-full max-w-[330px] md:block md:max-w-[360px] lg:max-w-[420px]"
            style={{ maskImage: fade, WebkitMaskImage: fade }}
          >
            <Image
              src="/photos/david-tong.png"
              alt="Pdt. David Tong, Ph.D., rector of Calvin Institute of Technology."
              fill
              sizes="(max-width: 1023px) 34vw, 420px"
              className="object-contain object-bottom"
            />
          </div>

          {/* Phone: the portrait sits on the bottom edge of the band. */}
          <div className="relative -mb-[clamp(56px,7vw,108px)] mx-auto mt-8 aspect-[1280/992] w-full max-w-[320px] md:hidden">
            <Image
              src="/photos/david-tong.png"
              alt="Pdt. David Tong, Ph.D., rector of Calvin Institute of Technology."
              fill
              sizes="90vw"
              className="object-contain object-bottom"
            />
          </div>
        </div>
      </Shell>
    </section>
  );
}
