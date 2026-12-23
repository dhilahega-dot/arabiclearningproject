import { Link } from "@tanstack/react-router";

import { FEATURE_LINKS, NAV_ITEMS } from "./content";
import { Logo } from "./Logo";
import { SectionLink } from "./SectionLink";

const linkClass = "text-sm text-ivory/75 transition-colors duration-200 hover:text-pink";

export function SiteFooter() {
  return (
    <footer className="bg-emerald-deep text-ivory">
      <div className="shell grid gap-12 py-16 md:grid-cols-12 md:gap-8 md:py-20">
        <div className="md:col-span-4">
          <Logo />
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-ivory/75">
            Arabic Learning App — Integrated Learning &amp; Teaching Management.
          </p>
        </div>

        <nav aria-label="Navigasi footer" className="md:col-span-2 md:col-start-6">
          <h2 className="eyebrow text-pink">Navigasi</h2>
          <ul className="mt-5 space-y-3">
            {NAV_ITEMS.map((item) => (
              <li key={item.hash}>
                <SectionLink hash={item.hash} className={linkClass}>
                  {item.label}
                </SectionLink>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Fitur" className="md:col-span-3">
          <h2 className="eyebrow text-pink">Fitur</h2>
          <ul className="mt-5 space-y-3">
            {FEATURE_LINKS.map((item) => (
              <li key={item.hash}>
                <SectionLink hash={item.hash} className={linkClass}>
                  {item.label}
                </SectionLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="md:col-span-2">
          <h2 className="eyebrow text-pink">Kontak</h2>
          <ul className="mt-5 space-y-3">
            <li className="text-sm text-ivory/75">Email dan telepon: segera tersedia</li>
            <li>
              <Link to="/mulai" className={linkClass}>
                Kirim pesan
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-ivory/15">
        <div className="shell flex flex-col gap-4 py-6 text-xs text-ivory/65 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Arabic Learning App. All rights reserved.</p>
          <ul className="flex gap-6">
            <li>
              <Link to="/privasi" className="transition-colors duration-200 hover:text-pink">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link to="/ketentuan" className="transition-colors duration-200 hover:text-pink">
                Terms of Service
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
