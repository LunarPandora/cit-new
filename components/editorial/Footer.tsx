import Image from "next/image";
import { footerExplore, socialLinks } from "@/data/editorial";

export function Footer({ onSearch }: { onSearch: () => void }) {
  return (
    <footer id="site-footer" className="bg-maroon-ink text-white/72">
      <div className="mx-auto w-full max-w-[1280px] px-[clamp(20px,4vw,48px)] pb-7 pt-[clamp(52px,6vw,92px)]">
        <div className="border-b border-white/16 pb-[clamp(34px,4vw,54px)]">
          <blockquote className="max-w-[26ch] text-[clamp(29px,4vw,54px)] font-medium leading-[1.12] tracking-[-0.032em] text-paper">
            &ldquo;For the earth will be filled with the knowledge of the glory of the{" "}
            <span className="text-gold">LORD</span> as the waters cover the sea.&rdquo;
          </blockquote>
          <p className="mt-5 inline-flex items-center gap-3.5 text-[18px] font-semibold text-gold">
            <span aria-hidden="true" className="h-px w-[38px] bg-gold" />
            Habakkuk 2:14
          </p>
        </div>

        <div className="grid gap-9 py-[clamp(36px,4vw,54px)] sm:grid-cols-2 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.02fr)_minmax(0,1.52fr)_minmax(0,0.6fr)]">
          <div className="grid content-start gap-[18px]">
            <Image
              src="/brand/cit-logo-white.png"
              alt="Calvin Institute of Technology"
              width={3000}
              height={980}
              loading="lazy"
              className="h-auto w-[250px] max-sm:w-[212px]"
            />
            <address className="text-[15px] not-italic leading-[1.7] text-white/60">
              Menara Calvin Lt. 8, RMCI
              <br />
              Jl. Industri Blok B14 Kav. 1
              <br />
              Kemayoran, Jakarta Pusat
              <br />
              DKI Jakarta 10610, Indonesia
            </address>
          </div>

          <div>
            <h2 className="mb-4 text-[22px] font-semibold tracking-[-0.01em] text-gold">
              Admissions Center
            </h2>
            <ul className="grid gap-2.5 text-[15px]">
              <li>
                <a className="hover:text-white hover:underline hover:decoration-gold hover:underline-offset-4" href="https://wa.me/6281212721250">
                  WhatsApp +62 812-1272-1250
                </a>
              </li>
              <li>
                <a className="hover:text-white" href="https://cit.to/askcalvin">cit.to/askcalvin</a>
              </li>
              <li>
                0800-1-CALVIN <span className="text-white/40">(toll free)</span>
              </li>
              <li>
                <a className="hover:text-white" href="mailto:admissions@calvin.ac.id">
                  admissions@calvin.ac.id
                </a>
              </li>
            </ul>
          </div>

          <nav aria-label="Explore the institute">
            <h2 className="mb-4 text-[22px] font-semibold tracking-[-0.01em] text-gold">Explore</h2>
            <ul className="grid gap-2.5 text-[15px] sm:columns-2 sm:gap-x-9">
              {footerExplore.map((link) => (
                <li key={link.href} className="break-inside-avoid">
                  <a className="hover:text-white" href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="mb-4 text-[22px] font-semibold tracking-[-0.01em] text-gold">Follow</h2>
            <ul className="grid gap-2.5 text-[15px]">
              {socialLinks.map((link) => (
                <li key={link.href}>
                  <a className="hover:text-white" href={link.href}>
                    {link.label}
                    <span aria-hidden="true" className="ml-1.5 text-gold/70">↗</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/16 pt-5 text-[15px] text-white/60">
          <p>© 2026 Calvin Institute of Technology. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <button type="button" onClick={onSearch} className="hover:text-gold">Find a page</button>
            <a className="hover:text-gold" href="https://calvin.ac.id/?s=">Site search</a>
            <a className="hover:text-gold" href="#top">Back to the top</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
