import { schoolHref, type Institution } from "@/content/schools";
import { TextLink } from "@/components/ui/TextLink";
import { Card, CardImage } from "./Card";

/** Success-story card: a university our students were admitted to. */
export function UniversityCard({ university }: { university: Institution }) {
  return (
    <Card>
      <CardImage src={university.image} className="aspect-[3/2]" />
      <div className="flex flex-1 flex-col p-6">
        <p className="text-caption font-semibold uppercase tracking-[0.1em] text-subtle">{university.location}</p>
        <h3 className="mt-2 text-h3 text-ink-800">{university.name}</h3>
        <p className="mt-3 line-clamp-3 text-body-sm text-muted">{university.text}</p>
        <TextLink href={schoolHref(university.slug)} className="mt-auto self-start pt-5 after:absolute after:inset-0">
          Learn more
        </TextLink>
      </div>
    </Card>
  );
}
