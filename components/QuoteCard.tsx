import { Slab } from "./Slab";

export function QuoteCard({ quote, cite }: { quote: string; cite: string }) {
  return (
    <Slab image="bg2">
      <figure className="wrap text-center py-6">
        <blockquote className="h-lg reveal max-w-4xl mx-auto">&ldquo;{quote}&rdquo;</blockquote>
        <figcaption className="mt-5 text-lg text-chess-accent font-semibold">{cite}</figcaption>
      </figure>
    </Slab>
  );
}
