import { About } from "@/components/about/About";
import { Contact } from "@/components/contact/Contact";
import { Hero } from "@/components/hero/Hero";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteNav } from "@/components/nav/SiteNav";
import { Projects } from "@/components/projects/Projects";

export default function HomePage() {
  return (
    <>
      <SiteNav />

      <main id="main">
        <Hero />

        <Projects />

        <About />

        <Contact />
      </main>

      <SiteFooter />
    </>
  );
}
