import { Hero } from "@/components/hero/Hero";
import { SiteNav } from "@/components/nav/SiteNav";
import { Projects } from "@/components/projects/Projects";

export default function HomePage() {
  return (
    <>
      <SiteNav />

      <main id="main">
        <Hero />

        <Projects />

        {/* PHASE-STUB: About, experience and skills section is built in Phase 4. */}
        <section id="about" aria-labelledby="about-heading" className="bg-surface">
          <div className="page-container py-section">
            <h2 id="about-heading" className="text-headline text-foreground">
              About and experience
            </h2>
            <p className="mt-4 max-w-[40ch] text-muted">
              About, the experience and education timeline, and skills are added
              in Phase 4.
            </p>
          </div>
        </section>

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
    </>
  );
}
