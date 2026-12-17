import { Metadata } from "next";
import { preprints, profile, publications } from "@/data/site";
import PublicationList from "@/components/PublicationList";

export const metadata: Metadata = {
  title: "Publications",
  description: `Publications by ${profile.name}.`,
};

function GroupHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="mb-6 border-t border-border pt-2 text-right text-[2rem] font-light text-[#828282]/60">
      {children}
    </h2>
  );
}

/** Preprints, then publications grouped by year, with a Google Scholar link. */
export default function PublicationsPage() {
  const years = Array.from(new Set(publications.map((p) => p.year))).sort(
    (a, b) => b - a,
  );

  return (
    <div className="mx-auto max-w-[930px] px-[15px] pb-12 pt-12">
      <header className="mb-8">
        <h1 className="text-[2.5rem] font-light leading-[1.2]">publications</h1>
        <p className="mt-1">publications in reversed chronological order.</p>
        {profile.googleScholar && (
          <p className="mt-2">
            <a
              href={profile.googleScholar}
              target="_blank"
              rel="noopener noreferrer"
              className="link"
            >
              Google Scholar profile
            </a>
          </p>
        )}
      </header>

      {preprints.length > 0 && (
        <section className="mb-8">
          <GroupHeading>preprints</GroupHeading>
          <PublicationList items={preprints} />
        </section>
      )}

      {years.length === 0 ? (
        <p>No publications so far...</p>
      ) : (
        years.map((year) => (
          <section key={year} className="mb-8">
            <GroupHeading>{year}</GroupHeading>
            <PublicationList
              items={publications.filter((p) => p.year === year)}
            />
          </section>
        ))
      )}
    </div>
  );
}
