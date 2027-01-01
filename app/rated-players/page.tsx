import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { PlayerCard } from "@/components/PlayerCard";
import { QuoteCard } from "@/components/QuoteCard";
import { Slab, Title } from "@/components/Slab";
import { StatGrid } from "@/components/StatGrid";
import { arenaRatingCategories, countTitles, fideRatingCategories, playerStats, risingStars } from "@/lib/data/players";
import { getPlayers } from "@/lib/queries";

// Served ready-made and refreshed in the background, so visitors never wait for the database.
export const revalidate = 60;

export const metadata: Metadata = {
  title: "Rated Players | MKCA",
  description: "Meet MKCA's officially rated chess players — Arena and FIDE titles, ratings, and profiles.",
};

function Ratings({ title, items }: { title: string; items: { name: string; value: string }[] }) {
  return (
    <div>
      <h3 className="h-md mb-3">{title}</h3>
      <dl>
        {items.map((item) => (
          <div key={item.name} className="flex justify-between gap-4 py-3 border-t border-chess-700">
            <dt>{item.name}</dt>
            <dd className="font-semibold text-chess-accent">{item.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export default async function RatedPlayersPage() {
  const players = await getPlayers();
  const titles = countTitles(players);
  const rated = players.filter((p) => p.standard);
  const counts: Record<string, number> = {
    "Arena Rated Players": players.length,
    "Arena Masters": titles.reduce((sum, t) => sum + t.count, 0),
    "Multi-Format Players": players.filter((p) => p.standard && p.rapid && p.blitz).length,
    "FIDE Registered": players.filter((p) => p.fideId).length,
    "Online Champions": players.length,
  };
  const stats = [
    { value: String(players.length), label: playerStats[0].label },
    { value: rated.length ? String(Math.round(rated.reduce((sum, p) => sum + Number(p.standard), 0) / rated.length)) : playerStats[1].value, label: "Average standard rating of our players" },
    playerStats[2],
  ];
  return (
    <main className="light bg-white">
      <PageHero over="Our elite chess champions" title="Rated players" art="kings" bg="bg2">
        <p>Meet our accomplished players from the Northern Province, who have earned official ratings through competitive play.</p>
      </PageHero>

      <section id="rated-players" className="wrap py-16">
        <Title over="MKCA elite players">Featured players</Title>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-10">
          {players.map((player) => <PlayerCard key={player.name} player={player} />)}
        </div>
      </section>

      <Slab>
        <div className="wrap">
          <Title>Our titles</Title>
          <div className="grid md:grid-cols-3 gap-10 mt-10 text-center">
            {titles.map((c) => (
              <div key={c.title} className="reveal">
                <p className="font-heading font-bold text-7xl leading-none text-chess-accent">{c.count}</p>
                <h3 className="h-md mt-3">{c.title}</h3>
                <p className="text-slate-300">{c.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </Slab>

      <section className="wrap py-14">
        <Title>Chess rating system</Title>
        <div className="grid md:grid-cols-2 gap-12 mt-10">
          <Ratings title="FIDE rating categories" items={fideRatingCategories} />
          <Ratings title="Arena rating categories" items={arenaRatingCategories} />
        </div>
        <h3 className="h-md mt-16 mb-4">MKCA player summary</h3>
        <div className="overflow-x-auto" tabIndex={0} role="region" aria-label="MKCA player summary">
          <table className="w-full min-w-[42rem] text-left">
            <thead>
              <tr className="border-b-2 border-chess-100">
                {["Player", "Arena title", "Standard", "Rapid", "Blitz", "FIDE ID"].map((h) => <th key={h} scope="col" className="py-3 pr-4 font-semibold">{h}</th>)}
              </tr>
            </thead>
            <tbody>
              {players.map((p) => (
                <tr key={p.name} className="border-b border-chess-700">
                  <th scope="row" className="py-3 pr-4 font-semibold">{p.name}</th>
                  <td className="pr-4">{p.titleShort}</td>
                  {[p.standard, p.rapid, p.blitz].map((v, i) => <td key={i} className={`pr-4 ${v === null ? "text-slate-400" : "font-semibold text-chess-accent"}`}>{v ?? "N/A"}</td>)}
                  <td>{p.fideId}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-sm text-slate-400">
          All players joined MKCA in June 2025 and represent Sri Lanka (SRI). Ratings are from the Chess Arena platform. FIDE ratings are provisional.
        </p>
      </section>

      <Slab id="rising-stars" image="bg1">
        <div className="wrap">
          <Title>Rising stars</Title>
          <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-10 mt-12">
            {risingStars.map((item) => (
              <li key={item.title} className="reveal flex gap-5">
                <span className="font-heading font-bold text-6xl leading-none text-chess-accent w-10 shrink-0">{counts[item.title] ?? item.count}</span>
                <div>
                  <h3 className="h-md">{item.title}</h3>
                  <p className="mt-1 text-slate-300 leading-relaxed">{item.description}</p>
                  <p className="text-slate-400">{item.label}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </Slab>

      <section className="wrap py-14">
        <Title>Player statistics</Title>
        <div className="mt-12"><StatGrid stats={stats} /></div>
        <div className="text-center mt-14"><Link href="/register/academy" className="btn btn-main">Join the academy</Link></div>
      </section>

      <QuoteCard quote="Every chess master was once a beginner." cite="Irving Chernev" />
    </main>
  );
}
