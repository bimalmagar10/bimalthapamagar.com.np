import { getBlogBySlugRaw, getAllBlogSlugs } from "../../../lib/mdxApi";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import { formatDisplayDate, getReadingTime } from "@/lib/utils";
import { MDXRemote } from "next-mdx-remote/rsc";
import rehypeSlug from "rehype-slug";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import { BackButton } from "@/components/back-button";
import { getMDXComponents } from "@/components/mdxComponents";
import { Calendar, Tag } from "lucide-react";
import rehypeHighlight from "rehype-highlight";
import remarkGfm from "remark-gfm";
import rehypeCodeTitles from "rehype-code-titles";

interface PageProps {
  params: Promise<{ slug: string }>;
}

// Only published posts exist; every other slug is a 404.
export const dynamicParams = false;

// Generate static params for all published blog posts
export async function generateStaticParams() {
  const slugs = await getAllBlogSlugs();
  return slugs.map((slug) => ({
    slug: slug,
  }));
}

// Generate metadata for SEO
export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;

  try {
    const post = await getBlogBySlugRaw(slug);
    const title = String(post?.matters?.title || "Blog Post");
    const shortTitle = title.split(" ").slice(0, 4).join(" ");
    const description = String(
      post?.matters?.description || `Read about ${title}`
    );
    const publishedTime = String(post?.matters?.date || "");
    const tags = Array.isArray(post?.matters?.tags) ? post?.matters?.tags : [];

    return {
      title: `${shortTitle}${title.split(" ").length > 4 ? "..." : ""}`,
      description: description,
      openGraph: {
        title: `Blog: ${title}`,
        description: description,
        type: "article",
        publishedTime: publishedTime,
        tags: tags,
      },
    };
    //eslint-disable-next-line @typescript-eslint/no-unused-vars
  } catch (_error) {
    return {
      title: "Blog Post Not Found",
      description: "The requested blog post could not be found",
    };
  }
}

export default async function SingleBlog({ params }: PageProps) {
  const { slug } = await params;

  try {
    const post = await getBlogBySlugRaw(slug);
    const { matters, source } = post;

    if (!post) {
      notFound();
    }

    const title = String(matters.title || "");
    const date = String(matters.date || "");
    const description = String(matters.description || "");
    const shortTheme = String(matters.shortTheme || "");
    const tags = Array.isArray(matters.tags) ? matters.tags : [];

    return (
      <div className="mx-auto max-w-[930px] px-[15px] pb-12 pt-8">
        <div className="mb-4">
          <BackButton />
        </div>
        <div>
          <header className="mb-8">
            <h1 className="text-[1.75rem] font-normal leading-[1.3]">{title}</h1>
            <p className="mt-2 text-[0.875rem] text-muted-foreground">
              {date && <>Created on {formatDisplayDate(date)}</>}
              {source && <> &nbsp; · &nbsp; {getReadingTime(source)}</>}
            </p>
            <p className="mt-1 flex flex-wrap items-center gap-1.5 text-[0.875rem] text-muted-foreground">
              {date && (
                <>
                  <Calendar className="h-3.5 w-3.5" />
                  {date.slice(0, 4)}
                </>
              )}
              {tags.length > 0 && (
                <>
                  <span className="px-1.5">·</span>
                  <Tag className="h-3.5 w-3.5" />
                  {tags.join(", ")}
                </>
              )}
            </p>
            {(description || shortTheme) && (
              <p className="mt-4 text-muted-foreground">
                {description || shortTheme}
              </p>
            )}
          </header>
          <article className="prose dark:prose-invert max-w-none text-[15px] prose-headings:font-playfair prose-headings:font-bold prose-h1:text-3xl prose-h1:mb-4 prose-h2:text-2xl prose-h2:mt-8 prose-h2:mb-4 prose-h3:text-xl prose-h3:mt-6 prose-h3:mb-3 prose-p:text-[15px] prose-p:text-foreground prose-p:leading-relaxed prose-p:mb-4 prose-strong:text-foreground prose-strong:font-semibold prose-em:text-foreground prose-code:text-foreground prose-code:bg-muted prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded prose-code:font-jetbrains prose-code:text-[15px] prose-code:before:content-none prose-code:after:content-none prose-pre:bg-muted prose-pre:border prose-pre:border-border prose-pre:font-jetbrains prose-pre:text-[15px] prose-a:text-foreground prose-a:no-underline hover:prose-a:underline prose-blockquote:text-[15px] prose-blockquote:border-l-primary prose-blockquote:bg-muted/50 prose-blockquote:py-2 prose-ul:my-4 prose-ol:my-4 prose-li:my-1 prose-li:text-[15px] prose-img:rounded-lg prose-img:border prose-img:border-border prose-hr:border-border prose-table:border prose-table:border-border prose-th:bg-muted prose-th:text-[15px] prose-td:border prose-td:text-[15px] prose-td:border-border ">
            <MDXRemote
              source={source}
              options={{
                mdxOptions: {
                  remarkPlugins: [remarkGfm],
                  rehypePlugins: [
                    rehypeCodeTitles,
                    rehypeSlug,
                    rehypeAutolinkHeadings,
                    rehypeHighlight,
                  ],
                },
              }}
              components={getMDXComponents()}
            />
          </article>
        </div>
      </div>
    );
  } catch (error) {
    console.error(`Error loading blog post ${slug}:`, error);
    notFound();
  }
}
