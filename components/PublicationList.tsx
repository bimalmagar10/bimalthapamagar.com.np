import { profile, type Publication } from "@/data/site";

export default function PublicationList({ items }: { items: Publication[] }) {
  return (
    <ol className="space-y-6">
      {items.map((pub) => (
        <li key={`${pub.title}-${pub.year}`} className="flex gap-4">
          <div className="hidden w-[76px] flex-shrink-0 pt-[3px] sm:block">
            {pub.abbr && (
              <span className="inline-block w-full rounded-[3px] bg-[var(--brand-accent)] px-1.5 py-[3px] text-center text-[11px] font-bold leading-tight text-[var(--brand-foreground)]">
                {pub.abbr}
              </span>
            )}
          </div>
          <div className="min-w-0 flex-1">
            <h3 className="text-[1rem] font-medium leading-snug">
              {pub.title}
            </h3>
            <p className="mt-1 text-[1rem] leading-relaxed">
              {pub.authors.map((author, i) => (
                <span key={author}>
                  {author === profile.name ? (
                    <span className="text-foreground underline underline-offset-[3px]">
                      {author}
                    </span>
                  ) : (
                    author
                  )}
                  {i < pub.authors.length - 1 && ", "}
                </span>
              ))}
            </p>
            <p className="text-[1rem] italic">
              {[pub.venue, pub.location, pub.year].filter(Boolean).join(", ")}
            </p>
            {pub.links && pub.links.length > 0 && (
              <div className="mt-2 flex flex-wrap gap-2">
                {pub.links.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-[3px] border border-foreground/70 px-2 py-[1px] text-[11px] font-normal uppercase tracking-[0.04em] transition-colors hover:border-[var(--brand)] hover:bg-[var(--brand)] hover:text-[var(--brand-foreground)]"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            )}
          </div>
        </li>
      ))}
    </ol>
  );
}
