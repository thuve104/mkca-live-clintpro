/**
 * Légal's Mate: 1.e4 e5 2.Nf3 d6 3.Bc4 Bg4 4.Nc3 g6 5.Nxe5 Bxd1 6.Bxf7+ Ke7 7.Nd5#
 * Seven white moves, one for each section of the home page. The knight gives mate.
 */
export type Kind = "pawn" | "knight" | "bishop" | "rook" | "queen" | "king";

export interface PieceDef {
  id: string;
  kind: Kind;
  white: boolean;
  square: string;
}

const BACK: Kind[] = ["rook", "knight", "bishop", "queen", "king", "bishop", "knight", "rook"];
const FILES = "abcdefgh";

export const PIECES: PieceDef[] = [...FILES].flatMap((f, i) => [
  { id: `w${f}1`, kind: BACK[i], white: true, square: `${f}1` },
  { id: `w${f}2`, kind: "pawn" as const, white: true, square: `${f}2` },
  { id: `b${f}7`, kind: "pawn" as const, white: false, square: `${f}7` },
  { id: `b${f}8`, kind: BACK[i], white: false, square: `${f}8` },
]);

export const PLIES: [from: string, to: string][] = [
  ["e2", "e4"], ["e7", "e5"],
  ["g1", "f3"], ["d7", "d6"],
  ["f1", "c4"], ["c8", "g4"],
  ["b1", "c3"], ["g7", "g6"],
  ["f3", "e5"], ["g4", "d1"],
  ["c4", "f7"], ["e8", "e7"],
  ["c3", "d5"],
];

export const MOVES = [
  { id: "home", white: "e4", black: "e5" },
  { id: "about", white: "Nf3", black: "d6" },
  { id: "training", white: "Bc4", black: "Bg4" },
  { id: "coach", white: "Nc3", black: "g6" },
  { id: "events", white: "Nxe5", black: "Bxd1" },
  { id: "latest", white: "Bxf7+", black: "Ke7" },
  { id: "join", white: "Nd5#", black: "" },
] as const;

/** Board coordinates of a square, with the board centred on the origin and white nearest the viewer. */
export function squareXZ(square: string): [number, number] {
  return [FILES.indexOf(square[0]) - 3.5, 4.5 - Number(square[1])];
}

/** For each ply: which piece moves, and which piece (if any) it captures. */
export const SCRIPT = (() => {
  const at = new Map(PIECES.map((p) => [p.square, p.id]));
  return PLIES.map(([from, to]) => {
    const mover = at.get(from)!;
    const captured = at.get(to);
    at.delete(from);
    at.set(to, mover);
    return { from, to, mover, captured };
  });
})();
