import { profile } from "@/content/profile";
import { HeroPortrait } from "@/components/hero/HeroPortrait";
import { ButtonLink } from "@/components/ui/Button";

export function Hero() {
  const nameParts = profile.name.split(" ");
  const surname = nameParts.length > 1 ? nameParts.pop() : "";
  const givenName = nameParts.join(" ");

  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="flex min-h-[calc(100svh-3.5rem)] flex-col justify-center pb-16 pt-12 md:min-h-[calc(100svh-4rem)] md:pb-24 md:pt-16"
    >
      <div className="page-container grid items-center gap-x-12 gap-y-12 lg:grid-cols-[minmax(0,1fr)_20rem] xl:grid-cols-[minmax(0,1fr)_22.5rem] xl:gap-x-20">
        <div className="hero-enter min-w-0">
          <p className="text-eyebrow text-muted">
            <span>{profile.role}</span>
            <span aria-hidden="true" className="mx-2 hidden sm:inline">
              ·
            </span>
            <span className="block sm:inline">{profile.location}</span>
          </p>

          <h1 id="hero-title" className="mt-6 text-display text-foreground">
            {givenName ? (
              <>
                {givenName} <span className="text-accent">{surname}</span>
              </>
            ) : (
              profile.name
            )}
          </h1>

          <p className="mt-6 max-w-[18em] text-balance text-lead text-foreground">
            {profile.hero.line}
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-3 md:mt-12 md:gap-4">
            <ButtonLink href="#projects" variant="primary">
              {profile.hero.actions.viewProjects}
            </ButtonLink>
            <ButtonLink href={profile.links.resume} download variant="secondary">
              {profile.hero.actions.downloadResume}
            </ButtonLink>
          </div>
        </div>

        <HeroPortrait />
      </div>
    </section>
  );
}
