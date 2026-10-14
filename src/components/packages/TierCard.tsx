"use client";

import { useId, useState } from "react";
import { Check } from "@phosphor-icons/react/ssr";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { routes } from "@/content/site";
import type { Tier, TierItem } from "@/content/tiers";
import { toneStyles } from "./tones";
import { cn } from "@/lib/cn";

const itemText = (item: TierItem) => (typeof item === "string" ? item : `${item.text}: ${item.sub.join(", ").toLowerCase()}`);

/** How many items the compact variant shows before "+N more". */
const VISIBLE = 4;

type Props = {
  tier: Tier;
  index: number;
  /**
   * `compact` — the key inclusions, the rest behind a "+N more" text button.
   * `full`    — everything in the card: full list, who it suits and notes.
   */
  variant?: "compact" | "full";
};

/**
 * Package card. No prices — the name carries the accent and the CTA asks for a price.
 * Featured: a stronger frame in the package's own colour and a soft shadow, never a filled surface.
 */
export function TierCard({ tier, index, variant = "compact" }: Props) {
  const [open, setOpen] = useState(false);
  const listId = useId();
  const tone = toneStyles[tier.tone];

  // "Everything in Smart Uni, plus:" reads as the first inclusion
  const compact = variant === "compact";
  const items =
    compact && tier.summary
      ? tier.summary
      : [...(tier.intro ? [tier.intro.replace(/, plus:$/, "")] : []), ...tier.includes.map(itemText)];
  const leadsWithIntro = items[0]?.startsWith("Everything in");
  const shown = compact && !open ? items.slice(0, VISIBLE) : items;
  const hidden = items.length - VISIBLE;

  return (
    <article
      className={cn(
        "relative flex h-full w-full flex-col overflow-hidden rounded-md bg-white transition-[border-color,box-shadow] duration-500 ease-out-soft",
        tier.featured
          ? cn("border-[1.5px] shadow-[0_14px_30px_-22px_rgb(29_15_51/0.4)] lg:shadow-[0_28px_60px_-34px_rgb(29_15_51/0.45)]", tone.border)
          : "border border-gold-300/70 hover:border-gold-500",
      )}
    >
      {/* Header band in the package colour */}
      <header className={cn("relative px-5 pb-5 pt-6 md:px-8 md:pb-6 md:pt-7", tone.band)}>
        <span aria-hidden className={cn("absolute inset-x-0 top-0 h-1", tone.rule)} />
        <p className={cn("text-caption font-bold uppercase tracking-[0.14em]", tone.name)}>
          Package {String(index + 1).padStart(2, "0")}
        </p>
        <h3 className="mt-2 text-[26px] font-bold leading-tight tracking-[-0.02em] text-ink-800">{tier.name}</h3>
        {/* Fixed two-line slot keeps the bands level across the row */}
        <p className="mt-2 min-h-[2lh] text-body text-pretty text-ink-800/75">{tier.headline}</p>
      </header>

      <div className="flex flex-1 flex-col px-5 pb-5 pt-4 md:px-8 md:pb-8 md:pt-5">
        <p className="min-h-[2lh] text-caption font-medium uppercase tracking-[0.08em] text-subtle">{tier.meta.join(" · ")}</p>

        <p className={cn("mt-4 text-caption font-bold uppercase tracking-[0.12em] md:mt-5", tone.name)}>Included</p>
        <ul id={listId} className="mt-3 flex flex-col gap-2.5">
          {shown.map((text, i) => (
            <li key={text} className={cn("flex gap-3 text-body-sm", i === 0 && leadsWithIntro ? "font-semibold text-ink-800" : "text-ink-800/85")}>
              <Icon icon={Check} size={18} className={cn("mt-0.5 shrink-0", tone.tick)} />
              <span>{text}</span>
            </li>
          ))}
        </ul>

        {compact && hidden > 0 && (
          <button
            type="button"
            aria-expanded={open}
            aria-controls={listId}
            onClick={() => setOpen((v) => !v)}
            className={cn("mt-4 self-start text-sm font-semibold underline-offset-4 transition-colors hover:underline", tone.name)}
          >
            {open ? "Show less" : `+${hidden} more`}
          </button>
        )}

        {!compact && tier.suits && (
          <div className="mt-6 border-t border-ink-800/8 pt-5">
            <p className={cn("text-caption font-bold uppercase tracking-[0.12em]", tone.name)}>Who it suits</p>
            <p className="mt-2 text-body-sm text-muted">{tier.suits}</p>
          </div>
        )}

        {tier.footnotes && (!compact || open) && (
          <div className="mt-5 space-y-1 text-caption text-subtle">
            {tier.footnotes.map((f) => (
              <p key={f}>{f}</p>
            ))}
          </div>
        )}

        <div className="mt-auto pt-6">
          <Button href={routes.consultation} variant={tier.featured ? "primary" : "outline-gold"} size="md" className="w-full">
            Request a price
          </Button>
        </div>
      </div>
    </article>
  );
}
