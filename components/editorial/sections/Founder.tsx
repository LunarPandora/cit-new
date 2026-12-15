import Image from "next/image";
import { Shell } from "../Chrome";

const fade = "linear-gradient(180deg, #000 84%, transparent 100%)";

export function Founder() {
  return (
    <section className="relative overflow-hidden bg-[#101114] text-white">
      <Shell className="relative py-[clamp(56px,6vw,88px)] lg:min-h-[clamp(440px,34vw,540px)] lg:flex lg:items-center">
        <div className="md:grid md:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] md:items-center md:gap-[clamp(24px,4vw,64px)]">
          <div>
            <p className="font-narrow text-[clamp(20px,1.75vw,28px)] font-bold uppercase tracking-[0.12em] text-gold">
              The founder
            </p>
            <blockquote className="mt-5 max-w-[14.3em] text-[clamp(28px,4vw,56px)] font-medium leading-[1.16] tracking-[-0.03em]">
              &ldquo;God&rsquo;s revelation tells us that these two,{" "}
              <span className="text-gold">wisdom and righteousness,</span> are
              not to be separated.&rdquo;
            </blockquote>
            <figcaption className="mt-6 text-[clamp(16px,1.35vw,21px)] leading-[1.5] lg:mt-8">
              <span className="font-semibold">
                Rev. Dr. (H.C.) Stephen Tong
              </span>
              <span className="mt-1 block text-white/60">
                Founder, Calvin Institute of Technology
              </span>
            </figcaption>
          </div>

          {/* Tablet and desktop: the portrait sits beside the words, its feet fading out. */}
          <div
            className="relative mx-auto hidden aspect-[956/683] w-full max-w-[340px] md:block md:max-w-[380px] lg:max-w-[440px]"
            style={{ maskImage: fade, WebkitMaskImage: fade }}
          >
            <Image
              src="/photos/stephen-tong.png"
              alt="Rev. Dr. (H.C.) Stephen Tong, founder of Calvin Institute of Technology."
              fill
              sizes="(max-width: 1023px) 40vw, 440px"
              className="object-contain object-bottom"
            />
          </div>

          {/* Phone: the portrait sits under the words, close to the attribution. */}
          <div
            className="relative mx-auto mt-8 aspect-[956/683] w-full max-w-[300px] md:hidden"
            style={{ maskImage: fade, WebkitMaskImage: fade }}
          >
            <Image
              src="/photos/stephen-tong.png"
              alt="Rev. Dr. (H.C.) Stephen Tong, founder of Calvin Institute of Technology."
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
