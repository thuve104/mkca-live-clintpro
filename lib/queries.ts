import { coaches as staticCoaches } from "@/lib/data/coaches";
import { fallbackBlogs, fallbackTournaments } from "@/lib/data/fallback";
import { players as staticPlayers } from "@/lib/data/players";
import type { Player } from "@/lib/data/players";
import { getDb } from "@/lib/mongodb";

export interface CoachView {
  name: string;
  photo: string;
  title: string;
  rating?: string;
  email?: string;
  phone?: string;
  external?: boolean;
}

export interface BlogView {
  _id: string;
  title: string;
  slug: string;
  content: string;
  excerpt?: string;
  category?: string;
  image?: string;
  author?: string;
  createdAt?: string;
}

export interface TournamentView {
  _id: string;
  title: string;
  description: string;
  date: string;
  time: string;
  venue: string;
  entryFee: string;
  status: string;
  featured: boolean;
  registrationOpen: boolean;
  registrationFormId?: string;
  ageCategories: string[];
  prizes: string;
  logo?: string;
  pdfUrl: string;
  whatsappLink: string;
  registrationLink: string;
  venueMapLink: string;
}

/** Runs a query; if the database is unreachable, logs it and serves the bundled content instead. */
async function withFallback<T>(label: string, query: () => Promise<unknown>, fallback: T): Promise<T> {
  try {
    return (await query()) as T;
  } catch (error) {
    console.warn(`[mkca] ${label}: database unavailable, serving bundled content.`, error instanceof Error ? error.message : error);
    return fallback;
  }
}

const DAY = 24 * 60 * 60 * 1000;

/** An event whose date has passed can no longer be upcoming or open for registration. */
function closePastEvents(list: TournamentView[]): TournamentView[] {
  return list.map((t) => {
    const time = /^\d{4}-\d{2}-\d{2}/.test(t.date ?? "") ? Date.parse(t.date.slice(0, 10)) : NaN;
    if (t.status !== "upcoming" || Number.isNaN(time) || time + 2 * DAY > Date.now()) return t;
    return { ...t, status: "completed", registrationOpen: false };
  });
}

export async function getCoaches(): Promise<CoachView[]> {
  return withFallback<CoachView[]>(
    "coaches",
    async () => (await getDb()).collection("coaches").find().sort({ order: 1 }).toArray(),
    staticCoaches,
  );
}

export async function getPlayers(): Promise<Player[]> {
  return withFallback<Player[]>(
    "players",
    async () => (await getDb()).collection("players").find().sort({ order: 1 }).toArray(),
    staticPlayers,
  );
}

export async function getTournaments(): Promise<TournamentView[]> {
  const list = await withFallback<TournamentView[]>(
    "tournaments",
    async () => (await getDb()).collection("tournaments").find().sort({ date: -1 }).toArray(),
    fallbackTournaments.map((t, i) => ({ ...t, _id: `t${i}` })),
  );
  return closePastEvents(list);
}

const bundledBlogs = (): BlogView[] => fallbackBlogs.map((b, i) => ({ ...b, _id: `b${i}` })).reverse();

export async function getBlogs(limit = 0): Promise<BlogView[]> {
  const fallback = bundledBlogs();
  return withFallback<BlogView[]>(
    "blogs",
    async () =>
      (await getDb()).collection("blogs").find({ published: true }).sort({ createdAt: -1 }).limit(limit).toArray(),
    limit ? fallback.slice(0, limit) : fallback,
  );
}

export async function getBlog(slug: string): Promise<BlogView | null> {
  return withFallback<BlogView | null>(
    "blog",
    async () => (await getDb()).collection("blogs").findOne({ slug, published: true }),
    bundledBlogs().find((b) => b.slug === slug) ?? null,
  );
}

export function registerLinkFor(t: { registrationLink?: string; registrationFormId?: string }) {
  if (t.registrationLink) {
    return { href: t.registrationLink, external: /^https?:\/\//.test(t.registrationLink) };
  }
  if (t.registrationFormId) {
    return { href: `/register?form=${t.registrationFormId}`, external: false };
  }
  return null;
}

/** "2026-08-16" becomes "16 August 2026"; anything else is shown as written. */
export function formatDate(date: string) {
  const time = /^\d{4}-\d{2}-\d{2}$/.test(date ?? "") ? Date.parse(date) : NaN;
  if (Number.isNaN(time)) return date;
  return new Date(time).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
}
