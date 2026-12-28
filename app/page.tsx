import Image from "next/image";
import Link from "next/link";
import { AcademyStatus } from "@/components/AcademyStatus";
import { CoachCard } from "@/components/CoachCard";
import { Slab, Title } from "@/components/Slab";
import { StatGrid } from "@/components/StatGrid";
import { LiveBoard } from "@/components/chess/LiveBoard";
import { formatDate, getBlogs, getCoaches, getTournaments, registerLinkFor } from "@/lib/queries";

// Served ready-made and refreshed in the background, so visitors never wait for the database.
export const revalidate = 60;

const FEATURES = [
  { icon: "fa-graduation-cap", title: "Expert Instruction", description: "Learn from titled coaches with real competitive experience." },
  { icon: "fa-users", title: "Community", description: "Join a vibrant community of chess enthusiasts and forge lifelong friendships." },
  { icon: "fa-laptop", title: "Modern Tools", description: "Access cutting-edge chess software and analysis tools to accelerate your learning." },
  { icon: "fa-medal", title: "Tournaments", description: "Participate in regular tournaments and competitions to test your skills." },
  { icon: "fa-clock", title: "Flexible Schedule", description: "Choose from various class times and formats that fit your busy lifestyle." },
  { icon: "fa-chart-line", title: "Progress Tracking", description: "Monitor your improvement with detailed analytics and personalized feedback." },
];

const FACTS = [
  { value: "600M+", label: "Chess players worldwide" },
  { value: "1500", label: "Years of chess history" },
  { value: <>10<sup className="text-[0.5em]">120</sup></>, label: "Possible chess games" },
];

const CLASSES_2027 = ["Ages 4 and up", "Beginner to advanced", "Monthly tournaments", "Training for national and international events", "Personal classes"];

const LOCATIONS = [
  { place: "Paranthan", area: "Uthayanagar", phones: ["075 602 1595", "077 142 4880"] },
  { place: "Kilinochchi", area: "Thirunagar", phones: ["077 527 3514", "076 363 1191"] },
  { place: "Mannar, Mullaitivu and Poonakary", area: "", phones: ["075 317 5528", "076 175 0528"] },
];

