"use client";

import { useRef } from "react";
import { Check, Minus } from "@phosphor-icons/react/ssr";
import { Icon } from "@/components/ui/Icon";
import type { CompareRow } from "@/content/tiers";
import { cn } from "@/lib/cn";

function Value({ value }: { value: string | boolean }) {
  if (value === true)
    return (
      <>
        <Icon icon={Check} size={20} className="inline text-gold-600" />
        <span className="sr-only">Included</span>
      </>
    );
  if (value === false)
    return (
      <>
        <Icon icon={Minus} size={16} className="inline text-ink-800/25" />
        <span className="sr-only">Not included</span>
      </>
    );
  return <>{value}</>;
}

/**
 * Package comparison. The header row (package names) is a separate sticky strip that stays
 * under the site header while the table scrolls past; on phones the body scrolls sideways
 * with the row labels pinned on the left, and the header strip follows its horizontal scroll.
 */
export function CompareTable({
  columns,
  rows,
  notes,
}: {
  columns: string[];
  rows: CompareRow[];
  notes?: string[];
}) {
  const headRef = useRef<HTMLDivElement>(null);
  // Keep the sticky header strip aligned with the body's horizontal scroll (phones)
  const syncHead = (e: React.UIEvent<HTMLDivElement>) => {
    if (headRef.current) headRef.current.scrollLeft = e.currentTarget.scrollLeft;
  };

  // Opaque row colours so the pinned label column fully covers the cells scrolling under it
  const rowBg = (r: number) => (r % 2 === 1 ? "bg-[#faf9f7]" : "bg-white");
  const pinned =
    "max-md:sticky max-md:left-0 max-md:z-10 max-md:shadow-[8px_0_12px_-10px_rgb(29_15_51/0.25)]";
  // Both tables share one fixed layout, so the header and body columns line up exactly
  const tableClass = "w-full min-w-[560px] table-fixed border-collapse text-left md:min-w-0";
  const colgroup = (
    <colgroup>
      <col className="w-[132px] md:w-[34%]" />
      {columns.map((c) => (
        <col key={c} />
      ))}
    </colgroup>
  );

  return (
    <div>
      <p className="mb-3 text-caption text-subtle md:hidden">Swipe the table sideways to compare packages →</p>

      {/* Sticky header strip — sits just below the fixed site header */}
      <div
        ref={headRef}
        aria-hidden
        className="no-scrollbar sticky top-20 z-20 overflow-hidden rounded-t-md border-x border-t border-gold-300/70 bg-white"
      >
        <table className={tableClass}>
          {colgroup}
          <thead>
            <tr className="border-b-2 border-gold-500">
              <th
                className={cn(
                  "bg-white px-4 py-4 align-middle text-caption font-semibold uppercase tracking-[0.1em] text-subtle md:px-6",
                  pinned,
                )}
              >
                Package
              </th>
              {columns.map((c) => (
                <th key={c} className="bg-white px-3 py-4 text-center align-middle text-sm font-bold leading-snug text-ink-800 md:px-4 md:text-base">
                  {c}
                </th>
              ))}
            </tr>
          </thead>
        </table>
      </div>

      {/* `relative` keeps the sr-only labels inside the scroll area */}
      <div
        onScroll={syncHead}
        className="no-scrollbar relative overflow-x-auto rounded-b-md border-x border-b border-gold-300/70 bg-white"
      >
        <table className={tableClass}>
          {colgroup}
          {/* Real column headers for assistive tech; the visible ones are in the sticky strip */}
          <thead className="sr-only">
            <tr>
              <th scope="col">Package</th>
              {columns.map((c) => (
                <th key={c} scope="col">
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, r) => (
              <tr key={row.label} className={cn(r > 0 && "border-t border-ink-800/6", rowBg(r))}>
                <th scope="row" className={cn("bg-inherit px-4 py-3.5 text-body-sm font-semibold text-ink-800 md:px-6", pinned)}>
                  {row.label}
                </th>
                {row.values.map((v, i) => (
                  <td key={i} className="px-3 py-3.5 text-center text-body-sm text-muted md:px-4">
                    <Value value={v} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {notes && (
        <div className="mt-4 space-y-1 text-caption text-subtle">
          {notes.map((n) => (
            <p key={n}>{n}</p>
          ))}
        </div>
      )}
    </div>
  );
}
