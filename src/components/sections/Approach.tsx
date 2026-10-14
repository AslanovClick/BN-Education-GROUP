import { founderQuote, principles } from "@/content/home";
import { routes } from "@/content/site";
import { Principles } from "./Principles";

/** "Child First. School Second." — our approach and its five principles (Process page). */
export function Approach({ className }: { className?: string }) {
  return (
    <Principles
      id="approach"
      className={className}
      eyebrow="Our approach"
      title={
        <>
          Child First.
          <br />
          School Second.
        </>
      }
      paragraphs={[
        "Sometimes the right choice is a world-famous boarding school. Sometimes it is a smaller institution that perfectly matches a particular child.",
        "We never build a strategy around a catalogue of partner schools. Our goal is not to find the most famous school. Our goal is to find the right school for your child.",
      ]}
      action={{ label: "Book a Consultation", href: routes.consultation }}
      footer={
        <figure>
          <blockquote className="text-quote text-ink-800">“{founderQuote}”</blockquote>
          <figcaption className="mt-3 text-sm font-medium text-gold-700">— Oksana, Founder of BN Education</figcaption>
        </figure>
      }
      items={principles}
    />
  );
}
