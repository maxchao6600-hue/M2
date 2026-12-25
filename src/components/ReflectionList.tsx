"use client";

import { useState } from "react";

export function ReflectionList({ questions, notice }: { questions: string[]; notice: string }) {
  const [on, setOn] = useState<Record<number, boolean>>({});
  const any = Object.values(on).some(Boolean);

  return (
    <div>
      <ul className="grid gap-3">
        {questions.map((question, index) => {
          const checked = Boolean(on[index]);
          return (
            <li key={question}>
              <button
                type="button"
                aria-pressed={checked}
                onClick={() => setOn((current) => ({ ...current, [index]: !current[index] }))}
                className={`flex w-full items-start gap-3 rounded-[1.2rem] px-4 py-3 text-left ring-1 transition ${checked ? "bg-[#24160f] ring-orange/60" : "bg-black/20 ring-white/10 hover:ring-gold/40"}`}
              >
                <span
                  aria-hidden
                  className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[11px] ${checked ? "bg-orange text-white" : "text-gold ring-1 ring-gold/50"}`}
                >
                  {checked ? "✓" : ""}
                </span>
                <span className="text-sm leading-6 text-cream">{question}</span>
              </button>
            </li>
          );
        })}
      </ul>
      {any ? (
        <p role="status" className="mt-4 border-l-2 border-gold pl-4 text-sm leading-7 text-cream/90">
          {notice}
        </p>
      ) : null}
    </div>
  );
}
