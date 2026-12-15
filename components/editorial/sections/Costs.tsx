"use client";

import { useMemo, useState } from "react";
import { ArrowRight } from "../Icons";
import {
  calculatorProgrammes,
  costConstants,
  priceTable,
  tuitionPrices,
} from "@/data/editorial";
import { Shell } from "../Chrome";

const nf = new Intl.NumberFormat("id-ID");
const rp = (value: number) => `Rp${nf.format(Math.round(value))}`;

const schoolNames = {
  se: "Science and Engineering",
  bmh: "Business, Management and Humanities",
} as const;

const costLinks = [
  { label: "Tuition Fee", href: "https://calvin.ac.id/tuition-fee/" },
  { label: "Scholarship", href: "https://calvin.ac.id/beasiswa/" },
  { label: "Admissions FAQ", href: "https://calvin.ac.id/faq/" },
];

export function Costs() {
  const [programme, setProgramme] = useState(0);
  const [grade, setGrade] = useState(1);
  const [credits, setCredits] = useState(costConstants.creditsIncluded);
  const [year, setYear] = useState<1 | 2>(1);
  const [dormitory, setDormitory] = useState(true);

  const school = calculatorProgrammes[programme].school;
  const estimate = useMemo(() => {
    const tuition = tuitionPrices[school][grade - 1];
    const extraPerSemester = Math.max(0, credits - costConstants.creditsIncluded) * costConstants.creditPrice;
    const extraYear = extraPerSemester * 2;
    const orientation = year === 1 ? costConstants.orientation : 0;
    const dorm = year === 1 ? 0 : dormitory ? costConstants.dormitoryYear : 0;
    return {
      tuitionYear: tuition * 2,
      tuition,
      extraYear,
      extraPerSemester,
      orientation,
      dorm,
      total: tuition * 2 + extraYear + orientation + dorm,
    };
  }, [school, grade, credits, year, dormitory]);

  const rows = [
    {
      label: "Tuition, two semesters",
      note: `Grade ${grade}${grade === 7 ? " (regular)" : ""}, ${schoolNames[school]}`,
      value: rp(estimate.tuitionYear),
    },
    {
      label: "Extra credits",
      note: estimate.extraPerSemester > 0 ? `${credits} credits each semester` : "No extra credits",
      value: rp(estimate.extraYear),
    },
    {
      label: "Orientation, one time",
      note: year === 1 ? "Charged once, in the first year." : "Not charged",
      value: year === 1 ? rp(estimate.orientation) : "–",
    },
    {
      label: "Dormitory",
      note: year === 1 ? "The first two semesters are free." : "Rp18,120,000 for two semesters.",
      value: year === 1 ? "Free" : dormitory ? rp(estimate.dorm) : "Not included",
    },
  ];

  return (
    <>
      <section id="costs" className="bg-paper py-[clamp(56px,7vw,108px)] text-ink">
        <Shell>
          <p className="font-narrow text-[clamp(20px,2vw,26px)] font-bold uppercase tracking-[0.1em] text-maroon">
            What a year costs
          </p>
          <h2 className="mt-4 max-w-[22ch] text-[clamp(40px,6.2vw,100px)] font-semibold leading-[0.98] tracking-[-0.045em]">
            One published price each semester, set by scholarship grade.
          </h2>

          <div className="mt-14 grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-16">
            <div className="min-w-0">
              <p className="max-w-[32ch] text-[clamp(18px,1.5vw,24px)] leading-[1.45] text-slate-ink">
                CIT publishes one price each semester, and the scholarship grade sets it. A family
                can therefore see both the full price and the lowest published price before
                applying.
              </p>
              <p className="mt-7 max-w-[42ch] text-[clamp(16px,1.2vw,19px)] leading-[1.6] text-slate-ink">
                Up to 20 credits each semester are included in the price. Each extra credit costs
                Rp470,000, and a one-time orientation fee of Rp4,500,000 applies. These figures are
                for the academic year 2026/2027, as printed in the{" "}
                <a
                  href="https://calvin.ac.id/wp-content/uploads/2025/08/PMB-CIT-20267.pdf"
                  className="underline decoration-gold underline-offset-4 hover:text-maroon"
                >
                  2026/2027 brochure
                </a>
                .
              </p>

              <div className="mt-10 grid gap-3">
                {costLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    className="group flex min-h-16 items-center justify-between gap-4 border border-line bg-paper-2/40 px-6 py-4 text-[17px] font-medium transition-colors hover:border-maroon hover:text-maroon"
                  >
                    {link.label}
                    <span className="grid size-9 shrink-0 place-items-center rounded-full border border-gold/60 text-gold transition-colors group-hover:border-maroon group-hover:text-maroon">
                      <ArrowRight className="size-4" />
                    </span>
                  </a>
                ))}
              </div>
            </div>

            {/* The published table. */}
            <div className="min-w-0 border border-line bg-paper-2/40">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[520px] border-collapse text-left">
                  <caption className="px-6 pb-4 pt-5 text-left text-[15px] font-semibold text-ink">
                    Price each semester
                  </caption>
                  <thead>
                    <tr className="border-t border-line">
                      <th
                        scope="col"
                        className="px-6 py-3 text-[15px] font-medium leading-snug text-slate-ink"
                      >
                        Scholarship grade
                      </th>
                      {priceTable.rows.map((row) => (
                        <th
                          key={row.school}
                          scope="col"
                          className="px-6 py-3 text-right text-[15px] font-medium leading-snug text-slate-ink"
                        >
                          {row.school}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {priceTable.grades.map((gradeLabel, index) => (
                      <tr key={gradeLabel} className="border-t border-line">
                        <th scope="row" className="px-6 py-[clamp(16px,1.8vw,26px)] text-[17px] font-medium">
                          {gradeLabel}
                        </th>
                        {priceTable.rows.map((row) => (
                          <td
                            key={row.school}
                            className="px-6 py-[clamp(16px,1.8vw,26px)] text-right text-[17px] font-medium"
                          >
                            {row.prices[index]}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="border-t border-line px-6 py-5 text-[15px] leading-[1.55] text-slate-ink">
                <span className="font-semibold text-ink">Dormitory</span> The dormitory costs
                Rp18,120,000 for two semesters, with 100 meals a year, water, electricity and
                internet. The first two semesters are free.
              </p>
            </div>
          </div>
        </Shell>
      </section>

      {/* The calculator. */}
      <section className="bg-paper pb-[clamp(24px,2.6vw,36px)]">
        <Shell>
          <div className="grid gap-8 rounded-[16px] border border-line bg-paper-2 p-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-12 lg:p-8">
            <form className="grid min-w-0 content-start gap-5" aria-label="Cost estimate">
              <div>
                <h3 className="text-[22px] font-semibold leading-tight">Work out your year</h3>
                <p className="mt-2 text-[15px] leading-[1.55] text-slate-ink">
                  Choose a programme, a scholarship grade and a credit load. The estimate adds up
                  tuition, extra credits, the orientation fee and the dormitory.
                </p>
              </div>

              <label className="grid gap-1.5 text-[14px] font-medium">
                Programme
                <select
                  value={programme}
                  onChange={(event) => setProgramme(Number(event.target.value))}
                  className="min-h-11 w-full min-w-0 rounded-[8px] border border-line bg-paper px-3 text-[15px]"
                >
                  {calculatorProgrammes.map((item, index) => (
                    <option key={item.label} value={index}>
                      {item.label}
                    </option>
                  ))}
                </select>
              </label>

              <label className="grid gap-1.5 text-[14px] font-medium">
                Scholarship grade
                <select
                  value={grade}
                  onChange={(event) => setGrade(Number(event.target.value))}
                  className="min-h-11 w-full min-w-0 rounded-[8px] border border-line bg-paper px-3 text-[15px]"
                >
                  {[1, 2, 3, 4, 5, 6, 7].map((value) => (
                    <option key={value} value={value}>
                      Grade {value}
                      {value === 7 ? " (regular)" : ""}
                    </option>
                  ))}
                </select>
              </label>

              <label className="grid gap-1.5 text-[14px] font-medium">
                Credits each semester: <span className="text-maroon">{credits}</span>
                <input
                  type="range"
                  min={costConstants.creditsIncluded}
                  max={24}
                  value={credits}
                  onChange={(event) => setCredits(Number(event.target.value))}
                  className="accent-maroon"
                />
                <span className="text-[13.5px] font-normal text-slate-ink">
                  {estimate.extraPerSemester > 0
                    ? `${rp(estimate.extraPerSemester)} each semester for the extra ${
                        credits - costConstants.creditsIncluded
                      } credit${credits - costConstants.creditsIncluded === 1 ? "" : "s"}.`
                    : `All ${costConstants.creditsIncluded} included credits or fewer.`}
                </span>
              </label>

              <fieldset className="grid gap-2">
                <legend className="mb-1 text-[14px] font-medium">Which year</legend>
                {([1, 2] as const).map((value) => (
                  <label key={value} className="flex items-center gap-2 text-[15px]">
                    <input
                      type="radio"
                      name="year"
                      checked={year === value}
                      onChange={() => setYear(value)}
                      className="accent-maroon"
                    />
                    {value === 1 ? "First year" : "Second year and later"}
                  </label>
                ))}
              </fieldset>

              <label
                className={`flex items-start gap-2 text-[15px] ${year === 1 ? "opacity-55" : ""}`}
              >
                <input
                  type="checkbox"
                  checked={year === 1 ? true : dormitory}
                  disabled={year === 1}
                  onChange={(event) => setDormitory(event.target.checked)}
                  className="mt-1 accent-maroon"
                />
                <span>
                  Dormitory
                  <span className="mt-0.5 block text-[13.5px] text-slate-ink">
                    {year === 1 ? "The first two semesters are free." : "Rp18,120,000 for two semesters."}
                  </span>
                </span>
              </label>
            </form>

            <div className="flex min-w-0 flex-col justify-center rounded-[12px] bg-paper p-6">
              <p className="text-[13.5px] uppercase tracking-[0.12em] text-slate-ink">
                {year === 1 ? "First year, two semesters" : "One later year, two semesters"}
              </p>
              <p className="mt-2 text-[clamp(34px,4vw,52px)] font-semibold leading-none tracking-[-0.04em] text-maroon">
                {rp(estimate.total)}
              </p>
              <dl className="mt-6 grid gap-3 border-t border-line pt-5 text-[14.5px]">
                {rows.map((row) => (
                  <div key={row.label} className="flex items-baseline justify-between gap-4">
                    <dt>
                      {row.label}
                      <span className="mt-0.5 block text-[13px] text-slate-ink">{row.note}</span>
                    </dt>
                    <dd className="shrink-0 font-medium">{row.value}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-5 text-[13px] leading-[1.5] text-slate-ink">
                This is an estimate for the academic year 2026/2027. The prices are CIT&rsquo;s
                published prices from the tuition page and the 2026/2027 brochure.
              </p>
            </div>
          </div>
        </Shell>
      </section>

      <div className="bg-paper pb-[clamp(56px,7vw,108px)]">
        <Shell>
          <div className="grid gap-4 rounded-[16px] border border-line bg-paper-2 p-6 sm:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] sm:items-center lg:p-8">
            <div>
              <p className="font-narrow text-[clamp(20px,2vw,26px)] font-bold uppercase tracking-[0.1em] text-maroon">
                Applying, costs and visits
              </p>
              <p className="mt-2 max-w-[34ch] text-[15px] leading-[1.55] text-slate-ink">
                The Admissions Center answers questions about programmes, costs, visits and
                documents.
              </p>
            </div>
            <div className="grid gap-x-8 gap-y-1 sm:grid-cols-2 lg:grid-cols-3">
              {[
                { label: "Tuition Fee", href: "https://calvin.ac.id/tuition-fee/" },
                { label: "Scholarship", href: "https://calvin.ac.id/beasiswa/" },
                { label: "How to Apply", href: "https://calvin.ac.id/how-to-apply/" },
                { label: "Schedule a Visit", href: "https://cit.to/calvinvisit" },
                { label: "Contact Us", href: "https://cit.to/askcalvin" },
              ].map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="flex min-h-11 items-center justify-between gap-3 border-b border-line text-[15px] hover:text-maroon"
                >
                  {link.label}
                  <span aria-hidden="true" className="text-gold">
                    <ArrowRight className="size-[15px]" />
                  </span>
                </a>
              ))}
            </div>
          </div>
        </Shell>
      </div>
    </>
  );
}
