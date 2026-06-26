import { Navbar } from "@/components/layout/Navbar";
import { Hero } from "@/components/sections/Hero";
import { SectionDivider } from "@/components/ui/SectionDivider";
import { FeaturedProjects } from "@/components/sections/FeaturedProjects";
import { AboutPreview } from "@/components/sections/AboutPreview";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <SectionDivider />
        <FeaturedProjects />
        <SectionDivider />
        <AboutPreview />
        <SectionDivider />
        <Contact />
      </main>
    </>
  );
}
