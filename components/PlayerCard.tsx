import Image from "next/image";
import type { Player } from "@/lib/data/players";

export function PlayerCard({ player }: { player: Player }) {
  const ratings: [string, number | null][] = [["Standard", player.standard], ["Rapid", player.rapid], ["Blitz", player.blitz]];
  return (
    <article className="reveal group glass-card flex flex-col">
      <div className="relative aspect-square overflow-hidden bg-chess-800">
        <Image src={player.photo} alt={player.name} fill unoptimized={player.photo.startsWith("http")} sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" className="object-cover object-top transition-transform duration-700 group-hover:scale-105" />
      </div>
      <div className="p-5 flex-1 flex flex-col">
        <h3 className="h-md">{player.name}</h3>
        <p className="text-chess-accent font-semibold">{player.title}</p>
        <p className="text-slate-400">{player.subtitle}</p>
        <dl className="grid grid-cols-3 gap-2 mt-4 pt-4 border-t border-chess-700">
          {ratings.map(([label, value]) => (
            <div key={label}>
              <dt className="text-sm text-slate-400">{label}</dt>
              <dd className="font-heading text-2xl font-bold">{value ?? "N/A"}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-3 text-sm text-slate-400">FIDE ID: {player.fideId}</p>
        <a href={player.arenaProfileUrl} target="_blank" rel="noopener noreferrer" className="btn btn-line !min-h-11 mt-5">Arena profile</a>
      </div>
    </article>
  );
}
