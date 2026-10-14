import type { StaticImageData } from "next/image";
import backRowImage from "@/assets/images/stories/back-row.jpg";
import newCountryImage from "@/assets/images/stories/new-country.jpg";
import rightSchoolImage from "@/assets/images/stories/right-school.jpg";
import medicineImage from "@/assets/images/stories/medicine.jpg";
import readingImage from "@/assets/images/stories/reading.jpg";
import portfolioImage from "@/assets/images/stories/portfolio.jpg";
import videoImage from "@/assets/images/stories/video-first-term.jpg";
import { routes } from "./site";

/** "Our Stories" — client cases. Names, photos and identifying details are never published. */

export const situations = [
  "Moving to another country",
  "Choosing a boarding school",
  "Lost interest in learning",
  "Preparing for university",
] as const;

export type Situation = (typeof situations)[number];

export type StorySection = { label: string; paragraphs: string[] };

export type Story = {
  slug: string;
  title: string;
  excerpt: string;
  /** Tags: age, route, service. PLACEHOLDER values until the client confirms them. */
  age: string;
  route: string;
  service: { label: string; href: string };
  situations: Situation[];
  image: StaticImageData;
  quote: { text: string; source: string };
  readingTime: string;
  sections: StorySection[];
  closing: string[];
  /** Placeholder card — links to the published story until its own text exists. */
  placeholder?: boolean;
  /** The story is told on video — the card shows a play button over the photo. */
  video?: boolean;
};

const backRow: Story = {
  slug: "the-boy-from-the-back-row",
  title: "The Boy from the Back Row",
  excerpt:
    "He barely studied and showed no interest in anything at school. In our diagnostics we saw strong potential in IT. A year and a half later, at an American STEM school, came the best report of his entire education.",
  age: "Age 14",
  route: "Germany → USA",
  service: { label: "Boarding Schools", href: routes.boardingSchools },
  situations: ["Lost interest in learning", "Choosing a boarding school"],
  image: backRowImage,
  quote: { text: "He has a rare, truly unusual way of thinking.", source: "From the school report" },
  readingTime: "2 min read",
  sections: [
    {
      label: "Where the family started",
      paragraphs: [
        "The parents came to us with a worry many families know. Their son sat in the back row, barely studied and showed no interest in anything at school. Teachers didn’t know what to do, and at home every conversation about grades ended in an argument.",
      ],
    },
    {
      label: "What we saw",
      paragraphs: [
        "The diagnostics showed that he did care. He simply wasn’t interested in what he was being offered. When the conversation turned to technology, a different person sat in front of us: focused, quick, full of his own ideas.",
        "We saw strong potential in IT and suggested an American school with a STEM programme.",
      ],
    },
    {
      label: "Where he is now",
      paragraphs: [
        "A year and a half later the school sent a report — the best of his entire education. The same boy, only now he is in the right place.",
      ],
    },
  ],
  closing: ["Every child is talented.", "This talent could easily have gone unnoticed."],
};

/** PLACEHOLDER cards — they open the published story until their own texts arrive. */
const placeholders: Omit<Story, "quote" | "readingTime" | "sections" | "closing" | "slug">[] = [
  {
    title: "A New Country at Fifteen",
    excerpt:
      "The family relocated mid-year, and their daughter had to change school, language and friends at once. We found a school that met her where she was — and a curator who stayed close through the first term.",
    age: "Age 15",
    route: "UAE → Switzerland",
    service: { label: "Academic Support", href: routes.academicSupport },
    situations: ["Moving to another country"],
    image: newCountryImage,
    placeholder: true,
  },
  {
    title: "The Right School, Not the Famous One",
    excerpt:
      "The parents had a list of the best-known names. After the diagnostics we suggested a smaller boarding school with a strong science programme. Two years on, he leads the school’s research club.",
    age: "Age 13",
    route: "Germany → UK",
    service: { label: "Boarding Schools", href: routes.boardingSchools },
    situations: ["Choosing a boarding school"],
    image: rightSchoolImage,
    placeholder: true,
  },
  {
    title: "From Doubts to a Medical School Offer",
    excerpt:
      "She wanted medicine but didn’t believe she could get in. A two-year plan, the right tutors and an admissions officer audit turned the doubt into an offer.",
    age: "Age 17",
    route: "Italy → UK",
    service: { label: "University Admissions", href: routes.universityAdmissions },
    situations: ["Preparing for university"],
    image: medicineImage,
    placeholder: true,
  },
  {
    title: "When Reading Became a Choice Again",
    excerpt:
      "Good grades, no motivation. Over a year of guidance he discovered a real interest in history and politics — and chose his university direction himself.",
    age: "Age 16",
    route: "France → USA",
    service: { label: "Academic Support", href: routes.academicSupport },
    situations: ["Lost interest in learning", "Preparing for university"],
    image: readingImage,
    placeholder: true,
  },
  {
    title: "A Portfolio Built Step by Step",
    excerpt:
      "Drawing was “just a hobby”. A summer programme in Florence and a portfolio built with a tutor became the start of an application to a leading art school.",
    age: "Age 17",
    route: "Spain → Italy",
    service: { label: "University Admissions", href: routes.universityAdmissions },
    situations: ["Preparing for university"],
    image: portfolioImage,
    placeholder: true,
  },
];

/**
 * Video story — its own page with a play button on the main photo. The film itself is a
 * PLACEHOLDER until the client sends it; the text below accompanies the video.
 */
const firstTerm: Story = {
  slug: "first-term-in-her-own-words",
  title: "First Term, in Her Own Words",
  excerpt:
    "A short film from a family we guided through a move to a UK boarding school: the first term, told by their daughter — new friends, new subjects and finding her place.",
  age: "Age 13",
  route: "Spain → UK",
  service: { label: "Boarding Schools", href: routes.boardingSchools },
  situations: ["Moving to another country", "Choosing a boarding school"],
  image: videoImage,
  video: true,
  quote: { text: "I thought I would be the new girl for a year. It took about three weeks.", source: "From the film" },
  readingTime: "4 min video",
  sections: [
    {
      label: "Where the family started",
      paragraphs: [
        "A new job in London meant the family had to move within months. Their daughter was leaving her friends, her language and a school she loved — and she was not sure she wanted to go.",
      ],
    },
    {
      label: "What we did",
      paragraphs: [
        "We looked for a school that would feel like a community, not just a timetable: small boarding houses, a strong languages department and staff who check in every day.",
        "We visited three schools together. She chose the last one herself.",
      ],
    },
    {
      label: "Her first term",
      paragraphs: [
        "In the film she talks about the first weeks — homesick evenings, a housemistress who noticed, and the day she realised she had friends. By December she was helping new girls settle in.",
      ],
    },
  ],
  closing: ["Every child is talented.", "The right place lets it show."],
};

export const featuredStory = backRow;

export const stories: Story[] = [
  backRow,
  firstTerm,
  ...placeholders.map((p) => ({ ...backRow, ...p, slug: backRow.slug })),
];

export const storyHref = (slug: string) => `${routes.stories}/${slug}`;
export const publishedStories = [backRow, firstTerm];
export const findStory = (slug: string) => publishedStories.find((s) => s.slug === slug);
