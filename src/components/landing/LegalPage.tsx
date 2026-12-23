import type { ReactNode } from "react";

import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";

export function LegalPage({
  label,
  title,
  sections,
}: {
  label: string;
  title: ReactNode;
  sections: readonly { heading: string; body: string }[];
}) {
  return (
    <>
      <SiteHeader />
      <main id="konten" className="bg-ivory">
        <div className="shell grid gap-12 py-16 md:py-24 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <p className="eyebrow flex items-center gap-3 text-pink-deep">
              <span className="h-px w-10 bg-current" />
              {label}
            </p>
            <h1 className="display mt-6 text-[clamp(2.2rem,5vw,4.5rem)] text-emerald">{title}</h1>
            <p className="mt-6 text-sm text-charcoal/70">Terakhir diperbarui: Desember 2026</p>
          </div>
          <div className="border-t border-charcoal lg:col-span-6 lg:col-start-7">
            {sections.map((s, i) => (
              <section
                key={s.heading}
                className="grid grid-cols-[2.5rem_minmax(0,1fr)] border-b border-charcoal/25 py-8"
              >
                <span className="eyebrow pt-1.5 text-pink-deep">0{i + 1}</span>
                <div>
                  <h2 className="text-xl font-bold tracking-tight text-emerald">{s.heading}</h2>
                  <p className="mt-3 text-base leading-relaxed text-charcoal/80">{s.body}</p>
                </div>
              </section>
            ))}
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
