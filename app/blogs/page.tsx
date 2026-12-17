import BlogsPage from "../../components/BlogsPage";
import { getAllBlogsData } from "../../lib/mdxApi";
import { Metadata } from "next";
import fs from "fs";
import path from "path";
import matter from "gray-matter";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Notes on machine learning, software and life by Bimal Thapa Magar.",
  openGraph: {
    title: "Blog | Bimal Thapa Magar",
    description:
      "Notes on machine learning, software and life by Bimal Thapa Magar.",
  },
};

async function getBlogs() {
  try {
    const allSortedBlogs = await getAllBlogsData();

    if (allSortedBlogs && allSortedBlogs?.length > 0) {
      const blogsDirectory = path.join(process.cwd(), "blogs");
      const blogsWithContent = allSortedBlogs.map((blog) => {
        try {
          const fullPath = path.join(blogsDirectory, `${blog.slug}.mdx`);
          const source = fs.readFileSync(fullPath, "utf8");
          const { content } = matter(source);
          return {
            ...blog,
            content,
          };
        } catch (error) {
          console.error(`Error reading blog ${blog.slug}:`, error);
          return blog;
        }
      });
      return blogsWithContent;
    }
    return [];
  } catch (error) {
    console.error("Error fetching blogs:", error);
    return [];
  }
}

export default async function Blog() {
  const all_blogs = await getBlogs();
  return <BlogsPage allSortedBlogs={all_blogs} />;
}
