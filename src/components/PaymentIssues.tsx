"use client";

import { useState } from "react";

export function PaymentIssues({
  items,
  labels,
}: {
  items: { title: string; happened: string; check: string; next: string }[];
  labels: { happened: string; check: string; next: string };
}) {
  const [open, setOpen] = useState(0);

  return (
    <div className="grid gap-3">
      {items.map((item, index) => {
        const expanded = open === index;
        return (
          <div key={item.title} className="rounded-[1.4rem] bg-[#120c09] ring-1 ring-white/10">
            <h3>
              <button
                type="button"
                className="flex w-full items-center justify-between gap-4 px-4 py-4 text-left text-base font-semibold text-cream"
                aria-expanded={expanded}
                onClick={() => setOpen(expanded ? -1 : index)}
              >
                <span className="min-w-0">
                  <span className="mr-3 font-display text-sm text-gold">{String(index + 1).padStart(2, "0")}</span>
                  {item.title}
                </span>
                <span aria-hidden className="text-gold">
                  {expanded ? "–" : "+"}
                </span>
              </button>
            </h3>
            {expanded ? (
              <div className="grid gap-4 px-4 pb-5 sm:grid-cols-3">
                <p className="text-sm leading-6 text-muted">
                  <span className="mb-1 block text-xs font-semibold tracking-[0.16em] text-orange uppercase">{labels.happened}</span>
                  {item.happened}
                </p>
                <p className="text-sm leading-6 text-muted">
                  <span className="mb-1 block text-xs font-semibold tracking-[0.16em] text-gold uppercase">{labels.check}</span>
                  {item.check}
                </p>
                <p className="text-sm leading-6 text-cream/90">
                  <span className="mb-1 block text-xs font-semibold tracking-[0.16em] text-gold uppercase">{labels.next}</span>
                  {item.next}
                </p>
              </div>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}
