import type { ReactNode } from "react";
import { Buildings, EnvelopeSimple, Phone, ShieldCheck } from "@phosphor-icons/react/ssr";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { policyMeta, type LeadItem, type PolicyBlock } from "@/content/privacy";
import { contact } from "@/content/site";
import { cn } from "@/lib/cn";

const linkClass =
  "font-semibold text-gold-700 underline decoration-gold-500/50 underline-offset-4 transition-colors hover:decoration-gold-700";

// **bold** · [label](#anchor) · e-mail addresses (a trailing full stop stays outside the address)
const TOKEN = /\*\*(.+?)\*\*|\[([^\]]+)\]\((#[^)]+)\)|([\w.+-]+@[\w-]+(?:\.[\w-]+)+)/g;

/** Inline text with the few marks the policy content uses. */
export function Rich({ text }: { text: string }) {
  const out: ReactNode[] = [];
  let last = 0;
  for (const m of text.matchAll(TOKEN)) {
    if (m.index > last) out.push(text.slice(last, m.index));
    if (m[1]) {
      out.push(
        <strong key={m.index} className="font-semibold text-ink-800">
          {m[1]}
        </strong>,
      );
    } else if (m[2]) {
      out.push(
        <a key={m.index} href={m[3]} className={linkClass}>
          {m[2]}
        </a>,
      );
    } else {
      out.push(
        <a key={m.index} href={`mailto:${m[4]}`} className={linkClass}>
          {m[4]}
        </a>,
      );
    }
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return <>{out}</>;
}

/** Legal bases: keep each "Art. 6(1)(f) GDPR" reference on one line and make it easy to spot. */
function Basis({ text }: { text: string }) {
  const parts = text.split(/(Art\. \d+\(\d\)\([a-z]\) ?GDPR)/g);
  return (
    <>
      {parts.map((part, i) =>
        i % 2 ? (
          <span key={i} className="whitespace-nowrap font-semibold text-ink-800">
            {part}
          </span>
        ) : (
          part
        ),
      )}
    </>
  );
}

function Lead({ item }: { item: LeadItem }) {
  return (
    <>
      {item.lead && <span className="font-semibold text-ink-800">{item.lead}: </span>}
      <Rich text={item.text} />
    </>
  );
}

const h3Class = "mt-10 text-[1.25rem] font-bold leading-snug text-ink-800";
const iconBadge = "inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-gold-500/15 text-gold-700";

export function PolicyBlocks({ blocks }: { blocks: PolicyBlock[] }) {
  return (
    <>
      {blocks.map((block, i) => {
        switch (block.type) {
          case "p":
            return (
              <p key={i} className="mt-5">
                <Rich text={block.text} />
              </p>
            );

          case "controller":
            return (
              <div key={i} className="mt-5 flex gap-5 rounded-md border border-line bg-sand-50 p-6">
                <span className={cn(iconBadge, "size-12")}>
                  <Icon icon={Buildings} size={24} />
                </span>
                <div className="text-base leading-relaxed">
                  <p className="text-lg font-bold text-ink-800">{policyMeta.company}</p>
                  <p className="mt-1">{policyMeta.address}</p>
                  <div className="mt-1 flex flex-col items-start gap-1">
                    <a href={`mailto:${policyMeta.email}`} className={cn(linkClass, "inline-flex items-center gap-2")}>
                      <Icon icon={EnvelopeSimple} size={16} />
                      {policyMeta.email}
                    </a>
                    <a href={contact.phoneHref} className={cn(linkClass, "inline-flex items-center gap-2")}>
                      <Icon icon={Phone} size={16} />
                      {contact.phone}
                    </a>
                  </div>
                </div>
              </div>
            );

          case "h3":
            return (
              <h3 key={i} className={h3Class}>
                <span className="text-gold-700">{block.marker}.</span> {block.text}
              </h3>
            );

          case "list":
            return (
              <ul key={i} className="mt-5 flex flex-col gap-3">
                {block.items.map((item) =>
                  item.highlight ? (
                    <li key={item.text} className="rounded-md border-l-2 border-gold-500 bg-gold-500/10 px-5 py-4">
                      <Lead item={item} />
                    </li>
                  ) : (
                    <li key={item.text} className="relative pl-6">
                      <span aria-hidden className="absolute left-0.5 top-[0.72em] size-1.5 rounded-full bg-gold-500" />
                      <Lead item={item} />
                    </li>
                  ),
                )}
              </ul>
            );

          case "note":
            return (
              <aside key={i} className="mt-5 rounded-md border-l-2 border-gold-500 bg-gold-500/10 px-6 py-5">
                <p className="text-base font-bold text-ink-800">{block.title}</p>
                <p className="mt-2 text-base leading-relaxed">
                  <Rich text={block.text} />
                </p>
              </aside>
            );

          case "statement":
            return (
              <p key={i} className="mt-6 flex items-center gap-4 rounded-md border border-gold-300/70 bg-gold-100/50 px-5 py-4">
                <Icon icon={ShieldCheck} size={28} className="shrink-0 text-gold-700" />
                <span>
                  <strong className="font-bold text-ink-800">{block.title}</strong> {block.text}
                </span>
              </p>
            );

          case "purposes":
            return (
              <div key={i} className="mt-6 overflow-hidden rounded-md border border-line">
                <div className="hidden grid-cols-2 border-b border-line bg-sand-100 text-caption font-bold uppercase tracking-[0.12em] text-ink-800/70 md:grid">
                  <p className="px-6 py-3">Purpose</p>
                  <p className="border-l border-line px-6 py-3">Legal basis</p>
                </div>
                <ol className="divide-y divide-line">
                  {block.rows.map((row, n) => (
                    <li key={row.title} className="grid md:grid-cols-2">
                      <div className="p-5 md:p-6">
                        <p className="text-base font-bold leading-snug text-ink-800">
                          <span className="text-gold-700">{n + 1}.</span> {row.title}
                        </p>
                        <p className="mt-1.5 text-[15px] leading-relaxed">{row.text}</p>
                      </div>
                      <div className="border-t border-dashed border-line bg-sand-50 p-5 md:border-l md:border-t-0 md:border-solid md:p-6">
                        <p className="mb-1.5 text-caption font-bold uppercase tracking-[0.12em] text-gold-700 md:hidden">Legal basis</p>
                        <p className="text-[15px] leading-relaxed">
                          <Basis text={row.basis} />
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            );

          case "cards":
            return (
              <ul key={i} className="mt-6 grid gap-4 sm:grid-cols-2">
                {block.items.map((item) => (
                  <li
                    key={item.lead}
                    className="flex gap-4 rounded-md border border-line p-5 sm:[&:last-child:nth-child(odd)]:col-span-2"
                  >
                    <span className={iconBadge}>
                      <Icon icon={item.icon} size={20} />
                    </span>
                    <div className="min-w-0">
                      <p className="pt-2 text-base font-bold leading-snug text-ink-800">{item.lead}</p>
                      <p className="mt-1.5 text-[15px] leading-relaxed">
                        <Rich text={item.text} />
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            );

          case "retention":
            return (
              <dl key={i} className="mt-6 divide-y divide-line overflow-hidden rounded-md border border-line">
                {block.items.map((item) => (
                  <div key={item.label} className="grid md:grid-cols-[minmax(0,240px)_minmax(0,1fr)]">
                    <dt className="px-5 pt-5 text-base font-bold leading-snug text-ink-800 md:bg-sand-50 md:p-6">{item.label}</dt>
                    <dd className="px-5 pb-5 pt-1.5 text-[15px] leading-relaxed md:p-6">{item.text}</dd>
                  </div>
                ))}
              </dl>
            );

          case "transfers":
            return (
              <div key={i} className="mt-10">
                <h3 className={cn(h3Class, "mt-0")}>International Transfers</h3>
                <div className="mt-5 grid overflow-hidden rounded-md border border-line md:grid-cols-2">
                  {block.items.map((item, n) => (
                    <div key={item.lead} className={cn("p-5 md:p-6", n > 0 && "border-t border-line md:border-l md:border-t-0")}>
                      <p className="text-caption font-bold uppercase tracking-[0.12em] text-gold-700">{item.lead}</p>
                      <p className="mt-2 text-[15px] leading-relaxed">{item.text}</p>
                    </div>
                  ))}
                </div>
              </div>
            );

          case "contact":
            return (
              <div
                key={i}
                className="mt-8 flex flex-col gap-6 rounded-md border border-gold-300/70 bg-gold-100/50 p-6 md:flex-row md:items-center md:justify-between md:p-8"
              >
                <div>
                  <p className="text-lg font-bold text-ink-800">Exercising your rights</p>
                  <p className="mt-2 text-base leading-relaxed">
                    Contact <Rich text={policyMeta.email} />. {block.text}
                  </p>
                </div>
                <Button href={`mailto:${policyMeta.email}`} size="md" className="shrink-0 self-start md:self-auto">
                  Email Us
                </Button>
              </div>
            );
        }
      })}
    </>
  );
}
