"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { MOVES, SCRIPT } from "./game";

const BoardScene = dynamic(() => import("./BoardScene"), { ssr: false });

function caption(ply: number) {
  if (ply === 0) return "Légal's Mate, a famous 7-move win";
  const n = Math.ceil(Math.min(ply, SCRIPT.length) / 2);
  const move = MOVES[n - 1];
  const text = `${n}. ${move.white}${ply % 2 === 0 && move.black ? ` ${move.black}` : ""}`;
  return ply >= SCRIPT.length ? `7. ${MOVES[6].white} Checkmate!` : text;
}

/** The hero's board: a still picture at once, then the same board playing a real game. */
export function LiveBoard() {
  const [live, setLive] = useState(false);
  const [ready, setReady] = useState(false);
  const [playing, setPlaying] = useState(true);
  const [ply, setPly] = useState(0);
  const onReady = useCallback(() => setReady(true), []);

  useEffect(() => {
    // People who ask for less motion keep the still picture.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // The still picture is enough at first: fetch the 3D code only once the page itself has loaded.
    let id: ReturnType<typeof setTimeout>;
    const start = () => {
      id = setTimeout(() => setLive(true), 500);
    };
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    return () => {
      clearTimeout(id);
      window.removeEventListener("load", start);
    };
  }, []);

  return (
    <div className="relative">
      <div className="relative aspect-[1700/1150]">
        <Image src="/images/chess/board.webp" alt="A chess board set up for a game" fill priority sizes="(min-width: 1024px) 60vw, 100vw"
          className={`object-contain transition-opacity duration-500 ${ready ? "opacity-0" : ""}`} />
        {live && (
          <div className={`absolute inset-0 transition-opacity duration-500 ${ready ? "" : "opacity-0"}`}>
            <BoardScene playing={playing} onPly={setPly} onReady={onReady} />
          </div>
        )}
      </div>
      {ready && (
        <div className="absolute right-3 -top-12 lg:right-[7%] lg:top-[4%] flex items-center gap-3 text-sm lg:text-base text-slate-200">
          <span>{caption(ply)}</span>
          <button type="button" onClick={() => setPlaying((p) => !p)} aria-label={playing ? "Pause the game" : "Play the game"}
            className="w-11 h-11 grid place-items-center border-2 border-chess-700 hover:border-chess-accent hover:text-chess-accent transition-colors">
            <i className={`fas ${playing ? "fa-pause" : "fa-play"}`} aria-hidden="true"></i>
          </button>
        </div>
      )}
    </div>
  );
}
