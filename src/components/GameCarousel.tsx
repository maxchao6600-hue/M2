"use client";

import Image from "next/image";
import { useRef } from "react";
import type { Game } from "@/content/types";

type Props = {
  viewAll: React.ReactNode;
  games: Game[];
  images: Record<string, string>;
  label: string;
  prevLabel: string;
  nextLabel: string;
};

export function GameCarousel({ viewAll, games, images, label, prevLabel, nextLabel }: Props) {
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
    <div>
      <div className="mb-5 flex flex-wrap items-center gap-2">
        <h2 className="mr-auto border-l-4 border-orange-500 pl-3 text-xl font-extrabold tracking-tight sm:text-3xl">{label}</h2>
        {viewAll}
        <button type="button" className="hidden size-10 cursor-pointer rounded-full bg-orange-50 text-xl text-orange hover:bg-orange-100 sm:block" aria-label={prevLabel} onClick={() => step(-1)}>←</button>
        <button type="button" className="hidden size-10 cursor-pointer rounded-full bg-orange-50 text-xl text-orange hover:bg-orange-100 sm:block" aria-label={nextLabel} onClick={() => step(1)}>→</button>
      </div>
      <ul ref={rail} aria-label={label} tabIndex={0}
        className="game-rail flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain motion-safe:scroll-smooth focus-visible:outline-gold">
        {games.map((game) => (
          <li key={game.slug} className="group w-[38%] shrink-0 snap-start sm:w-[22%] lg:w-[calc((100%-5rem)/6)]">
            <div className="aspect-4/5 overflow-hidden rounded-2xl bg-panel">
              <Image
                src={images[game.slug]}
                alt=""
                width={256}
                height={320}
                draggable={false}
                className="h-auto w-full object-contain transition duration-500 ease-out group-hover:scale-105"
              />
            </div>
            <div className="mt-3 flex flex-col-reverse gap-1">
              <p className="text-[11px] font-semibold tracking-[0.16em] text-gold uppercase">{game.category}</p>
              <h3 className="text-sm font-bold sm:text-base">{game.name}</h3>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
