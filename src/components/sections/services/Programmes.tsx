import { ProgrammeCard } from "@/components/cards/ProgrammeCard";
import { CarouselSection } from "@/components/ui/CarouselSection";
import { programmes } from "@/content/schools";

const ITEM = "w-[72vw] max-w-[300px] sm:w-[280px] xl:w-[264px]";

export function Programmes({ className = "bg-sand-50" }: { className?: string }) {
  return (
    <CarouselSection
      id="programmes"
      eyebrow="Summer opportunities"
      title="Short & Summer Programmes"
      description={
        <p>
          We never choose programmes just to fill the holidays. Each one supports your child’s long-term strategy — from
          university programmes and boarding preparation to languages and career exploration.
        </p>
      }
      header="end"
      label="Short and summer programmes"
      className={className}
      itemClassName={ITEM}
    >
      {programmes.map((item) => (
        <ProgrammeCard key={item.title} programme={item} />
      ))}
    </CarouselSection>
  );
}
