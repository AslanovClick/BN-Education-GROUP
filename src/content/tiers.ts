/** Shared shapes for package tiers (University Admissions, Academic Support, Boarding Schools). */

export type TierTone = "gold" | "plum" | "ink";

export type TierItem = string | { text: string; sub: string[] };

export type Tier = {
  id: string;
  name: string;
  /** Colour accent of the package (header band, ticks). Prices are given on request. */
  tone: TierTone;
  /** One-line promise under the price. */
  headline: string;
  /** Short facts shown in one line (start, reports…). */
  meta: string[];
  /** Lead-in above the list, e.g. "Everything in Smart Uni, plus:". */
  intro?: string;
  includes: TierItem[];
  /** Short one-line inclusions for the compact card (falls back to `includes`). */
  summary?: string[];
  /** "Who it suits" copy — shown in "How it works". */
  suits?: string;
  footnotes?: string[];
  /** Highlighted card (gold frame). */
  featured?: boolean;
};

/** One step of a tier's "How it works" timeline. */
export type Phase = { when: string; title: string; text: string };

export type TierFlow = {
  tierId: string;
  summary: string;
  phases: Phase[];
  /** What parents receive along the way. */
  parents: string[];
};

/** Comparison table row: text, ✓ (true) or — (false), one value per tier. */
export type CompareRow = { label: string; values: (string | boolean)[] };
