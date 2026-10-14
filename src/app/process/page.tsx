import type { Metadata } from "next";
import heroImage from "@/assets/images/process/hero.jpg";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { PageHero } from "@/components/layout/PageHero";
import { Approach } from "@/components/sections/Approach";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { PartnersStrip } from "@/components/sections/PartnersStrip";
import { Resources } from "@/components/sections/process/Resources";
import { routes } from "@/content/site";

export const metadata: Metadata = {
  title: "Our Process",
  description: "Child first, school second — the principles behind every recommendation, and documents to support your application journey.",
};

export default function ProcessPage() {
  return (
    <>
      <Header />
      <main>
        <PageHero
          crumbs={[{ label: "Home", href: routes.home }, { label: "Process" }]}
          title={
            <>
              How We <em>Work</em>
            </>
          }
          description="Child first, school second — the principles behind every recommendation, and the documents to support your application journey."
          image={heroImage}
        />
        <PartnersStrip />
        <Approach />
        <Resources />
        <CtaBanner />
      </main>
      <Footer />
    </>
  );
}
