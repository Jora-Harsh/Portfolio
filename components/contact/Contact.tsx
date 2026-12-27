import { profile } from "@/content/profile";
import { CopyEmailButton } from "@/components/contact/CopyEmailButton";
import { ButtonLink } from "@/components/ui/Button";

const socialLinks = [
  { label: profile.contact.links.linkedin, href: profile.links.linkedin },
  { label: profile.contact.links.github, href: profile.links.github },
];

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-heading">
      <div className="page-container py-section">
        <div className="grid gap-6 lg:grid-cols-12 lg:gap-8">
          <h2
            id="contact-heading"
            className="text-headline text-foreground lg:col-span-4"
          >
            Contact
          </h2>

          <div className="lg:col-span-8">
            <p className="max-w-[38ch] text-balance text-lead text-foreground">
              {profile.contact.line}
            </p>

            <p className="mt-6 md:mt-8">
              <a
                href={`mailto:${profile.email}`}
                className="inline-block max-w-full break-words py-2.5 text-title text-accent underline decoration-1 underline-offset-[0.2em] hover:text-accent-hover hover:decoration-2"
              >
                {profile.email}
              </a>
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3 md:mt-8 md:gap-4">
              <CopyEmailButton
                email={profile.email}
                labels={profile.contact.copy}
              />

              {socialLinks.map((link) => (
                <ButtonLink
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="secondary"
                  className="group gap-2"
                >
                  {link.label}
                  <svg
                    aria-hidden="true"
                    focusable="false"
                    viewBox="0 0 16 16"
                    fill="none"
                    className="h-4 w-4 shrink-0 motion-safe:transition-transform motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5"
                  >
                    <path
                      d="M4.5 11.5 11.5 4.5M5.75 4.5h5.75v5.75"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span className="sr-only"> (opens in a new tab)</span>
                </ButtonLink>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
