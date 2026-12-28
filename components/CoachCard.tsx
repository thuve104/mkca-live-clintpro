import Image from "next/image";
import type { CoachView } from "@/lib/queries";

/** Seed data contains sample contact details; never show those to parents. */
const isSample = (email?: string) => !!email?.endsWith("@example.com");

const initials = (name: string) => name.split(/[\s.]+/).filter(Boolean).map((w) => w[0]).join("").slice(0, 2);
const tidy = (text: string) => text.replace(/\. /g, " ").toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase());

export function CoachCard({ coach }: { coach: CoachView }) {
  const placeholder = coach.external || !coach.photo;
  return (
    <article className="reveal flex flex-col items-center text-center">
      <div className="relative w-full max-w-64 aspect-square overflow-hidden bg-chess-800">
        {placeholder ? (
          <span className="absolute inset-0 grid place-items-center font-heading text-7xl font-bold text-chess-700" aria-hidden="true">{initials(coach.name)}</span>
        ) : (
          <Image src={coach.photo} alt={`Coach ${tidy(coach.name)}`} fill sizes="256px" className="object-cover object-top transition-transform duration-500 hover:scale-105" />
        )}
      </div>
      <h3 className="h-md mt-5">{tidy(coach.name)}</h3>
      <p className="text-slate-300">{tidy(coach.title)}</p>
      {coach.rating && <p className="font-semibold">Rating {coach.rating}</p>}
      {!isSample(coach.email) && (
        <>
          {coach.email && <a href={`mailto:${coach.email}`} className="link py-1 text-sm"><span className="sm:hidden">Send email</span><span className="max-sm:hidden">{coach.email}</span></a>}
          {coach.phone && <div className="mt-auto pt-4"><a href={`tel:${coach.phone.replace(/\s/g, "")}`} className="btn btn-line !min-h-11 !px-2 sm:!px-5 max-sm:text-sm whitespace-nowrap">{coach.phone}</a></div>}
        </>
      )}
    </article>
  );
}
