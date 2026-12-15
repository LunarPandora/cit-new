import Image from "next/image";
import { ArrowLink, Chapter } from "../Chrome";
import { Reveal } from "../Lazy";

const figures = [
  { figure: "4.4 ha", note: "the site in BSD, Tangerang Selatan" },
  { figure: "3,000", note: "people in the hall" },
  { figure: "3,000", note: "students in the dormitory" },
  { figure: "1,200", note: "seats in the opera house" },
  { figure: "100,000", note: "books in the library" },
];

export function Future() {
  return (
    <Chapter
      id="future"
      label="The future campus"
      title="A new campus is being built in BSD."
      tone="paper2"
      intro="The campus will sit on 4.4 hectares in BSD, Tangerang Selatan, with teaching and research laboratories."
    >
      <Reveal className="mt-10">
        <div className="relative aspect-[16/9] overflow-hidden rounded-[16px] bg-paper">
          <Image
            src="/photos/bsd-render.jpg"
            alt="A render of the planned CIT campus in BSD, seen across the water."
            fill
            sizes="100vw"
            className="object-cover"
          />
        </div>
      </Reveal>

      <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,7fr)_minmax(0,4fr)] lg:items-start lg:gap-16">
        <div>
          <p className="max-w-[56ch] text-[16px] leading-[1.6] text-slate-ink">
            Stephen Tong led a review and a prayer on the land on 21 August 2020. The design changed
            more than 100 times before the model was fixed.
          </p>
          <div className="mt-6 flex flex-wrap gap-x-8 gap-y-2">
            <ArrowLink href="https://bsd.calvin.ac.id/">The campus site</ArrowLink>
            <ArrowLink href="https://bsd.calvin.ac.id/pembangunan/">Construction progress</ArrowLink>
            <ArrowLink href="https://bsd.calvin.ac.id/galeri/">Campus gallery</ArrowLink>
          </div>
        </div>
        <dl className="grid grid-cols-2 gap-x-6 gap-y-6">
          {figures.map((row) => (
            <div key={row.note}>
              <dt className="text-[clamp(24px,2.4vw,32px)] font-semibold leading-none tracking-[-0.03em] text-maroon">
                {row.figure}
              </dt>
              <dd className="mt-1.5 text-[13.5px] leading-[1.45] text-slate-ink">{row.note}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        <div className="relative aspect-[4/3] overflow-hidden rounded-[12px]">
          <Image
            src="/photos/groundbreaking-speech.jpg"
            alt="Stephen Tong speaking at the groundbreaking in BSD."
            fill
            sizes="(min-width: 640px) 46vw, 92vw"
            className="object-cover"
          />
        </div>
        <div className="relative aspect-[4/3] overflow-hidden rounded-[12px]">
          <Image
            src="/photos/groundbreaking-bsd.jpg"
            alt="A crowd praying on the land in BSD."
            fill
            sizes="(min-width: 640px) 46vw, 92vw"
            className="object-cover"
          />
        </div>
      </div>
    </Chapter>
  );
}
