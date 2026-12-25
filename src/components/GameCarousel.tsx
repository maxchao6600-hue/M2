"use client";

import Image from "next/image";
import { useRef } from "react";
import type { Game } from "@/content/types";

type Props = {
  games: Game[];
  images: Record<string, string>;
  label: string;
  prevLabel: string;
  nextLabel: string;
};

export function GameCarousel({ games, images, label, prevLabel, nextLabel }: Props) {
  const rail = useRef<HTMLUListElement>(null);

  function step(direction: number) {
    const list = rail.current;
    const card = list?.querySelector("li");
    if (!list || !card) return;
    const end = list.scrollWidth - list.clientWidth;
    const next = list.scrollLeft + direction * (card.offsetWidth + 16);
    const left = direction < 0 && list.scrollLeft <= 1 ? end
      : direction > 0 && list.scrollLeft >= end - 1 ? 0 : next;
    list.scrollTo({ left, behavior: "auto" });
  }

  return (
    <div className="mt-5">
      <div className="mb-3 flex justify-end gap-2">
        <button type="button" className="btn-ghost h-11 w-11 rounded-full text-xl" aria-label={prevLabel} onClick={() => step(-1)}>←</button>
        <button type="button" className="btn-ghost h-11 w-11 rounded-full text-xl" aria-label={nextLabel} onClick={() => step(1)}>→</button>
      </div>
      <ul ref={rail} aria-label={label} tabIndex={0}
        className="game-rail flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain motion-safe:scroll-smooth focus-visible:outline-gold">
        {games.map((game) => (
          <li key={game.slug} className="surface group w-40 snap-start sm:w-44 shrink-0 overflow-hidden rounded-3xl">
            <div className="flex h-56 items-center justify-center overflow-hidden bg-[#1a100c]">
              <Image
                src={images[game.slug]}
                alt=""
                width={256}
                height={320}
                draggable={false}
                className="h-52 w-auto object-contain transition duration-500 ease-out group-hover:scale-105"
              />
            </div>
            <div className="p-3">
              <p className="text-[11px] font-semibold tracking-[0.16em] text-gold uppercase">{game.category}</p>
              <h3 className="mt-1 font-semibold">{game.name}</h3>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
