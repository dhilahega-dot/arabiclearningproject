import { cn } from "@/lib/utils";

type Tone = "onDark" | "onLight";

/** Geometric mark: two pages of an open book under a nuqta (the Arabic diamond dot). */
export function LogoMark({
  tone = "onDark",
  className,
}: {
  tone?: Tone;
  className?: string | undefined;
}) {
  const page = tone === "onDark" ? "fill-ivory stroke-ivory" : "fill-emerald stroke-emerald";
  return (
    <svg viewBox="0 0 32 32" className={cn("size-7 shrink-0", className)} aria-hidden="true">
      <rect x="3" y="13" width="12" height="16" className={page} strokeWidth="2" />
      <rect x="18" y="14" width="10" height="14" fill="none" className={page} strokeWidth="2" />
      <rect
        x="12.5"
        y="2"
        width="7"
        height="7"
        transform="rotate(45 16 5.5)"
        className="fill-pink"
      />
    </svg>
  );
}

export function Logo({
  tone = "onDark",
  className,
}: {
  tone?: Tone;
  className?: string | undefined;
}) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <LogoMark tone={tone} />
      <span className="text-[0.95rem] font-semibold leading-none tracking-tight">
        Arabic Learning App
      </span>
    </span>
  );
}
