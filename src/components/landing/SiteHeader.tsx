import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils";

import { NAV_ITEMS } from "./content";
import { Logo } from "./Logo";
import { SectionLink } from "./SectionLink";

export function SiteHeader({ trackSections = false }: { trackSections?: boolean }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string | null>(trackSections ? "beranda" : null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!trackSections) return;
    const update = () => {
      let current: string = NAV_ITEMS[0].hash;
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.hash);
        if (el && el.getBoundingClientRect().top <= 140) current = item.hash;
      }
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      const lastItem = NAV_ITEMS[NAV_ITEMS.length - 1];
      if (atBottom && lastItem) current = lastItem.hash;
      setActive(current);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [trackSections]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    const onResize = () => {
      if (window.innerWidth >= 1024) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  return (
    <>
      <a
        href="#konten"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-pink focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-emerald-deep"
      >
        Lewati ke konten
      </a>
      <header className="sticky top-0 z-50 border-b border-ivory/15 bg-emerald text-ivory">
        <div className="shell flex h-16 items-center justify-between gap-6">
          <SectionLink
            hash="beranda"
            aria-label="Arabic Learning App — Beranda"
            className="shrink-0"
          >
            <Logo />
          </SectionLink>

          <nav aria-label="Navigasi utama" className="hidden lg:block">
            <ul className="flex items-center gap-9">
              {NAV_ITEMS.map((item) => {
                const isActive = active === item.hash;
                return (
                  <li key={item.hash}>
                    <SectionLink
                      hash={item.hash}
                      current={isActive}
                      className={cn(
                        "relative flex h-16 items-center text-sm font-medium transition-colors duration-200 hover:text-pink",
                        isActive ? "text-pink" : "text-ivory/80",
                      )}
                    >
                      {item.label}
                      <span
                        className={cn(
                          "absolute inset-x-0 bottom-0 h-0.5 bg-pink transition-opacity duration-200",
                          isActive ? "opacity-100" : "opacity-0",
                        )}
                      />
                    </SectionLink>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2 sm:gap-5">
            <Link
              to="/mulai"
              className="hidden text-sm font-medium text-ivory/80 transition-colors duration-200 hover:text-pink sm:inline"
            >
              Login
            </Link>
            <Link
              to="/mulai"
              className="hidden h-10 items-center bg-pink px-5 text-sm font-semibold text-emerald-deep transition-colors duration-200 hover:bg-blush sm:inline-flex"
            >
              Mulai Sekarang
            </Link>
            <button
              ref={menuButtonRef}
              type="button"
              className="inline-flex size-11 items-center justify-center border border-ivory/25 lg:hidden"
              aria-expanded={open}
              aria-controls="menu-seluler"
              aria-label={open ? "Tutup menu" : "Buka menu"}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>

        <div
          id="menu-seluler"
          hidden={!open}
          className="border-t border-ivory/15 bg-emerald lg:hidden"
        >
          <nav aria-label="Navigasi seluler" className="shell py-4">
            <ul>
              {NAV_ITEMS.map((item, i) => (
                <li key={item.hash} className="border-b border-ivory/15">
                  <SectionLink
                    hash={item.hash}
                    onClick={() => setOpen(false)}
                    current={active === item.hash}
                    className={cn(
                      "flex items-baseline gap-4 py-4 text-2xl font-semibold tracking-tight",
                      active === item.hash ? "text-pink" : "text-ivory",
                    )}
                  >
                    <span className="eyebrow w-6 text-pink">0{i + 1}</span>
                    {item.label}
                  </SectionLink>
                </li>
              ))}
            </ul>
            <div className="mt-5 grid grid-cols-2 gap-3">
              <Link
                to="/mulai"
                onClick={() => setOpen(false)}
                className="inline-flex h-12 items-center justify-center border border-ivory/35 text-sm font-semibold"
              >
                Login
              </Link>
              <Link
                to="/mulai"
                onClick={() => setOpen(false)}
                className="inline-flex h-12 items-center justify-center bg-pink text-sm font-semibold text-emerald-deep"
              >
                Mulai Sekarang
              </Link>
            </div>
          </nav>
        </div>
      </header>
    </>
  );
}
