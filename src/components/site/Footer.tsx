import { Link } from "@tanstack/react-router";
import { profile } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="border-t border-border py-14">
      <div className="shell grid gap-10 md:grid-cols-[1.2fr_1fr_1fr]">
        <div>
          <p className="font-display text-2xl">{profile.name}</p>
          <p className="mt-2 max-w-xs text-sm text-muted-foreground">
            {profile.title} — building and explaining AI-native systems.
          </p>
          <p className="label mt-6">{profile.availability}</p>
        </div>

        <nav aria-label="Footer">
          <p className="label">Navigate</p>
          <ul className="mt-4 space-y-2 text-sm">
            {["work", "about", "services", "process", "contact"].map((h) => (
              <li key={h}>
                <Link
                  to="/"
                  hash={h}
                  className="link-underline text-muted-foreground capitalize hover:text-foreground"
                >
                  {h}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="label">Contact</p>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <a href={`mailto:${profile.email}`} className="link-underline break-all">
                {profile.email}
              </a>
            </li>
            {profile.links
              .filter((l) => !l.href.startsWith("mailto:"))
              .map((l) => (
                <li key={l.label}>
                  <a href={l.href} target="_blank" rel="noreferrer" className="link-underline">
                    {l.label} ↗
                  </a>
                </li>
              ))}
          </ul>
        </div>
      </div>

      <div className="shell mt-12 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-6">
        <p className="label">
          © {new Date().getFullYear()} {profile.name}
        </p>
        <p className="label">{profile.location}</p>
      </div>
    </footer>
  );
}
