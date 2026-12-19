import { About } from "@/components/about";
import { ContactFooter } from "@/components/contact-footer";
import { Experience } from "@/components/experience";
import { Hero } from "@/components/hero";
import { MobileStory } from "@/components/mobile-story";
import { Projects } from "@/components/projects";
import { ScrollReveals } from "@/components/reveal";
import { Services } from "@/components/services";

export default function Home() {
  return (
    <main>
      <Hero />
      <About />
      <Projects />
      <Services />
      <Experience />
      <ContactFooter />
      <ScrollReveals />
      <MobileStory />
    </main>
  );
}
