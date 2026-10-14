import centreImage from "@/assets/images/approach.jpg";
import { routes } from "@/content/site";
import { centrePrinciples } from "@/content/tutors";
import { Principles } from "./Principles";

/** Homepage: BN Academic Centre in brief, with its principles and a link to the tutors page. */
export function AcademicCentre({ className }: { className?: string }) {
  return (
    <Principles
      id="academic-centre"
      className={className}
      image={centreImage}
      eyebrow="BN Academic Centre"
      title={
        <>
          The Best Tutors.
          <br />
          Teaching Today.
        </>
      }
      paragraphs={[
        "Our tutors are current teachers at leading universities and schools in the US and the UK — they know exactly what examiners and admissions officers expect today.",
        "Each tutor is matched to your child, and your child’s curator sets the goals and checks the results after every learning block.",
      ]}
      action={{ label: "Meet Our Tutors", href: routes.academicCentre }}
      footer={
        <dl className="grid grid-cols-2 gap-6">
          <div className="flex flex-col gap-1">
            <dt className="text-body-sm text-fg-muted">Tutors from the US and UK</dt>
            <dd className="order-first text-[32px] font-bold leading-none tracking-[-0.02em] text-gold-500">500+</dd>
          </div>
          <div className="flex flex-col gap-1">
            <dt className="text-body-sm text-fg-muted">Online lessons, around your schedule</dt>
            <dd className="order-first text-[32px] font-bold leading-none tracking-[-0.02em] text-gold-500">1:1</dd>
          </div>
        </dl>
      }
      items={centrePrinciples}
    />
  );
}
