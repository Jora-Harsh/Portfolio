import { profile } from "@/content/profile";

export function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="bg-surface">
      <div className="page-container py-section">
        <div className="grid gap-6 lg:grid-cols-12 lg:gap-8">
          <h2
            id="about-heading"
            className="text-headline text-foreground lg:col-span-4"
          >
            About and experience
          </h2>
          <p className="max-w-[45ch] text-body text-foreground lg:col-span-8">
            {profile.about}
          </p>
        </div>

        <div className="mt-12 grid gap-12 border-t border-line-soft pt-8 md:mt-16 md:pt-10 xl:grid-cols-12 xl:gap-8">
          <div className="xl:col-span-7">
            <h3 className="text-eyebrow text-muted">Experience</h3>
            <ol className="mt-6">
              {profile.experience.map((job, index) => (
                <li
                  key={`${job.role}-${job.company}`}
                  className={
                    index === 0
                      ? undefined
                      : "mt-8 border-t border-line-soft pt-8"
                  }
                >
                  <div className="grid gap-2 md:grid-cols-[11rem_minmax(0,1fr)] md:gap-8">
                    <p className="text-small tabular-nums text-muted md:pt-1">
                      {job.period}
                    </p>
                    <div>
                      <h4 className="text-body font-semibold text-foreground">
                        {job.role}
                      </h4>
                      <p className="mt-1 text-small text-muted">{job.company}</p>
                      <ul className="mt-4 space-y-2 text-body text-foreground">
                        {job.points.map((point) => (
                          <li key={point} className="flex gap-4">
                            <span
                              aria-hidden="true"
                              className="mt-[0.62em] h-1.5 w-1.5 shrink-0 rounded-full bg-muted"
                            />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="xl:col-span-5">
            <h3 className="text-eyebrow text-muted">Education</h3>
            <ol className="mt-6">
              {profile.education.map((item, index) => (
                <li
                  key={`${item.degree}-${item.institution}`}
                  className={
                    index === 0
                      ? undefined
                      : "mt-6 border-t border-line-soft pt-6"
                  }
                >
                  <div className="grid gap-2 md:grid-cols-[11rem_minmax(0,1fr)] md:gap-8">
                    <p className="text-small tabular-nums text-muted md:pt-1">
                      {item.period}
                    </p>
                    <div>
                      <h4 className="text-body font-semibold text-foreground">
                        {item.degree}
                      </h4>
                      <p className="mt-1 text-small text-muted">
                        {item.institution}
                      </p>
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <div className="mt-12 border-t border-line-soft pt-8 md:mt-16 md:pt-10">
          <h3 className="text-eyebrow text-muted">Skills</h3>
          <ul className="mt-6 space-y-2 text-body">
            {profile.skills.map((skill) => (
              <li key={skill.label}>
                <span className="font-medium text-foreground">
                  {skill.label}:
                </span>{" "}
                <span className="text-muted">{skill.items}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
