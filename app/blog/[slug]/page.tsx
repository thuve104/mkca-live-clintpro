import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getBlog, getBlogs } from "@/lib/queries";

// Served ready-made and refreshed in the background, so visitors never wait for the database.
export const revalidate = 60;

export async function generateStaticParams() {
  return (await getBlogs()).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const blog = await getBlog(slug);
  if (!blog) return { title: "Blog | MKCA" };
  return {
    title: `${blog.title} | MKCA Blog`,
    description: blog.excerpt || blog.title,
  };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const blog = await getBlog(slug);
  if (!blog) notFound();

  return (
    <main className="light bg-white">
    <article className="pt-32 pb-24 px-5">
      <div className="max-w-3xl mx-auto">
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-slate-400 hover:text-chess-accent transition-colors mb-8 text-sm font-semibold"
        >
          <i className="fas fa-arrow-left"></i> Back to Blog
        </Link>

        <div className="flex items-center gap-3 mb-6 text-base text-slate-400">
          {blog.category && <span className="text-chess-accent">{blog.category}</span>}
          {blog.author && <span>{blog.author}</span>}
          {blog.createdAt && <span>{new Date(blog.createdAt).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}</span>}
        </div>

        <h1 className="h-lg mb-8">
          {blog.title}
        </h1>

        {blog.image && (
          <div className="relative w-full h-64 sm:h-96 overflow-hidden mb-10">
            <Image src={blog.image} alt={blog.title} fill priority sizes="(min-width: 768px) 768px, 100vw" className="object-cover" />
          </div>
        )}

        <div
          className="text-slate-300 text-lg leading-relaxed space-y-5 [&_p]:mb-5 [&_strong]:text-chess-100 [&_h2]:text-3xl [&_h2]:font-heading [&_h2]:uppercase [&_h2]:font-bold [&_h2]:text-chess-100 [&_h2]:mt-16 [&_h2]:mb-5 [&_h3]:text-2xl [&_h3]:font-heading [&_h3]:font-bold [&_h3]:text-chess-100 [&_h3]:mt-10 [&_h3]:mb-3 [&_a]:text-chess-accent [&_a]:underline [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:space-y-2 [&_figure]:my-8 [&_figcaption]:mt-3 [&_figcaption]:text-center [&_figcaption]:text-sm [&_figcaption]:italic [&_figcaption]:text-slate-400 [&_.blog-image-grid]:grid [&_.blog-image-grid]:grid-cols-1 [&_.blog-image-grid]:gap-4 sm:[&_.blog-image-grid]:grid-cols-2 [&_.blog-image-grid_img]:h-full [&_.blog-image-grid_img]:min-h-64 [&_.blog-image-grid_img]:max-h-[34rem] [&_img]:rounded-sm [&_img]:w-full [&_img]:object-cover [&_.blog-photo_img]:max-h-[42rem] [&_video]:rounded-sm [&_video]:my-6 [&_video]:w-full"
          dangerouslySetInnerHTML={{ __html: blog.content }}
        />
      </div>
    </article>
    </main>
  );
}
