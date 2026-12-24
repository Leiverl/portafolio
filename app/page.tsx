import { Navbar } from "@/components/sections/navbar";
import { Hero } from "@/components/sections/hero";
import { About } from "@/components/sections/about";
import { Projects } from "@/components/sections/projects";
import { Skills } from "@/components/sections/skills";
import { Extra } from "@/components/sections/extra";
import { Publication } from "@/components/sections/publication";
import { Contact } from "@/components/sections/contact";
import { Footer } from "@/components/sections/footer";

export default function Home() {
  return (
    <main className="flex-1 bg-background">
      <Navbar />
      <Hero />
      <About />
      <Projects />
      <Skills />
      <Extra />
      <Publication />
      <Contact />
      <Footer />
    </main>
  );
}