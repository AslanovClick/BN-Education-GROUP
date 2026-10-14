import Image from "next/image";
import { Play } from "@phosphor-icons/react/ssr";
import { TextLink } from "@/components/ui/TextLink";
import { storyHref, type Story } from "@/content/stories";
import { cn } from "@/lib/cn";

/** "Age · route" plus the service, as one quiet caption line — tags never look like buttons. */
export function StoryMeta({ story, className }: { story: Story; className?: string }) {
  return (
    <p className={cn("flex flex-wrap items-center gap-x-2 gap-y-1 text-caption font-semibold uppercase tracking-[0.08em]", className)}>
      <span className="text-subtle">
        {story.age} · {story.route}
      </span>
      <span aria-hidden className="size-1 rounded-full bg-gold-500" />
      <span className="text-gold-700">{story.service.label}</span>
    </p>
  );
}

export function StoryCard({ story }: { story: Story }) {
  return (
    <article className="group/card relative flex h-full flex-col overflow-hidden rounded-md border border-gold-300/70 bg-white transition-[border-color,box-shadow,transform] duration-500 ease-out-soft hover:-translate-y-1 hover:border-gold-500 hover:shadow-[0_18px_40px_-20px_rgb(29_15_51/0.28)]">
      <div className="relative aspect-[3/2] overflow-hidden bg-sand-100">
        <Image
          src={story.image}
          alt=""
          fill
          sizes="(min-width: 1024px) 440px, (min-width: 640px) 50vw, 100vw"
          placeholder="blur"
          className="object-cover transition-transform duration-[1200ms] ease-out-soft group-hover/card:scale-[1.05]"
        />
        {story.video && <PlayBadge size="sm" />}
      </div>
      <div className="flex flex-1 flex-col p-6">
        <StoryMeta story={story} />
        <h3 className="mt-3 text-h3 text-ink-800">{story.title}</h3>
        <p className="mt-2 line-clamp-3 text-body-sm text-muted">{story.excerpt}</p>
        <TextLink href={storyHref(story.slug)} className="mt-auto self-start pt-5 after:absolute after:inset-0">
          {story.video ? "Watch the story" : "Read the story"}
        </TextLink>
      </div>
    </article>
  );
}

/** Play button over a video story photo: `sm` on cards (small, frosted), `lg` on the story page. */
export function PlayBadge({ size = "md" }: { size?: "sm" | "md" | "lg" }) {
  if (size === "sm") {
    // Cards: a small frosted button that marks the story as a video without covering the photo
    return (
      <span aria-hidden className="absolute inset-0 flex items-center justify-center">
        <span className="inline-flex size-12 items-center justify-center rounded-full border border-white/40 bg-white/25 text-white backdrop-blur-md transition-[transform,background-color] duration-500 ease-out-soft group-hover/card:scale-110 group-hover/card:bg-white/40">
          <Play weight="fill" size={18} />
        </span>
      </span>
    );
  }
  return (
    <span aria-hidden className="absolute inset-0 flex items-center justify-center bg-ink-950/15 transition-colors duration-500 group-hover/card:bg-ink-950/25">
      <span
        className={cn(
          "inline-flex items-center justify-center rounded-full bg-white/90 text-ink-800 shadow-[0_12px_30px_-10px_rgb(13_7_22/0.5)] backdrop-blur-sm transition-[transform,background-color] duration-500 ease-out-soft group-hover/card:scale-110 group-hover/card:bg-gold-500",
          size === "lg" ? "size-20" : "size-16",
        )}
      >
        {/* Phosphor's glyph is already offset right inside its box, so no extra nudge —
            the triangle's centre of mass now sits on the circle's centre */}
        <Play weight="fill" size={size === "lg" ? 28 : 22} />
      </span>
    </span>
  );
}
