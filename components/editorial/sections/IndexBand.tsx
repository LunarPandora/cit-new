import { contents } from "@/data/editorial";
import { Reveal } from "../Lazy";
import { Shell } from "../Chrome";

const figures = [
  { figure: "88.8%", label: "of CIT graduates are employed within six months", note: "Classes of 2023 to 2025." },
  { figure: "Rp24.75bn", label: "in industry research grants", note: "Held by the Calvin Research Center." },
  { figure: "Rp12bn", label: "committed to scholarships", note: "Over four years, with Rp3bn for each cohort." },
];

export function IndexBand() {
  return (
    <section id="introduction" className="bg-paper-2 py-[clamp(44px,5.4vw,76px)]">
      <Shell>
        <div className="grid gap-8 border-b border-line pb-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
          <p className="font-narrow text-[clamp(20px,2vw,26px)] font-bold uppercase tracking-[0.1em] text-maroon">
            The institution
          </p>
          <div className="grid max-w-[64ch] gap-4 text-[16.5px] leading-[1.62] text-slate-ink">
            <p>
              Calvin Institute of Technology is located at Menara Calvin in the RMCI complex,
              Kemayoran, Jakarta. The institution is planning a new 4.4-hectare campus in BSD,
              Tangerang Selatan.
            </p>
            <p>
              Teaching brings technology and business together through the Reformed Liberal Arts
              Curriculum. Research forms part of the academic experience from the first semester.
            </p>
          </div>
        </div>

        <dl className="grid gap-x-8 gap-y-6 border-b border-line py-8 sm:grid-cols-3">
          {figures.map((row, index) => (
            <Reveal key={row.figure} delay={index * 0.06}>
              <div className="flex h-full flex-col gap-1.5 border-line sm:border-l sm:pl-6 sm:first:border-l-0 sm:first:pl-0">
                <dt className="text-[clamp(30px,3.2vw,44px)] font-semibold leading-none tracking-[-0.03em] text-maroon">
                  {row.figure}
                </dt>
                <dd className="max-w-[26ch] text-[15px] leading-[1.45] text-ink">{row.label}</dd>
                <dd className="text-[13.5px] leading-[1.5] text-slate-ink">{row.note}</dd>
              </div>
            </Reveal>
          ))}
        </dl>

        <div className="mt-12">
          <p className="text-[clamp(19px,1.7vw,22px)] font-bold leading-tight text-maroon">
            Contents
          </p>
          <ol className="mt-5 grid gap-x-[clamp(28px,4vw,64px)] sm:grid-cols-2">
            {contents.map((item, index) => (
              <li key={item.id} className="border-t border-line [&:nth-last-child(-n+2)]:border-b">
                <a
                  href={`#${item.id}`}
                  className="group flex min-h-16 items-center gap-[clamp(16px,2vw,28px)] py-[clamp(16px,1.8vw,24px)] text-[clamp(18px,1.7vw,23px)] font-medium leading-tight text-ink transition-colors hover:text-maroon"
                >
                  <span className="w-6 shrink-0 font-narrow text-[14px] font-bold tracking-[0.1em] text-maroon">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {item.label}
                </a>
              </li>
            ))}
          </ol>
        </div>
      </Shell>
    </section>
  );
}
