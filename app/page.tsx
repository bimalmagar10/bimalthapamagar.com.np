import Image from "next/image";
import Link from "next/link";
import { Metadata } from "next";
import { getAllBlogsData } from "@/lib/mdxApi";
import { formatShortDate } from "@/lib/utils";
import { profile, news, publications } from "@/data/site";
import PublicationList from "@/components/PublicationList";
import SocialLinks from "@/components/SocialLinks";

export const metadata: Metadata = {
  title: `${profile.name} | ${profile.role}, ${profile.university.name}`,
  description: profile.tagline,
  openGraph: {
    title: profile.name,
    description: profile.tagline,
  },
};

const linkClass = "link";

function SectionHeading({
  href,
  children,
}: {
  href?: string;
  children: React.ReactNode;
}) {
  return (
    <h2 className="mb-4 mt-10 text-[2rem] font-light leading-[1.2] after:mt-2 after:block after:h-[3px] after:w-10 after:rounded-full after:bg-[image:var(--brand-gradient)]">
      {href ? (
        <Link href={href} className="link-quiet">
          {children}
        </Link>
      ) : (
        children
      )}
    </h2>
  );
}

const LabName = () =>
  profile.lab.url ? (
    <a
      href={profile.lab.url}
      target="_blank"
      rel="noopener noreferrer"
      className={linkClass}
    >
      {profile.lab.name}
    </a>
  ) : (
    <>{profile.lab.name}</>
  );

/** Renders text with every mention of the lab name turned into a link. */
const WithLabLink = ({ text }: { text: string }) => {
  const parts = text.split(profile.lab.name);
  return (
    <>
      {parts.map((part, i) => (
        <span key={i}>
          {i > 0 && <LabName />}
          {part}
        </span>
      ))}
    </>
  );
};

/** News text: links the lab name and shows **marked** words in bold. */
const NewsText = ({ text }: { text: string }) => (
  <>
    {text.split("**").map((part, i) =>
      i % 2 === 1 ? (
        <strong key={i} className="font-bold">
          {part}
        </strong>
      ) : (
        <WithLabLink key={i} text={part} />
      )
    )}
  </>
);

const University = () => (
  <a
    href={profile.university.url}
    target="_blank"
    rel="noopener noreferrer"
    className={linkClass}
  >
    {profile.university.name}
  </a>
);

export default async function Home() {
  const recentBlogs = (await getAllBlogsData()).slice(0, 3);
  const selected = publications.filter((p) => p.selected);

  return (
    <div className="mx-auto max-w-[930px] px-[15px] pb-12 pt-12">
      {/* Intro: name, links and bio on the left; photo on the right at the same height */}
      <section className="grid gap-x-10 md:grid-cols-[minmax(0,1fr)_230px] md:grid-rows-[auto_1fr]">
        <header className="mb-4 text-center md:col-start-1 md:text-left">
          <h1 className="text-[clamp(2rem,10vw,2.5rem)] font-light leading-[1.2]">
            <span className="font-bold">{profile.firstName}</span>{" "}
            {profile.lastName}
          </h1>
          <SocialLinks
            showLabels
            className="mx-auto mt-3 justify-center max-[450px]:max-w-[300px] md:justify-start [&_svg]:h-[1.05rem] [&_svg]:w-[1.05rem]"
          />
        </header>

        {/* The md margins line the photo up with the letters of the first and last lines. */}
        <div className="relative mx-auto mb-6 mt-2 aspect-[5/6] w-full max-w-[280px] md:col-start-2 md:row-span-2 md:row-start-1 md:mb-[6px] md:mt-[10px] md:aspect-auto md:max-w-none">
          <Image
            src={profile.photo}
            alt={profile.name}
            fill
            sizes="(min-width: 768px) 480px, 280px"
            className="rounded-[0.25rem] object-cover shadow-[0_5px_11px_0_rgba(0,0,0,0.18),0_4px_15px_0_rgba(0,0,0,0.15)]"
            priority
          />
        </div>

        <div className="space-y-4 md:col-start-1">
          <p>
            I am an incoming PhD student at <University />, joining the{" "}
            <LabName /> starting Spring 2027. I work on how we can make
            autonomous systems <strong>safe</strong>,{" "}
            <strong>efficient</strong> and <strong>real-time</strong>.
            Currently, I am focused on bringing these properties to
            vision-language-action (VLA) models and world models.
          </p>
          <p>
            Before my PhD, I spent more than 3.5 years as a software engineer
            building scalable web applications. Outside of research I play
            guitar, write songs, and cook a wide range of South Asian dishes. I
            occasionally{" "}
            <Link href="/blogs" className={linkClass}>
              write
            </Link>{" "}
            about machine learning, software and life.
          </p>
        </div>
      </section>

      <article>
        {/* News */}
        {news.length > 0 && (
          <>
            <SectionHeading>news</SectionHeading>
            <table className="w-full border-collapse">
              <tbody>
                {news.map((item) => (
                  <tr key={`${item.date}-${item.text}`}>
                    <th
                      scope="row"
                      className="w-[20%] min-w-[110px] p-[0.3rem] text-left align-top font-bold"
                    >
                      {item.date}
                    </th>
                    <td className="p-[0.3rem]">
                      <NewsText text={item.text} />
                      {item.link && (
                        <>
                          {" "}
                          <a
                            href={item.link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={linkClass}
                          >
                            {item.link.label}
                          </a>
                        </>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </>
        )}

        {/* Latest posts */}
        {recentBlogs.length > 0 && (
          <>
            <SectionHeading href="/blogs">latest posts</SectionHeading>
            <table className="w-full border-collapse">
              <tbody>
                {recentBlogs.map((blog) => (
                  <tr key={blog.slug}>
                    <th
                      scope="row"
                      className="w-[20%] min-w-[110px] p-[0.3rem] text-left align-top font-bold"
                    >
                      {formatShortDate(blog.date)}
                    </th>
                    <td className="p-[0.3rem]">
                      <Link href={`/blogs/${blog.slug}`} className={linkClass}>
                        {blog.title}
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </>
        )}

        {/* Selected publications: entries in data/site.ts with selected: true */}
        <SectionHeading href="/publications">selected publications</SectionHeading>
        {selected.length > 0 ? (
          <div className="mt-4">
            <PublicationList items={selected} />
          </div>
        ) : (
          <p className="p-[0.3rem]">No publications so far...</p>
        )}
      </article>
    </div>
  );
}