export default async function Home() {
  const [coaches, tournaments, blogs] = await Promise.all([getCoaches(), getTournaments(), getBlogs(3)]);
  const next = tournaments.find((t) => t.featured && t.status !== "completed") ?? tournaments.find((t) => t.status === "upcoming");
  const nextRegister = next?.registrationOpen ? registerLinkFor(next) : null;
  const last = tournaments.find((t) => t.status === "completed");
  const highlight = next ?? last;
  const stats = [["900+", "Students"], [String(coaches.length), "Coaches"], [`${tournaments.length}+`, "Tournaments"], ["2", "Years"]];

  return (
    <main className="light bg-white overflow-x-clip">
      <Slab edge="top" image="bg1" className="!pt-28 lg:!pt-36 !pb-0">
        <div className="wrap lg:min-h-[calc(100svh-9rem)] lg:pb-44">
          <div className="enter relative z-10">
            <p className="text-lg lg:text-xl mb-2">Magical Knight Chess Academy</p>
            <h1 className="h-xl">Sharpen your mind.<br />Master the game.</h1>
            <p className="lede mt-4 lg:max-w-xl">
              Build strategy, confidence, and competitive excellence, with training and tournaments guided by MKCA.
            </p>
            <div className="grid grid-cols-2 sm:flex gap-3 mt-7">
              <Link href="/register/academy" className="btn btn-main max-sm:col-span-2">Register now</Link>
              <Link href="/tournaments" className="btn btn-plain max-sm:!px-2">Tournaments</Link>
              <Link href="/blog" className="btn btn-plain">Read blog</Link>
            </div>
            <dl className="flex gap-x-7 sm:gap-x-10 mt-9">
              {stats.map(([value, label]) => (
                <div key={label} className="flex flex-col-reverse">
                  <dt className="text-sm text-slate-300">{label}</dt>
                  <dd className="font-heading text-3xl lg:text-4xl font-bold">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
        <div className="relative mt-16 -mb-2 lg:mt-0 lg:mb-0 lg:absolute lg:right-[max(-1vw,calc(50vw-47rem))] lg:bottom-[max(-2.5vw,-3rem)] lg:w-[min(59vw,58rem)]">
          <LiveBoard />
        </div>
      </Slab>

      <section id="about" className="wrap pt-20 lg:pt-28 pb-16">
        <Title over="MKCA" text={
          <>
            <p>
              Welcome to the <strong>Magical Knight Chess Academy</strong>, where the timeless game of chess becomes a journey
              of intellectual growth and strategic excellence.
            </p>
            <p className="mt-4">
              Located in <strong>Kilinochchi</strong>, <strong>Puthukudiyiruppu</strong>, and <strong>Vavuniya</strong>, our academy
              blends classical chess wisdom with modern teaching techniques. We provide an inspiring and supportive environment
              where players of all levels can thrive and unlock their full potential.
            </p>
          </>
        }>About our academy</Title>
        <div className="grid grid-cols-2 lg:grid-cols-[1fr_2.2fr_1fr] items-end gap-4 mt-8">
          <Image src="/images/chess/pairl.webp" alt="" width={900} height={900} sizes="(min-width: 1024px) 20vw, 45vw" className="in-left max-lg:order-2" />
          <Image src="/images/chess/trio.webp" alt="Black chess pieces on an orange stage" width={1500} height={1080} sizes="(min-width: 1024px) 45vw, 95vw" className="reveal max-lg:col-span-2" />
          <Image src="/images/chess/knight.webp" alt="" width={900} height={1000} sizes="(min-width: 1024px) 18vw, 45vw" className="in-right max-lg:order-3" />
        </div>
        <p className="text-center text-xl lg:text-2xl font-semibold mt-6">&ldquo;Chess is the gymnasium of the mind&rdquo;</p>
      </section>

      <Slab id="coach">
        <div className="wrap">
          <Title over="Excellence in chess education">Meet our coaches</Title>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 sm:gap-x-6 gap-y-12 mt-12">
            {coaches.map((coach) => <CoachCard key={coach.name} coach={coach} />)}
          </div>
        </div>
      </Slab>

      <section className="wrap py-14 grid gap-10 lg:grid-cols-[1.25fr_1fr] items-center">
        <Image src="/images/chess/wood.webp" alt="A game in progress on a wooden board" width={1393} height={861} sizes="(min-width: 1024px) 50vw, 95vw" className="in-left" />
        <div className="lg:text-right">
          <p className="over mb-2">{next ? "Next highlight" : "Latest tournament"}</p>
          {highlight ? (
            <>
              <h2 className="h-lg">{highlight.title}</h2>
              <p className="lede mt-4 lg:ml-auto">
                {[formatDate(highlight.date), highlight.time, highlight.venue].filter(Boolean).join(", ")}
                {next?.registrationOpen && <strong className="block text-chess-accent">Registration open</strong>}
              </p>
            </>
          ) : <h2 className="h-lg">No upcoming tournament</h2>}
          <div className="flex flex-wrap gap-3 mt-6 lg:justify-end">
            {nextRegister && (nextRegister.external
              ? <a href={nextRegister.href} target="_blank" rel="noopener noreferrer" className="btn btn-main">Register now</a>
              : <Link href={nextRegister.href} className="btn btn-main">Register now</Link>)}
            <Link href="/tournaments" className={`btn ${nextRegister ? "btn-plain" : "btn-main"}`}>Details</Link>
            {highlight?.pdfUrl && <a href={highlight.pdfUrl} target="_blank" rel="noopener noreferrer" className="btn btn-plain">PDF</a>}
          </div>
        </div>
      </section>

      <Slab id="features" image="bg2">
        <div className="wrap grid gap-10 lg:grid-cols-[1.35fr_1fr] items-center">
          <div>
            <p className="over mb-2">Training</p>
            <h2 className="h-lg">What awaits you</h2>
            <ul className="grid sm:grid-cols-2 gap-x-10 gap-y-8 mt-9">
              {FEATURES.map((f) => (
                <li key={f.title} className="reveal flex gap-4">
                  <i className={`fas ${f.icon} text-2xl text-chess-accent w-8 pt-1 text-center shrink-0`} aria-hidden="true"></i>
                  <div>
                    <h3 className="h-md">{f.title}</h3>
                    <p className="mt-1 text-slate-300 leading-relaxed">{f.description}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <Image src="/images/chess/kings.webp" alt="" width={1400} height={1100} sizes="(min-width: 1024px) 40vw, 90vw" className="in-right lg:scale-110" />
        </div>
      </Slab>

      {blogs.length > 0 && (
        <section id="latest" className="wrap py-14">
          <Title over="Blog">Latest from MKCA</Title>
          <div className="grid md:grid-cols-3 gap-8 mt-10">
            {blogs.map((blog) => (
              <Link key={blog._id} href={`/blog/${blog.slug}`} className="reveal group">
                <div className="relative aspect-[4/3] overflow-hidden bg-chess-800">
                  {blog.image && <Image src={blog.image} alt="" fill sizes="(min-width: 768px) 33vw, 95vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />}
                </div>
                {blog.category && <p className="mt-4 text-chess-accent font-semibold">{blog.category}</p>}
                <h3 className="h-md mt-1 group-hover:text-chess-accent transition-colors">{blog.title}</h3>
                {blog.excerpt && <p className="mt-2 text-slate-300 leading-relaxed">{blog.excerpt}</p>}
              </Link>
            ))}
          </div>
          <div className="text-center mt-10"><Link href="/blog" className="btn btn-main">View all posts</Link></div>
        </section>
      )}

      <Slab>
        <div className="wrap">
          <Title over="Chess facts">Did you know?</Title>
          <div className="mt-12"><StatGrid stats={FACTS} /></div>
          <figure className="text-center mt-16">
            <blockquote className="text-2xl lg:text-3xl font-semibold">&ldquo;Chess is mental torture.&rdquo;</blockquote>
            <figcaption className="mt-2 text-chess-accent font-semibold">Garry Kasparov</figcaption>
          </figure>
        </div>
      </Slab>

      <section id="join" className="wrap py-14 grid gap-12 lg:grid-cols-2 items-center">
        <div>
          <Image src="/images/chess/knights.webp" alt="A black knight and a white knight" width={1200} height={1080} sizes="(min-width: 1024px) 45vw, 90vw" className="in-left" />
        </div>
        <div>
          <p className="over mb-2">Join MKCA</p>
          <h2 className="h-lg">Chess classes 2027</h2>
          <ul className="mt-5 space-y-2 text-lg">
            {CLASSES_2027.map((c) => (
              <li key={c} className="flex gap-3"><i className="fas fa-chess-pawn text-chess-accent pt-1.5" aria-hidden="true"></i>{c}</li>
            ))}
          </ul>
          <Link href="/register/academy" className="btn btn-main mt-7">Register now</Link>
          <ul className="mt-9 border-t-2 border-chess-800">
            {LOCATIONS.map((l) => (
              <li key={l.place} className="py-3 border-b-2 border-chess-800">
                <h3 className="font-semibold text-lg">{l.place}{l.area && `, ${l.area}`}</h3>
                <p className="flex flex-wrap gap-x-6">
                  {l.phones.map((p) => <a key={p} href={`tel:+94${p.replace(/\s/g, "").slice(1)}`} className="link py-1.5">{p}</a>)}
                </p>
              </li>
            ))}
          </ul>
          <p className="mt-5 text-slate-300">
            <strong className="text-chess-100"><AcademyStatus /></strong>{" "}
            <a href="https://maps.app.goo.gl/x7ZbwF4F1dKrmtM37" target="_blank" rel="noopener noreferrer" className="link">Near Fashion Bee, Thirunagar, Kilinochchi (Google Maps)</a>
          </p>
        </div>
      </section>
    </main>
  );
}
