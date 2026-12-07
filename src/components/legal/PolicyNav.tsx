"use client";

import { useEffect, useRef, useState, type MouseEvent, type RefObject } from "react";
import { AnimatePresence, motion } from "motion/react";
import { CaretDown } from "@phosphor-icons/react/ssr";
import { Icon } from "@/components/ui/Icon";
import { EASE_OUT } from "@/components/motion/Reveal";
import { cn } from "@/lib/cn";

export type PolicyNavItem = { id: string; title: string };

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Which section is being read, plus reading progress through the document (written straight to
 * `progressRef` as a scaleX, so scrolling never re-renders). A section becomes current once its
 * heading reaches the spot an anchor jump would land it on (scroll-padding + its scroll-margin).
 */
function useReadingPosition(items: PolicyNavItem[], progressRef?: RefObject<HTMLElement | null>) {
  const [active, setActive] = useState(items[0]?.id);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const els = items.map((i) => document.getElementById(i.id)).filter((el): el is HTMLElement => !!el);
      if (!els.length) return;
      const padTop = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
      const landing = padTop + (parseFloat(getComputedStyle(els[0]).scrollMarginTop) || 0) + 8;

      let current = els[0].id;
      for (const el of els) if (el.getBoundingClientRect().top <= landing) current = el.id;
      setActive(current);

      if (progressRef?.current) {
        const first = els[0].getBoundingClientRect();
        const last = els[els.length - 1].getBoundingClientRect();
        const span = last.bottom - first.top - (window.innerHeight - landing);
        const done = span > 0 ? (landing - first.top) / span : 1;
        progressRef.current.style.transform = `scaleX(${Math.min(1, Math.max(0, done))})`;
      }
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [items, progressRef]);

  return active;
}

/** Desktop: numbered list in a soft panel, used inside a sticky sidebar. */
export function PolicyNavSidebar({ items }: { items: PolicyNavItem[] }) {
  const active = useReadingPosition(items);

  return (
    <nav aria-label="Policy sections" className="rounded-md bg-sand-50 p-6">
      <p className="mb-4 text-caption font-bold uppercase tracking-[0.12em] text-gold-700">On this page</p>
      <ol className="flex flex-col gap-0.5">
        {items.map((item, i) => {
          const isActive = item.id === active;
          return (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                aria-current={isActive ? "location" : undefined}
                className={cn(
                  "flex gap-3 border-l-2 py-1.5 pl-3 text-sm leading-snug transition-colors duration-300",
                  isActive ? "border-gold-500 font-semibold text-ink-800" : "border-transparent text-ink-800/60 hover:text-ink-800",
                )}
              >
                <span className={cn("w-5 shrink-0 tabular-nums", isActive ? "text-gold-700" : "text-ink-800/40")}>{pad(i + 1)}</span>
                <span>{item.title}</span>
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

/**
 * Phones and tablets: a bar that sticks right under the fixed header and shows the current
 * section; tapping it drops down the full list. A thin gold line tracks reading progress.
 */
export function PolicyNavMobile({ items }: { items: PolicyNavItem[] }) {
  const progressRef = useRef<HTMLSpanElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const active = useReadingPosition(items, progressRef);
  const [open, setOpen] = useState(false);

  const index = Math.max(0, items.findIndex((i) => i.id === active));
  const current = items[index];

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.documentElement.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onDown);
    return () => {
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onDown);
    };
  }, [open]);

  // Close first (which unlocks page scroll), then glide to the section on the next frame
  const go = (e: MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setOpen(false);
    requestAnimationFrame(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
      history.replaceState(null, "", `#${id}`);
    });
  };

  return (
    <div ref={rootRef} className="sticky top-20 z-30 lg:hidden">
      <AnimatePresence>
        {open && (
          <motion.div
            aria-hidden
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: EASE_OUT }}
            className="fixed inset-x-0 bottom-0 top-20 -z-10 bg-ink-950/35"
          />
        )}
      </AnimatePresence>

      {/* Turns solid while open so the dimmed page never shows through the bar */}
      <div
        className={cn(
          "relative border-y border-ink-800/8 transition-colors duration-300",
          open ? "bg-white" : "bg-white/85 backdrop-blur-xl backdrop-saturate-150",
        )}
      >
        <button
          type="button"
          aria-expanded={open}
          aria-controls="policy-sections"
          onClick={() => setOpen((v) => !v)}
          className="container-page flex h-16 w-full items-center gap-3.5 text-left"
        >
          <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-gold-500/20 text-sm font-bold tabular-nums text-gold-700">
            {pad(index + 1)}
          </span>
          <span className="flex min-w-0 flex-1 flex-col">
            <span className="text-caption font-semibold uppercase tracking-[0.12em] text-subtle">
              Section {index + 1} of {items.length}
            </span>
            <span className="truncate text-[15px] font-semibold leading-snug text-ink-800">{current?.title}</span>
          </span>
          <Icon
            icon={CaretDown}
            size={18}
            className={cn("shrink-0 text-ink-800 transition-transform duration-300 ease-out-soft", open && "rotate-180")}
          />
        </button>
        <span aria-hidden className="absolute inset-x-0 -bottom-px h-0.5 overflow-hidden">
          <span ref={progressRef} className="block h-full origin-left scale-x-0 bg-gold-500" />
        </span>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="policy-sections"
            aria-label="Policy sections"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35, ease: EASE_OUT }}
            className="absolute inset-x-0 top-full max-h-[calc(100svh-10rem)] overflow-y-auto overscroll-contain rounded-b-md bg-white shadow-[0_24px_48px_-16px_rgb(13_7_22/0.28)]"
          >
            <ol className="container-page divide-y divide-ink-800/6 py-2">
              {items.map((item, i) => {
                const isActive = item.id === active;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={(e) => go(e, item.id)}
                      aria-current={isActive ? "location" : undefined}
                      className={cn(
                        "flex items-baseline gap-3.5 py-3 text-[15px] leading-snug transition-colors",
                        isActive ? "font-semibold text-ink-800" : "font-medium text-ink-800/70 hover:text-ink-800",
                      )}
                    >
                      <span className={cn("w-6 shrink-0 text-sm tabular-nums", isActive ? "text-gold-700" : "text-ink-800/40")}>
                        {pad(i + 1)}
                      </span>
                      <span className="flex-1">{item.title}</span>
                      {isActive && <span aria-hidden className="size-1.5 shrink-0 self-center rounded-full bg-gold-500" />}
                    </a>
                  </li>
                );
              })}
            </ol>
          </motion.nav>
        )}
      </AnimatePresence>
    </div>
  );
}
