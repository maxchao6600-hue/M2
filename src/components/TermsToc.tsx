"use client";

import { useEffect, useState } from "react";

export function TermsToc({ title, items }: { title: string; items: { id: string; label: string }[] }) {
  const [active, setActive] = useState(items[0]?.id ?? "");

  useEffect(() => {
    const nodes = items.map((item) => document.getElementById(item.id)).filter((node): node is HTMLElement => node !== null);
    if (nodes.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((left, right) => right.intersectionRatio - left.intersectionRatio)[0];
        if (visible?.target.id) setActive(visible.target.id);
      },
      { rootMargin: "-18% 0px -62% 0px", threshold: [0.15, 0.4] },
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [items]);

  return (
    <nav aria-label={title} className="rounded-[1.2rem] border border-gold/25 bg-[#100d0b] p-4 lg:sticky lg:top-24 lg:max-h-[calc(100vh-7.5rem)] lg:overflow-y-auto">
      <p className="text-xs font-semibold tracking-[0.18em] text-gold uppercase">{title}</p>
      <ol className="mt-3 grid gap-1 sm:grid-cols-2 lg:grid-cols-1">
        {items.map((item, index) => {
          const current = active === item.id;
          return (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                aria-current={current ? "true" : undefined}
                className={`flex gap-2 rounded-lg px-2 py-1.5 text-sm leading-5 ${current ? "bg-gold/10 text-gold" : "text-cream/85 hover:text-gold"}`}
              >
                <span className="font-display w-6 shrink-0 text-gold">{String(index + 1).padStart(2, "0")}</span>
                <span className="min-w-0">{item.label}</span>
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
