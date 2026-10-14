"use client";

import { useEffect, useRef, useState } from "react";
import { Reveal } from "@/components/motion/Reveal";
import type { Tier } from "@/content/tiers";
import { cn } from "@/lib/cn";
import { TierCard } from "./TierCard";

/**
 * Package cards. Desktop: side by side (three from lg, two-tier sets from md).
 * Below that: a centred snap slider — the active card sits in the middle with its neighbours
 * peeking in from both sides, and it opens on the featured package so all three are in view.
 */
export function TierGrid({
  tiers,
  variant = "compact",
  className,
}: {
  tiers: Tier[];
  variant?: "compact" | "full";
  className?: string;
}) {
  const trackRef = useRef<HTMLUListElement>(null);
  const start = Math.max(0, tiers.findIndex((t) => t.featured));
  const [active, setActive] = useState(start);
  const two = tiers.length === 2;

  const center = (i: number, behavior: ScrollBehavior) => {
    const el = trackRef.current;
    const item = el?.children[i] as HTMLElement | undefined;
    if (!el || !item) return;
    el.scrollTo({ left: item.offsetLeft - (el.clientWidth - item.offsetWidth) / 2, behavior });
  };

  // Open on the featured card (no-op once the track turns into a grid)
  useEffect(() => center(start, "instant"), [start]);

  const onScroll = () => {
    const el = trackRef.current;
    if (!el) return;
    const mid = el.scrollLeft + el.clientWidth / 2;
    let best = 0;
    let dist = Infinity;
    Array.from(el.children).forEach((child, i) => {
      const c = child as HTMLElement;
      const d = Math.abs(c.offsetLeft + c.offsetWidth / 2 - mid);
      if (d < dist) {
        dist = d;
        best = i;
      }
    });
    setActive((prev) => (prev === best ? prev : best));
  };

  return (
    <Reveal className={className}>
      <ul
        ref={trackRef}
        onScroll={onScroll}
        aria-label="Packages"
        className={cn(
          "no-scrollbar -mx-4 flex snap-x snap-mandatory gap-2.5 overflow-x-auto px-[max(7vw,calc(50vw-230px))] pb-8 pt-1 md:-mx-6",
          two
            ? "md:mx-auto md:grid md:max-w-[960px] md:grid-cols-2 md:gap-5 md:overflow-visible md:px-0 md:pb-0 md:pt-0"
            : "lg:mx-0 lg:grid lg:grid-cols-3 lg:gap-6 lg:overflow-visible lg:px-0 lg:pb-0 lg:pt-0",
        )}
      >
        {tiers.map((tier, i) => (
          <li
            key={tier.id}
            className={cn("relative flex w-[86vw] max-w-[460px] shrink-0 snap-center", two ? "md:w-auto md:max-w-none" : "lg:w-auto lg:max-w-none")}
          >
            <TierCard tier={tier} index={i} variant={variant} />
          </li>
        ))}
      </ul>

      <div className={cn("-mt-3 flex justify-center gap-2", two ? "md:hidden" : "lg:hidden")}>
        {tiers.map((tier, i) => (
          <button
            key={tier.id}
            type="button"
            aria-label={`Show ${tier.name}`}
            aria-current={i === active || undefined}
            onClick={() => center(i, "smooth")}
            className="flex size-6 items-center justify-center"
          >
            <span
              className={cn(
                "h-1.5 rounded-full transition-[width,background-color] duration-300 ease-out-soft",
                i === active ? "w-6 bg-gold-500" : "w-1.5 bg-ink-800/20",
              )}
            />
          </button>
        ))}
      </div>
    </Reveal>
  );
}
