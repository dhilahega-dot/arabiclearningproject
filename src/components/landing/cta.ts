import { cn } from "@/lib/utils";

type Variant = "pink" | "outlineLight" | "emerald" | "outlineDark";

const base =
  "group inline-flex h-12 items-center justify-center gap-3 px-6 text-sm font-semibold tracking-tight transition-colors duration-200";

const variants: Record<Variant, string> = {
  pink: "bg-pink text-emerald-deep hover:bg-blush",
  outlineLight: "border border-ivory/35 text-ivory hover:border-pink hover:text-pink",
  emerald: "bg-emerald text-ivory hover:bg-emerald-deep",
  outlineDark:
    "border border-emerald/40 text-emerald hover:border-emerald hover:bg-emerald hover:text-ivory",
};

export function ctaClass(variant: Variant, className?: string) {
  return cn(base, variants[variant], className);
}

export const ctaArrowClass =
  "size-4 transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transform-none";
