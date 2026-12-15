import Image from "next/image";
import { beliefs, convictions } from "@/data/editorial";
import { Reveal } from "../Lazy";
import { Chapter, ArrowLink } from "../Chrome";
import { ArrowRight } from "../Icons";

export function Belief() {
  return (
    <Chapter
      id="belief"
      label="What CIT holds to"
      title="God's People for God's Glory"
      intro="Two documents sit under every programme: the confession, and the curriculum that carries it."
    >
      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {beliefs.map((item, index) => (
          <Reveal key={item.label} delay={index * 0.08}>
            <a
              href={item.href}
              className="group flex h-full flex-col overflow-hidden rounded-[14px] border border-line bg-paper transition-colors hover:border-maroon"
            >
              <div className="relative aspect-[16/9] overflow-hidden">
                <Image
                  src={item.image}
                  alt=""
                  fill
                  sizes="(min-width: 768px) 46vw, 92vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div className="flex flex-1 flex-col gap-1.5 p-5">
                <h3 className="text-[19px] font-semibold leading-tight tracking-[-0.01em]">
                  {item.label}
                </h3>
                <p className="text-[15px] leading-[1.5] text-slate-ink">{item.note}</p>
                <span className="mt-auto pt-3 text-gold" aria-hidden="true">
                  <ArrowRight className="size-4" />
                </span>
              </div>
            </a>
          </Reveal>
        ))}
      </div>

      <div className="mt-14 grid gap-x-10 gap-y-8 border-t border-line pt-10 sm:grid-cols-2 lg:grid-cols-4">
        {convictions.map((item, index) => (
          <Reveal key={item.title} delay={index * 0.05}>
            <div className="flex h-full flex-col gap-2">
              <h3 className="text-[19px] font-semibold leading-tight text-maroon">{item.title}</h3>
              <p className="text-[15px] leading-[1.55] text-slate-ink">{item.body}</p>
            </div>
          </Reveal>
        ))}
      </div>

      <div className="mt-8">
        <ArrowLink href="https://calvin.ac.id/statement-of-faith/">Read the confession</ArrowLink>
      </div>
    </Chapter>
  );
}
