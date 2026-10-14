import type { TierTone } from "@/content/tiers";

/** Colour accent per package: a soft header band, the name and the ticks. */
export const toneStyles: Record<TierTone, { band: string; name: string; tick: string; border: string; rule: string }> = {
  gold: {
    band: "bg-gold-100",
    name: "text-gold-700",
    tick: "text-gold-600",
    border: "border-gold-500",
    rule: "bg-gold-500",
  },
  plum: {
    band: "bg-[#f4eaf1]",
    name: "text-plum-700",
    tick: "text-plum-700/80",
    border: "border-plum-700/60",
    rule: "bg-plum-700",
  },
  ink: {
    band: "bg-[#ece9f1]",
    name: "text-ink-800",
    tick: "text-ink-800/70",
    border: "border-ink-800/40",
    rule: "bg-ink-800",
  },
};
