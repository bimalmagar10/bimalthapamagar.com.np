import { profile } from "@/data/site";

const icons = {
  email: (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <polyline points="22,6 12,13 2,6" />
    </svg>
  ),
  github: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
    </svg>
  ),
  linkedin: (
    <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  ),
  scholar: (
    <svg width="21" height="21" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 3 1 9l4 2.18v6L12 21l7-3.82v-6l2-1.09V17h2V9L12 3zm6.82 6L12 12.72 5.18 9 12 5.28 18.82 9zM17 15.99l-5 2.73-5-2.73v-3.72L12 15l5-2.73v3.72z" />
    </svg>
  ),
  cv: (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <polyline points="14 2 14 8 20 8" />
      <line x1="8" y1="13" x2="16" y2="13" />
      <line x1="8" y1="17" x2="16" y2="17" />
    </svg>
  ),
};

export default function SocialLinks({
  className = "",
  showLabels = false,
}: {
  className?: string;
  /** Render "icon + name" text links instead of bare icons. */
  showLabels?: boolean;
}) {
  const links = [
    { key: "scholar", label: "Google Scholar", href: profile.googleScholar },
    { key: "email", label: "Email", href: `mailto:${profile.email}` },
    { key: "linkedin", label: "LinkedIn", href: profile.linkedin },
    { key: "github", label: "GitHub", href: profile.github },
    { key: "cv", label: "CV", href: profile.cv },
  ].filter((l) => l.href && l.href !== "mailto:") as {
    key: keyof typeof icons;
    label: string;
    href: string;
  }[];

  return (
    <div className={`flex flex-wrap items-center gap-x-5 gap-y-2 ${className}`}>
      {links.map((link) => {
        const external = link.href.startsWith("http");
        return (
          <a
            key={link.key}
            href={link.href}
            aria-label={link.label}
            title={link.label}
            {...(external
              ? { target: "_blank", rel: "noopener noreferrer" }
              : {})}
            className={
              showLabels
                ? "link flex items-center gap-1.5"
                : "flex text-muted-foreground transition-colors hover:text-foreground"
            }
          >
            {icons[link.key]}
            {showLabels && <span>{link.label}</span>}
          </a>
        );
      })}
    </div>
  );
}
