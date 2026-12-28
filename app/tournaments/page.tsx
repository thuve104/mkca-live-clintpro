import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Countdown } from "@/components/Countdown";
import { PageHero } from "@/components/PageHero";
import { QuoteCard } from "@/components/QuoteCard";
import { formatDate, getTournaments, registerLinkFor, type TournamentView } from "@/lib/queries";

// Served ready-made and refreshed in the background, so visitors never wait for the database.
export const revalidate = 60;

export const metadata: Metadata = {
  title: "Tournaments & Championships | MKCA",
  description: "MKCA tournaments and championships — upcoming events, past results, and schedule.",
};

export default async function TournamentsPage() {
  const tournaments = await getTournaments();
  const featured = tournaments.find((t) => t.featured && t.status !== "completed");
  const upcoming = tournaments.filter((t) => t.status !== "completed" && t !== featured);
  const completed = tournaments.filter((t) => t.status === "completed");

  return (
    <main className="light bg-white">
      <PageHero over="Compete at the highest level" title="Tournaments & championships" art="wood">
        <p>Join our prestigious tournaments and showcase your chess mastery on the competitive stage.</p>
      </PageHero>

      {featured && <Featured t={featured} />}

      {upcoming.length > 0 && (
        <section className="wrap pt-20">
          <h2 className="h-lg">{featured ? "Also coming up" : "Coming up"}</h2>
          <div className="mt-8">
            {upcoming.map((t) => <Row key={t._id} t={t} open />)}
          </div>
        </section>
      )}

      {!featured && upcoming.length === 0 && (
        <section className="wrap pt-20">
          <div className="bg-chess-900 dark-area p-7 lg:p-10 flex flex-wrap gap-6 items-center justify-between">
            <div>
              <h2 className="h-lg">The next event is not announced yet</h2>
              <p className="mt-2 max-w-xl">Call us to ask about the next one, or join the academy and start training now.</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href="/register/academy" className="btn btn-main">Join the academy</Link>
              <a href="tel:+94753175528" className="btn btn-plain">Call 075 317 5528</a>
            </div>
          </div>
        </section>
      )}

      {completed.length > 0 && (
        <section className="wrap py-20">
          <h2 className="h-lg">Past tournaments</h2>
          <div className="mt-8">
            {completed.map((t) => <Row key={t._id} t={t} />)}
          </div>
        </section>
      )}

      <QuoteCard quote="In chess, as in life, opportunity strikes but once." cite="Irving Chernev" />
    </main>
  );
}

function RegisterButton({ t, className }: { t: TournamentView; className: string }) {
  const link = t.registrationOpen ? registerLinkFor(t) : null;
  if (!link) return null;
  return link.external
    ? <a href={link.href} target="_blank" rel="noopener noreferrer" className={className}>Enter this tournament</a>
    : <Link href={link.href} className={className}>Enter this tournament</Link>;
}

function Featured({ t }: { t: TournamentView }) {
  const facts = [["Date", formatDate(t.date)], ["Time", t.time], ["Venue", t.venue], ["Entry fee", t.entryFee || "Free"]].filter(([, v]) => v);
  return (
    <section className="wrap pt-20">
      <div className="bg-chess-900 dark-area p-6 sm:p-10 lg:p-14">
        <div className="flex flex-wrap items-start gap-6">
          {t.logo && <Image src={t.logo} alt="" width={112} height={112} className="w-24 h-24 lg:w-28 lg:h-28 object-contain" />}
          <div className="flex-1 min-w-64">
            <p className={`font-semibold ${t.registrationOpen ? "text-emerald-400" : "text-chess-accent"}`}>
              {t.registrationOpen ? "Registration is open" : "Registration is closed"}
            </p>
            <h2 className="h-lg mt-2">{t.title}</h2>
            {t.description && <p className="mt-4 text-lg max-w-2xl">{t.description}</p>}
          </div>
        </div>

        <dl className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-10 border-t border-chess-700 pt-6">
          {facts.map(([label, value]) => (
            <div key={label}>
              <dt className="text-slate-400">{label}</dt>
              <dd className="font-semibold text-lg leading-snug">{value}</dd>
            </div>
          ))}
        </dl>

        {t.status === "upcoming" && (
          <div className="mt-10 bg-chess-950 text-chess-100 p-6 sm:p-8">
            <Countdown
              target={`${t.date} ${t.time || "08:30:00"}`}
              activeMessage="until the first move"
              startedMessage="The tournament has started. Good luck to all players!"
            />
          </div>
        )}

        <div className="grid lg:grid-cols-2 gap-10 mt-10">
          {t.ageCategories?.length > 0 && (
            <div>
              <h3 className="h-md mb-3">Age categories</h3>
              <ul className="grid grid-cols-2 gap-x-6">
                {t.ageCategories.map((c) => <li key={c} className="py-1.5 border-b border-chess-700">{c}</li>)}
              </ul>
            </div>
          )}
          {t.prizes && (
            <div>
              <h3 className="h-md mb-3">Awards and prizes</h3>
              <p className="whitespace-pre-line leading-relaxed">{t.prizes}</p>
            </div>
          )}
        </div>

        <div className="flex flex-wrap gap-3 mt-10">
          <RegisterButton t={t} className="btn btn-main" />
          {t.whatsappLink && <Extra href={t.whatsappLink}>WhatsApp group</Extra>}
          {t.venueMapLink && <Extra href={t.venueMapLink}>Venue map</Extra>}
          {t.pdfUrl && <Extra href={t.pdfUrl}>Details (PDF)</Extra>}
        </div>
      </div>
    </section>
  );
}

function Extra({ href, children }: { href: string; children: React.ReactNode }) {
  return <a href={href} target="_blank" rel="noopener noreferrer" className="btn btn-plain">{children}</a>;
}

function Row({ t, open = false }: { t: TournamentView; open?: boolean }) {
  return (
    <article className="reveal grid gap-x-8 gap-y-3 md:grid-cols-[11rem_1fr_auto] md:items-center py-6 border-t border-chess-700">
      <p className="font-semibold text-chess-accent">{formatDate(t.date)}</p>
      <div>
        <h3 className="h-md">{t.title}</h3>
        <p className="mt-1 text-slate-300">{[t.time, t.venue, open && t.entryFee].filter(Boolean).join(", ")}</p>
        {t.prizes && !open && <p className="mt-1 text-slate-400">{t.prizes}</p>}
      </div>
      <div className="flex flex-wrap gap-2">
        {open && <RegisterButton t={t} className="btn btn-main !min-h-11 !px-5" />}
        {open && t.venueMapLink && <a href={t.venueMapLink} target="_blank" rel="noopener noreferrer" className="btn btn-plain !min-h-11 !px-5">Map</a>}
        {t.pdfUrl && <a href={t.pdfUrl} target="_blank" rel="noopener noreferrer" className="btn btn-plain !min-h-11 !px-5" aria-label={`${t.title} details, PDF`}>PDF</a>}
      </div>
    </article>
  );
}
