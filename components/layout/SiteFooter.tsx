import { profile } from "@/content/profile";

export function SiteFooter() {
  return (
    <footer className="border-t border-line-soft">
      <div className="page-container py-8">
        <p className="text-small text-muted">© 2026 {profile.name}</p>
      </div>
    </footer>
  );
}
