import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { About } from "@/components/sections/About";
import { AcademicCentre } from "@/components/sections/AcademicCentre";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { Events } from "@/components/sections/Events";
import { Hero } from "@/components/sections/Hero";
import { PartnersStrip } from "@/components/sections/PartnersStrip";
import { Process } from "@/components/sections/Process";
import { Services } from "@/components/sections/Services";
import { UniversitiesCarousel } from "@/components/sections/schools/UniversitiesCarousel";

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <PartnersStrip />
        <Services />
        <AcademicCentre />
        <Process />
        <About />
        <Events />
        <UniversitiesCarousel className="bg-white" />
        <CtaBanner />
      </main>
      <Footer />
    </>
  );
}
