"use client";

import { useState } from "react";

export function PartnershipChecklist({ items }: { items: { title: string; text: string }[] }) {
  const [on, setOn] = useState<Record<number, boolean>>({});

  return (
    <ul className="grid gap-3 sm:grid-cols-2">
      {items.map((item, index) => {
        const checked = Boolean(on[index]);
        return (
          <li key={item.title}>
            <button
              type="button"
              aria-pressed={checked}
              onClick={() => setOn((current) => ({ ...current, [index]: !current[index] }))}
              className={`flex h-full w-full items-start gap-3 rounded-[1.4rem] p-4 text-left ring-1 transition ${checked ? "bg-[#2a160f] ring-orange/50" : "bg-black/25 ring-gold/25 hover:ring-gold/50"}`}
            >
              <span
                aria-hidden
                className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-semibold ${checked ? "bg-orange text-white" : "bg-transparent text-gold ring-1 ring-gold/50"}`}
              >
                {checked ? "✓" : String(index + 1).padStart(2, "0")}
              </span>
              <span className="min-w-0">
                <span className="block text-base font-semibold text-cream">{item.title}</span>
                <span className="mt-1 block text-sm leading-6 text-muted">{item.text}</span>
              </span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}
