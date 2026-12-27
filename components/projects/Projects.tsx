import { profile } from "@/content/profile";
import { getProjectScreenshots } from "@/lib/screenshots";
import {
  MainScreenshot,
  MainScreenshotPlaceholder,
  SecondaryScreenshot,
} from "@/components/projects/ProjectMedia";
import { ProjectShowcase } from "@/components/projects/ProjectShowcase";

export function Projects() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-t border-line-soft"
    >
      <div className="page-container py-section">
        <h2 id="projects-heading" className="text-headline text-foreground">
          Projects
        </h2>

        <div className="mt-16 md:mt-20">
          {profile.projects.map((project, index) => {
            const { main, secondary } = getProjectScreenshots(project);
            const titleId = `project-${project.slug}-title`;

            return (
              <article
                key={project.slug}
                aria-labelledby={titleId}
                className={
                  index === 0
                    ? undefined
                    : "mt-24 border-t border-line-soft pt-24 md:mt-32 md:pt-32"
                }
              >
                {main ? (
                  <ProjectShowcase>
                    <MainScreenshot screenshot={main} />
                  </ProjectShowcase>
                ) : (
                  <MainScreenshotPlaceholder projectName={project.name} />
                )}

                <div className="mt-8 grid gap-8 md:mt-12 md:grid-cols-12 md:gap-10">
                  <header className="md:col-span-5">
                    <p
                      aria-hidden="true"
                      className="text-small font-medium tabular-nums tracking-[0.12em] text-muted"
                    >
                      {String(index + 1).padStart(2, "0")}
                    </p>
                    <h3
                      id={titleId}
                      className="mt-3 text-title text-foreground"
                    >
                      {project.name}
                    </h3>
                    <p className="mt-2 max-w-[36ch] text-body text-muted">
                      {project.summary}
                    </p>
                  </header>

                  <div className="md:col-span-7">
                    <ul className="space-y-3 text-body text-foreground">
                      {project.features.map((feature) => (
                        <li key={feature} className="flex gap-4">
                          <span
                            aria-hidden="true"
                            className="mt-[0.62em] h-1.5 w-1.5 shrink-0 rounded-full bg-muted"
                          />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>

                    <p className="mt-6 text-small text-muted">
                      <span className="font-medium text-foreground">Tech:</span>{" "}
                      {project.tech.join(", ")}
                    </p>

                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group mt-3 inline-flex min-h-11 items-center gap-2 rounded-full text-[1.0625rem] font-medium text-accent hover:text-accent-hover"
                    >
                      Visit live site
                      <svg
                        aria-hidden="true"
                        focusable="false"
                        viewBox="0 0 16 16"
                        fill="none"
                        className="h-4 w-4 motion-safe:transition-transform motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5"
                      >
                        <path
                          d="M4.5 11.5 11.5 4.5M5.75 4.5h5.75v5.75"
                          stroke="currentColor"
                          strokeWidth="1.6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                      <span className="sr-only">
                        {" "}
                        for {project.name} (opens in a new tab)
                      </span>
                    </a>
                  </div>
                </div>

                {secondary.length > 0 && (
                  <div className="mt-12 grid gap-x-6 gap-y-10 sm:grid-cols-2 md:mt-16 md:gap-x-8 md:gap-y-12">
                    {secondary.map((screenshot) => (
                      <SecondaryScreenshot
                        key={screenshot.file}
                        screenshot={screenshot}
                      />
                    ))}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
