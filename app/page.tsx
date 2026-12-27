import { About } from "@/components/about/About";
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

        {/* PHASE-STUB: Contact section and form are built in Phase 5. */}
        <section id="contact" aria-labelledby="contact-heading">
          <div className="page-container py-section">
            <h2 id="contact-heading" className="text-headline text-foreground">
              Contact
            </h2>
            <p className="mt-4 max-w-[40ch] text-muted">
              Contact details and the message form are added in Phase 5.
            </p>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
