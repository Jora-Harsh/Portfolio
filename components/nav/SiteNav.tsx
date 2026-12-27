import { profile } from "@/content/profile";

export function SiteNav() {
  return (
    <header className="sticky top-0 z-40 border-b border-line-soft bg-background">
      <nav
        aria-label="Primary"
        className="page-container flex h-14 items-center justify-between gap-4 md:h-16"
      >
        <a
          href="#top"
          className="inline-flex h-11 items-center rounded-full text-base font-semibold tracking-[-0.015em] text-foreground"
        >
          {profile.name}
        </a>

        <ul className="flex items-center gap-5 md:gap-8">
          {profile.nav.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="inline-flex h-11 items-center rounded-full text-small text-muted hover:text-foreground"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
