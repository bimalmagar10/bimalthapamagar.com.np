"use client";

import { useState } from "react";
import Link from "next/link";
import { BlogPost } from "@/lib/mdxApi";
import { formatShortDate, getReadingTime } from "@/lib/utils";

interface BlogsPageProps {
  allSortedBlogs: BlogPost[];
}

const CATS = ["tech", "life"] as const;
type Cat = (typeof CATS)[number];

function getBlogCategory(blog: BlogPost): Cat {
  if (blog.category) {
    const c = String(blog.category).toLowerCase();
    return c === "life" || c === "personal" ? "life" : "tech";
  }
  const tags = blog.tags ?? [];
  const lifeTerms = ["life", "personal", "relationship", "love", "mental"];
  return tags.some((t) => lifeTerms.includes(t.toLowerCase())) ? "life" : "tech";
}

/** Blog index: a plain dated list of posts, with a category filter. */
export default function BlogsPage({ allSortedBlogs }: BlogsPageProps) {
  const [activeCat, setActiveCat] = useState<Cat | null>(null);

  const cats = CATS.filter((c) =>
    allSortedBlogs.some((blog) => getBlogCategory(blog) === c),
  );
  const filters: (Cat | null)[] = [null, ...cats];
  const filtered = allSortedBlogs.filter(
    (blog) => !activeCat || getBlogCategory(blog) === activeCat,
  );

  return (
    <div className="mx-auto max-w-[930px] px-[15px] pb-12 pt-12">
      <header className="mb-8">
        <h1 className="text-[2.5rem] font-light leading-[1.2]">blog</h1>
        <p className="mt-1">notes on machine learning, software and life.</p>
        {cats.length > 1 && (
          <div className="mt-3 flex gap-4">
            {filters.map((c) => (
              <button
                key={c ?? "all"}
                type="button"
                onClick={() => setActiveCat(c)}
                aria-pressed={activeCat === c}
                className="link-quiet cursor-pointer"
              >
                {c ?? "all"}
              </button>
            ))}
          </div>
        )}
      </header>

      <ul className="border-t border-border">
        {filtered.map((blog) => (
          <li
            key={blog.slug}
            className="gap-x-6 border-b border-border py-4 sm:grid sm:grid-cols-[110px_1fr]"
          >
            <time
              dateTime={blog.date}
              className="text-[0.875rem] leading-6 text-muted-foreground"
            >
              {formatShortDate(blog.date)}
            </time>
            <div>
              <h2 className="text-[1.05rem] font-normal leading-6">
                <Link href={`/blogs/${blog.slug}`} className="link-quiet">
                  {blog.title}
                </Link>
              </h2>
              <p className="mt-1 text-[0.8rem] text-muted-foreground">
                {blog.content && <>{getReadingTime(blog.content)} · </>}
                {getBlogCategory(blog)}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
