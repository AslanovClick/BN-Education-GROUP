import Image, { type StaticImageData } from "next/image";
import type { ReactNode } from "react";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Typography";
import { cn } from "@/lib/cn";

type Props = {
  id?: string;
  eyebrow: string;
  title: ReactNode;
  paragraphs: string[];
  action: { label: string; href: string };
  /** Closing line under the copy: a quote or a key fact. */
  footer?: ReactNode;
  items: readonly { title: string; text: string }[];
  /** Background photo — turns the block into the dark photographic version. */
  image?: StaticImageData;
  className?: string;
};

/**
 * Two-column statement block: copy, CTA and a closing line on the left, numbered principles on
 * the right. Light by default (white cards); with `image` it becomes the dark photographic version.
 * Used for "Child First. School Second." (light) and the BN Academic Centre on the homepage (photo).
 */
export function Principles({ id, eyebrow, title, paragraphs, action, footer, items, image, className }: Props) {
  const dark = !!image;
  return (
    <section
      id={id}
      data-surface={dark ? "dark" : undefined}
      className={cn(dark ? "theme-dark relative isolate overflow-hidden bg-ink-800" : "bg-white", "section-y", className)}
    >
      {image && (
        <div aria-hidden className="absolute inset-0 -z-10">
          <Image src={image} alt="" fill sizes="100vw" placeholder="blur" className="object-cover" />
          <div className="overlay-ink absolute inset-0" />
          <div className="absolute inset-0 bg-gradient-to-r from-ink-900/70 via-ink-900/30 to-transparent" />
        </div>
      )}
      <div className="container-page grid items-center gap-12 lg:grid-cols-2 lg:gap-16 xl:gap-24">
        <Reveal>
          <Eyebrow>{eyebrow}</Eyebrow>
          <h2 className="mt-3 text-h2 text-fg">{title}</h2>
          <div className="mt-6 max-w-[584px] space-y-5 text-body text-fg-muted">
            {paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <Button href={action.href} arrow className="mt-8">
            {action.label}
          </Button>
          {footer && <div className={cn("mt-10 max-w-[584px] border-t pt-8", dark ? "border-line" : "border-gold-300")}>{footer}</div>}
        </Reveal>

        <Stagger as="ol" gap={0.09} className="flex flex-col gap-3">
          {items.map((item, i) => (
            <StaggerItem
              as="li"
              key={item.title}
              className={cn(
                "group relative flex gap-5 overflow-hidden rounded-md px-6 py-5 transition-[border-color,background-color,box-shadow] duration-500 ease-out-soft",
                dark
                  ? "bg-white/[0.08] backdrop-blur-sm hover:bg-white/[0.13]"
                  : "border border-gold-300/70 bg-white hover:border-gold-500 hover:shadow-[0_18px_40px_-28px_rgb(29_15_51/0.35)]",
              )}
            >
              <span
                aria-hidden
                className="absolute inset-y-0 left-0 w-0.5 origin-top scale-y-0 bg-gold-500 transition-transform duration-500 ease-out-soft group-hover:scale-y-100"
              />
              <span className={cn("pt-0.5 text-sm font-bold tabular-nums", dark ? "text-white/55 group-hover:text-gold-500" : "text-gold-600")}>
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className={cn("text-base font-bold", dark ? "text-gold-500" : "text-ink-800")}>{item.title}</h3>
                <p className={cn("mt-1 text-body-sm", dark ? "text-white/70" : "text-muted")}>{item.text}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
