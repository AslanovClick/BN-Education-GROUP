import { UniversityCard } from "@/components/cards/UniversityCard";
import { CarouselSection } from "@/components/ui/CarouselSection";
import { universities } from "@/content/schools";

/**
 * Success stories: universities our students were admitted to (not partner institutions).
 * Carousel on the Schools page and the homepage.
 */
export function UniversitiesCarousel({ className = "bg-sand-50" }: { className?: string }) {
  return (
    <CarouselSection
      id="universities"
      eyebrow="Success stories"
      title="Where Our Students Study"
      description={
        <p>
          Universities our students have been admitted to. We are not their partners — every place was earned by the
          student, with a strategy built around their strengths.
        </p>
      }
      label="Universities our students were admitted to"
      className={className}
    >
      {universities.map((u) => (
        <UniversityCard key={u.slug} university={u} />
      ))}
    </CarouselSection>
  );
}
