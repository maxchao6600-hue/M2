"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { LocaleLink } from "@/components/LocaleLink";
import type { FaqGroupId, FaqPageGuide } from "@/content/types";
import { FAQ_IMAGES } from "@/lib/assets";
import type { Locale } from "@/lib/site";

const CLUSTERS: { key: keyof FaqPageGuide["clusters"]; ids: FaqGroupId[] }[] = [
  { key: "accounts", ids: ["register", "login"] },
  { key: "cashier", ids: ["deposit", "withdrawal"] },
  { key: "play", ids: ["games", "promo"] },
  { key: "care", ids: ["partner", "care"] },
];

function matches(groupTitle: string, item: { q: string; a: string }, needle: string) {
  if (!needle) return true;
  return `${item.q} ${item.a} ${groupTitle}`.toLowerCase().includes(needle);
}

export function FaqBoard({
  guide,
  locale,
  page,
}: {
  guide: FaqPageGuide;
  locale: Locale;
  page: { eyebrow: string; h1: string; lead: string };
}) {
  const [active, setActive] = useState<FaqGroupId | "all">("all");
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState<string | null>(null);
  const needle = query.trim().toLowerCase();

  const counted = useMemo(
    () =>
      guide.groups.map((group) => ({
        ...group,
        matchCount: group.items.filter((item) => matches(group.title, item, needle)).length,
      })),
    [guide.groups, needle],
  );

  const visible = useMemo(
    () =>
      counted
        .filter((group) => active === "all" || group.id === active)
        .map((group) => ({
          ...group,
          items: group.items.filter((item) => matches(group.title, item, needle)),
        }))
        .filter((group) => group.items.length > 0),
    [active, counted, needle],
  );

  const shown = visible.reduce((sum, group) => sum + group.items.length, 0);
  const catalogue = needle ? counted.reduce((sum, group) => sum + group.matchCount, 0) : guide.groups.reduce((sum, group) => sum + group.items.length, 0);
  const activeTitle = active === "all" ? guide.allLabel : (guide.groups.find((group) => group.id === active)?.title ?? guide.allLabel);
  const tabId = active === "all" ? "faq-tab-all" : `faq-tab-${active}`;

  function select(next: FaqGroupId | "all", scroll = false) {
    setActive(next);
    setOpen(null);
    if (scroll) {
      requestAnimationFrame(() => document.getElementById("answers")?.scrollIntoView({ behavior: "smooth", block: "start" }));
    }
  }

  return (
    <>
      <section className="mt-5">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold tracking-[0.28em] text-gold uppercase">{page.eyebrow}</p>
          <h1 className="font-display mt-3 text-4xl leading-[1.05] text-cream sm:text-5xl lg:text-6xl">{page.h1}</h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-muted">{page.lead}</p>
        </div>
        <div className="mt-6 grid items-stretch gap-3 lg:grid-cols-[1.4fr_0.6fr]">
          <div className="relative min-h-72 overflow-hidden rounded-[1.6rem] ring-1 ring-gold/30 sm:min-h-96 lg:min-h-[30rem]">
            <Image src={FAQ_IMAGES.hero} alt={guide.alts.hero} fill priority sizes="(max-width: 1024px) 100vw, 62vw" className="object-cover" />
          </div>
          <aside className="rounded-[1.6rem] border border-gold/35 bg-[#120e0b] p-4 sm:p-5">
            <p className="text-xs font-semibold tracking-[0.18em] text-gold uppercase">{guide.panelTitle}</p>
            <ol className="mt-2">
              {guide.groups.map((group, index) => {
                const selected = active === group.id;
                return (
                  <li key={group.id} className="border-t border-white/10">
                    <button
                      type="button"
                      onClick={() => select(group.id, true)}
                      className={`flex w-full items-start justify-between gap-3 py-2.5 text-left ${selected ? "text-orange" : "text-cream hover:text-gold"}`}
                    >
                      <span className="flex min-w-0 items-start gap-2">
                        <span className="font-display mt-0.5 text-xs text-gold">{String(index + 1).padStart(2, "0")}</span>
                        <span className="text-sm leading-5 font-medium">{group.title}</span>
                      </span>
                      <span className="shrink-0 text-xs text-muted">{group.items.length}</span>
                    </button>
                  </li>
                );
              })}
            </ol>
            <p className="mt-3 text-xs leading-5 text-muted">{guide.panelNote}</p>
          </aside>
        </div>
      </section>

      <section className="mt-8 border-y border-gold/25 py-6" aria-labelledby="faq-search-label">
        <form
          role="search"
          onSubmit={(event) => {
            event.preventDefault();
            document.getElementById("answers")?.scrollIntoView({ behavior: "smooth", block: "start" });
          }}
        >
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end">
            <div className="lg:w-44">
              <p id="faq-search-label" className="text-xs font-semibold tracking-[0.16em] text-gold uppercase">
                {guide.searchLabel}
              </p>
              <p className="font-display mt-1 text-4xl leading-none text-cream">{shown}</p>
              <p className="mt-1 text-xs text-muted">{guide.resultLabel.replace("{n}", String(shown))}</p>
            </div>
            <div className="relative min-w-0 flex-1">
              <label htmlFor="faq-search" className="sr-only">
                {guide.searchLabel}
              </label>
              <SearchMark />
              <input
                id="faq-search"
                type="search"
                value={query}
                onChange={(event) => {
                  setQuery(event.target.value);
                  setOpen(null);
                }}
                placeholder={guide.searchPlaceholder}
                className="w-full rounded-full border border-gold/35 bg-[#100c09] py-4 pr-4 pl-12 text-base text-cream outline-none placeholder:text-muted/70 focus:border-orange focus:ring-2 focus:ring-orange/40"
              />
            </div>
            <div className="flex flex-wrap gap-2">
              <button type="submit" className="btn-primary rounded-full px-6 py-3 text-sm font-semibold">
                {guide.searchButton}
              </button>
              {query ? (
                <button
                  type="button"
                  className="btn-ghost rounded-full px-5 py-3 text-sm font-semibold"
                  onClick={() => {
                    setQuery("");
                    setOpen(null);
                  }}
                >
                  {guide.clearLabel}
                </button>
              ) : null}
            </div>
          </div>
        </form>
      </section>

      <section className="mt-8">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <h2 className="font-display text-3xl text-cream">{guide.browseTitle}</h2>
        </div>
        <div className="mt-4" role="tablist" aria-label={guide.browseTitle}>
          <button
            type="button"
            id="faq-tab-all"
            role="tab"
            aria-selected={active === "all"}
            aria-controls="answers"
            onClick={() => select("all")}
            className={`flex w-full items-center justify-between rounded-full px-4 py-2.5 text-sm font-semibold ${active === "all" ? "bg-orange text-white" : "bg-black/40 text-cream ring-1 ring-gold/35 hover:text-gold"}`}
          >
            <span>{guide.allLabel}</span>
            <span>{guide.countLabel.replace("{n}", String(catalogue))}</span>
          </button>
          <ul className="mt-3 grid grid-cols-2 gap-3 lg:grid-cols-4">
            {counted.map((group) => {
              const selected = active === group.id;
              return (
                <li key={group.id}>
                  <button
                    type="button"
                    id={`faq-tab-${group.id}`}
                    role="tab"
                    aria-selected={selected}
                    aria-controls="answers"
                    onClick={() => select(group.id)}
                    className={`group flex h-full w-full items-center gap-2.5 rounded-2xl p-2 text-left transition hover:-translate-y-0.5 sm:gap-3 sm:p-2.5 ${selected ? "bg-[#24140f] ring-2 ring-orange" : "bg-[#0c0a09] ring-1 ring-white/10 hover:ring-gold/50"} ${group.matchCount === 0 ? "opacity-55" : ""}`}
                  >
                    <span className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl sm:h-16 sm:w-20">
                      <Image src={FAQ_IMAGES[group.id]} alt={guide.alts[group.id]} fill sizes="80px" className="object-cover transition duration-300 group-hover:scale-105" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-sm leading-5 font-semibold text-cream">{group.title}</span>
                      <span className="mt-1 block text-xs text-gold">{guide.countLabel.replace("{n}", String(group.matchCount))}</span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section id="answers" role="tabpanel" aria-labelledby={tabId} className="mt-12 scroll-mt-28">
        <div className="flex flex-wrap items-end justify-between gap-3 border-b border-gold/25 pb-4">
          <h2 className="font-display text-3xl text-cream">{guide.answersTitle}</h2>
          <p className="text-sm text-gold">
            {activeTitle}
            <span className="text-muted"> · {guide.resultLabel.replace("{n}", String(shown))}</span>
          </p>
        </div>

        {shown === 0 ? (
          <div className="mt-6 border-l-2 border-orange bg-[#100c09] px-5 py-5">
            <h3 className="text-lg font-semibold text-cream">{guide.emptyTitle}</h3>
            <p className="mt-2 max-w-2xl text-sm leading-7 text-muted">{guide.emptyText}</p>
          </div>
        ) : (
          CLUSTERS.map((cluster) => {
            const groups = visible.filter((group) => cluster.ids.includes(group.id));
            if (groups.length === 0) return null;
            return (
              <div key={cluster.key} className="mt-8">
                <div className="flex items-center gap-3">
                  <p className="text-xs font-semibold tracking-[0.2em] text-orange uppercase">{guide.clusters[cluster.key]}</p>
                  <span className="h-px flex-1 bg-gold/30" aria-hidden />
                </div>
                {groups.map((group) => (
                  <div key={group.id} className="mt-5">
                    <div className="flex items-center gap-4">
                      <div className="relative h-16 w-24 shrink-0 overflow-hidden rounded-xl ring-1 ring-gold/25 sm:h-20 sm:w-32">
                        <Image src={FAQ_IMAGES[group.id]} alt={guide.alts[group.id]} fill sizes="128px" className="object-cover" />
                      </div>
                      <div className="min-w-0">
                        <h3 className="text-lg font-semibold text-cream">{group.title}</h3>
                        <p className="mt-1 text-sm leading-6 text-muted">{group.text}</p>
                      </div>
                    </div>
                    <div className="mt-3 border-t border-white/10">
                      {group.items.map((item, index) => {
                        const key = `${group.id}:${item.q}`;
                        const expanded = open === key;
                        const panelId = `faq-panel-${group.id}-${index}`;
                        return (
                          <div key={key} className="border-b border-white/10">
                            <h4>
                              <button
                                type="button"
                                className="flex w-full items-start justify-between gap-4 py-3 text-left"
                                aria-expanded={expanded}
                                aria-controls={panelId}
                                onClick={() => setOpen(expanded ? null : key)}
                              >
                                <span className="min-w-0 text-sm leading-6 font-medium text-cream sm:text-base">{item.q}</span>
                                <span aria-hidden className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-base text-gold ring-1 ring-gold/40">
                                  {expanded ? "–" : "+"}
                                </span>
                              </button>
                            </h4>
                            {expanded ? (
                              <div id={panelId} className="pr-11 pb-4 text-sm leading-7 text-muted">
                                <p>{item.a}</p>
                                {item.href && item.link ? (
                                  <LocaleLink locale={locale} href={item.href} className="mt-3 inline-flex font-semibold text-orange">
                                    {item.link}
                                  </LocaleLink>
                                ) : null}
                              </div>
                            ) : null}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            );
          })
        )}
      </section>
    </>
  );
}

function SearchMark() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className="pointer-events-none absolute top-1/2 left-4 h-5 w-5 -translate-y-1/2 text-gold">
      <circle cx="11" cy="11" r="6.25" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <path d="M16 16.5 20 20.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}
