import Image from "next/image";
import { voices } from "@/data/editorial";
import { Reveal } from "../Lazy";
import { Chapter } from "../Chrome";

export function Voices() {
  return (
    <Chapter
      id="voices"
      label="What graduates say"
      title="Two graduates, and where their studies led."
      tone="black"
    >
      <div className="mt-12 grid gap-5">
        {voices.map((voice, index) => (
          <Reveal key={voice.name} delay={index * 0.08}>
            <figure className="grid gap-6 border border-white/14 p-[clamp(20px,2.6vw,40px)] sm:grid-cols-[auto_minmax(0,1fr)] sm:gap-x-[clamp(24px,3vw,48px)]">
              <div className="relative size-[clamp(148px,18vw,272px)] shrink-0 overflow-hidden rounded-full ring-1 ring-gold/60">
                <Image
                  src={voice.image}
                  alt={`Portrait of ${voice.name}.`}
                  fill
                  sizes="(min-width: 1024px) 272px, 40vw"
                  className="object-cover"
                />
              </div>
              <div className="flex flex-col justify-center">
                <blockquote className="text-[clamp(16.5px,1.4vw,21px)] leading-[1.6] text-white/85">
                  &ldquo;{voice.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-6 text-[15px] leading-[1.5]">
                  <span className="font-semibold text-white">{voice.name}</span>
                  <span className="mt-1 block text-white/55">{voice.role}</span>
                </figcaption>
              </div>
            </figure>
          </Reveal>
        ))}
      </div>
    </Chapter>
  );
}
