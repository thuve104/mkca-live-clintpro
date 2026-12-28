import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { QuoteCard } from "@/components/QuoteCard";
import { Slab, Title } from "@/components/Slab";
import { getBlogs, type BlogView } from "@/lib/queries";

// Served ready-made and refreshed in the background, so visitors never wait for the database.
export const revalidate = 60;

export const metadata: Metadata = {
  title: "Blog & Announcements | MKCA",
  description: "MKCA blog — tournament announcements, event coverage, and stories from the academy.",
};

const TOPICS = [
  { icon: "fa-chess-knight", title: "Strategy & Tactics", description: "Advanced chess concepts, opening repertoires, and middle-game planning." },
  { icon: "fa-trophy", title: "Tournaments", href: "/tournaments", description: "Tournament reports, upcoming schedules, and preparation guides." },
  { icon: "fa-graduation-cap", title: "Learning Path", description: "Structured educational content for beginners to grandmasters." },
  { icon: "fa-users", title: "Academy News", description: "Updates, player achievements, and daily stories from MKCA." },
];

function Meta({ blog }: { blog: BlogView }) {
  const date = blog.createdAt && new Date(blog.createdAt).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
  return <p className="text-slate-400"><span className="text-chess-accent font-semibold">{blog.category}</span>{[blog.author, date].filter(Boolean).map((v) => `, ${v}`).join("")}</p>;
}

export default async function BlogPage() {
  const [lead, ...rest] = await getBlogs();
  return (
    <main className="light bg-white">
      <PageHero over="The latest from MKCA" title="Mastering the game of kings" art="pale">
        <p>Dive into our tournament announcements, tactical insights, and epic stories shaping the North&apos;s chess legacy.</p>
      </PageHero>

      <section id="blogs" className="wrap py-16">
        <Title text="News, tournament recaps, and stories from the academy.">Latest posts</Title>
        {!lead && <p className="text-center text-xl mt-10">No posts yet. Please check back soon.</p>}
        {lead && (
          <Link href={`/blog/${lead.slug}`} className="group grid lg:grid-cols-[1.4fr_1fr] gap-8 lg:gap-12 items-center mt-12">
            <div className="relative aspect-[16/10] overflow-hidden bg-chess-800">
              {lead.image && <Image src={lead.image} alt="" fill sizes="(min-width: 1024px) 55vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />}
            </div>
            <div>
              <Meta blog={lead} />
              <h3 className="h-lg mt-2 !text-[clamp(1.8rem,3vw,2.6rem)] group-hover:text-chess-accent transition-colors">{lead.title}</h3>
              {lead.excerpt && <p className="lede mt-4">{lead.excerpt}</p>}
              <span className="btn btn-main mt-6">Read full blog</span>
            </div>
          </Link>
        )}
        <div className="grid md:grid-cols-2 gap-x-8 gap-y-14 mt-16">
          {rest.map((blog) => (
            <Link key={blog._id} href={`/blog/${blog.slug}`} className="reveal group">
              {blog.image && (
                <div className="relative aspect-[16/10] overflow-hidden bg-chess-800 mb-5">
                  <Image src={blog.image} alt="" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                </div>
              )}
              <Meta blog={blog} />
              <h3 className="h-md mt-1 group-hover:text-chess-accent transition-colors">{blog.title}</h3>
              {blog.excerpt && <p className="mt-2 text-slate-300 leading-relaxed">{blog.excerpt}</p>}
            </Link>
          ))}
        </div>
      </section>

      <Slab id="content">
        <div className="wrap">
          <Title text="Dive deep into chess strategies, academy news, and historical tournaments.">Explore more content</Title>
          <ul className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mt-12">
            {TOPICS.map((t) => (
              <li key={t.title} className="reveal text-center">
                <i className={`fas ${t.icon} text-4xl text-chess-accent`} aria-hidden="true"></i>
                <h3 className="h-md mt-4">{t.title}</h3>
                <p className="mt-2 text-slate-300 leading-relaxed">{t.description}</p>
                {t.href && <Link href={t.href} className="btn btn-line mt-4 !min-h-11 !px-5">See tournaments</Link>}
              </li>
            ))}
          </ul>
        </div>
      </Slab>

      <div className="h-10" />
      <QuoteCard quote="Every chess master was once a beginner." cite="Irving Chernev" />
    </main>
  );
}
