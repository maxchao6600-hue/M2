import Image from "next/image";
import { FaqList } from "@/components/FaqList";
import { JsonLd } from "@/components/JsonLd";
import { LocaleLink } from "@/components/LocaleLink";
import { PartnershipChecklist } from "@/components/PartnershipChecklist";
import type { Dictionary } from "@/content/types";
import { SHAREHOLDER_IMAGES } from "@/lib/assets";
import { absoluteUrl, type Locale } from "@/lib/site";

const RELATED_ART = [SHAREHOLDER_IMAGES.agent, SHAREHOLDER_IMAGES.contact, SHAREHOLDER_IMAGES.terms] as const;

export function ShareholderView({ locale, dict, path }: { locale: Locale; dict: Dictionary; path: string }) {
  const page = dict.pages.shareholder;
  const guide = page.guide;
  const relatedAlt = [guide.alts.agent, guide.alts.contact, guide.alts.terms];

  return (
    <article className="mx-auto min-w-0 max-w-7xl overflow-x-clip px-4 py-6 sm:px-6 sm:py-8">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: dict.crumbs.home, item: absoluteUrl(locale, "") },
            { "@type": "ListItem", position: 2, name: page.h1, item: absoluteUrl(locale, path) },
          ],
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: guide.faqs.map((faq) => ({
            "@type": "Question",
            name: faq.q,
            acceptedAnswer: { "@type": "Answer", text: faq.a },
          })),
        }}
      />
      <nav aria-label={dict.a11y.breadcrumb} className="text-sm text-muted">
        <ol className="flex flex-wrap items-center gap-2">
          <li>
            <LocaleLink locale={locale} href="/" className="hover:text-gold">
              {dict.crumbs.home}
            </LocaleLink>
          </li>
          <li aria-hidden>/</li>
          <li className="text-cream">{page.h1}</li>
        </ol>
      </nav>

      <section className="relative mt-5 overflow-hidden rounded-[2rem] bg-[radial-gradient(640px_280px_at_88%_0%,rgba(216,58,18,0.36),transparent_60%),radial-gradient(420px_240px_at_0%_100%,rgba(240,193,75,0.16),transparent_55%),linear-gradient(165deg,#1a0d08,#090807)] px-4 py-6 sm:px-8 sm:py-10">
        <div className="grid items-center gap-8 lg:grid-cols-2">
          <div className="min-w-0">
            <p className="text-xs font-semibold tracking-[0.22em] text-gold uppercase">{page.eyebrow}</p>
            <h1 className="font-display mt-2 break-words text-4xl leading-tight text-cream sm:text-5xl">{page.h1}</h1>
            <p className="mt-3 max-w-xl text-base leading-7 text-muted">{page.lead}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="#process" className="btn-primary rounded-full px-5 py-3 text-sm font-semibold">
                {guide.processCta}
              </a>
              <LocaleLink locale={locale} href="/contact-us" className="btn-ghost rounded-full px-5 py-3 text-sm font-semibold">
                {guide.contactCta}
              </LocaleLink>
            </div>
          </div>
          <div className="relative aspect-[16/9] overflow-hidden rounded-[1.6rem] ring-1 ring-gold/30">
            <Image src={SHAREHOLDER_IMAGES.hero} alt={guide.alts.hero} fill priority sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
          </div>
        </div>
      </section>

      <section className="mt-16">
        <div className="grid items-center gap-8 lg:grid-cols-2">
          <div className="min-w-0">
            <h2 className="font-display text-3xl text-cream">{guide.overviewTitle}</h2>
            <p className="mt-3 text-sm leading-7 text-muted">{guide.overviewLead}</p>
            <p className="mt-3 text-sm leading-7 text-gold-soft">{guide.overviewAside}</p>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-[1.6rem] ring-1 ring-gold/25">
            <Image src={SHAREHOLDER_IMAGES.meeting} alt={guide.alts.meeting} fill sizes="(max-width: 1024px) 100vw, 45vw" className="object-cover" />
          </div>
        </div>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2">
          {guide.overviewPoints.map((point) => (
            <li key={point.title} className="surface rounded-[1.4rem] p-5">
              <h3 className="text-lg font-semibold text-cream">{point.title}</h3>
              <p className="mt-2 text-sm leading-6 text-muted">{point.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section id="process" className="mt-16 scroll-mt-28">
        <h2 className="font-display text-3xl text-cream">{guide.processTitle}</h2>
        <p className="mt-2 max-w-3xl text-sm leading-7 text-muted">{guide.processLead}</p>
        <div className="relative mt-5 aspect-[16/9] overflow-hidden rounded-[1.6rem] ring-1 ring-orange/30 sm:aspect-[21/9]">
          <Image src={SHAREHOLDER_IMAGES.process} alt={guide.alts.process} fill sizes="(max-width: 1024px) 100vw, 80vw" className="object-cover" />
        </div>
        <ol className="relative mt-6 grid gap-4 lg:grid-cols-4">
          <span aria-hidden className="pointer-events-none absolute top-7 right-[12%] left-[12%] hidden h-px bg-gold/40 lg:block" />
          {guide.stages.map((stage, index) => (
            <li key={stage.title} className="surface relative rounded-[1.5rem] p-4">
              <span className="relative z-10 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#140e0a] ring-1 ring-gold/40">
                <StageMark index={index} />
              </span>
              <p className="mt-4 text-xs font-semibold tracking-[0.16em] text-gold">{String(index + 1).padStart(2, "0")}</p>
              <h3 className="mt-1 text-lg font-semibold text-cream">{stage.title}</h3>
              <p className="mt-2 text-sm leading-6 text-muted">{stage.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-16">
        <div className="grid items-end gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <h2 className="font-display text-3xl text-cream">{guide.prepareTitle}</h2>
            <p className="mt-2 text-sm leading-7 text-muted">{guide.prepareLead}</p>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-[1.6rem] ring-1 ring-gold/25">
            <Image src={SHAREHOLDER_IMAGES.prepare} alt={guide.alts.prepare} fill sizes="(max-width: 1024px) 100vw, 40vw" className="object-cover" />
          </div>
        </div>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {guide.prepare.map((item, index) => (
            <li key={item.title} className="surface rounded-[1.4rem] p-4">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-black/30 ring-1 ring-orange/30">
                <PrepareMark index={index} />
              </span>
              <h3 className="mt-3 text-base font-semibold text-cream">{item.title}</h3>
              <p className="mt-2 text-sm leading-6 text-muted">{item.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-16">
        <h2 className="font-display text-3xl text-cream">{guide.dutiesTitle}</h2>
        <p className="mt-2 max-w-3xl text-sm leading-7 text-muted">{guide.dutiesLead}</p>
        <div className="mt-5 grid gap-4 lg:grid-cols-2">
          <article className="overflow-hidden rounded-[1.8rem] bg-[linear-gradient(160deg,#3a160c,#120c09)] ring-1 ring-orange/40">
            <div className="relative h-40">
              <Image src={SHAREHOLDER_IMAGES.reporting} alt={guide.alts.reporting} fill sizes="(max-width: 1024px) 100vw, 45vw" className="object-cover" />
            </div>
            <div className="p-5">
              <h3 className="font-display text-2xl text-cream">{guide.dutiesPanelTitle}</h3>
              <ul className="mt-4 grid gap-3">
                {guide.duties.map((item) => (
                  <li key={item.title}>
                    <p className="text-sm font-semibold text-gold-soft">{item.title}</p>
                    <p className="mt-1 text-sm leading-6 text-cream">{item.text}</p>
                  </li>
                ))}
              </ul>
            </div>
          </article>
          <article className="overflow-hidden rounded-[1.8rem] bg-[linear-gradient(160deg,#2a2112,#100e0c)] ring-1 ring-gold/40">
            <div className="p-5">
              <h3 className="font-display text-2xl text-cream">{guide.writingPanelTitle}</h3>
              <ul className="mt-4 grid gap-3">
                {guide.writing.map((item) => (
                  <li key={item.title}>
                    <p className="text-sm font-semibold text-gold">{item.title}</p>
                    <p className="mt-1 text-sm leading-6 text-cream">{item.text}</p>
                  </li>
                ))}
              </ul>
              <p className="mt-4 rounded-2xl border border-gold/40 bg-black/30 px-4 py-3 text-sm leading-6 text-gold-soft">{guide.writingNote}</p>
            </div>
          </article>
        </div>
      </section>

      <section className="mt-16 overflow-hidden rounded-[2rem] border border-gold/40 bg-[#0c0a09] px-4 py-8 sm:px-8">
        <div className="grid items-center gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="relative aspect-[16/9] overflow-hidden rounded-[1.4rem] ring-1 ring-gold/30">
            <Image src={SHAREHOLDER_IMAGES.agreement} alt={guide.alts.agreement} fill sizes="(max-width: 1024px) 100vw, 40vw" className="object-cover" />
          </div>
          <div className="min-w-0">
            <h2 className="font-display text-3xl text-cream">{guide.termsTitle}</h2>
            <p className="mt-3 text-sm leading-7 text-muted">{guide.termsLead}</p>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {guide.termsPoints.map((point) => (
                <li key={point.title} className="rounded-2xl border border-gold/25 bg-black/30 p-4">
                  <h3 className="text-base font-semibold text-gold-soft">{point.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted">{point.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="mt-16">
        <h2 className="font-display text-3xl text-cream">{guide.checkTitle}</h2>
        <p className="mt-2 max-w-3xl text-sm leading-7 text-muted">{guide.checkLead}</p>
        <div className="mt-5">
          <PartnershipChecklist items={guide.checks} />
        </div>
      </section>

      <section className="mt-16">
        <h2 className="font-display text-3xl text-cream">{guide.faqTitle}</h2>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">{guide.faqLead}</p>
        <div className="mt-5">
          <FaqList items={guide.faqs} />
        </div>
      </section>

      <section className="mt-16">
        <h2 className="font-display text-3xl text-cream">{guide.relatedTitle}</h2>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">{guide.relatedLead}</p>
        <ul className="mt-5 grid gap-4 md:grid-cols-3">
          {guide.related.map((item, index) => (
            <li key={item.href} className="min-w-0">
              <LocaleLink locale={locale} href={item.href} className="surface group flex h-full flex-col overflow-hidden rounded-[1.6rem] transition duration-300 hover:-translate-y-1">
                <span className="relative block aspect-[4/3] bg-[#120c09]">
                  <Image src={RELATED_ART[index]} alt={relatedAlt[index]} fill sizes="(max-width: 768px) 100vw, 30vw" className="object-cover" />
                </span>
                <span className="flex flex-1 flex-col p-4">
                  <h3 className="text-lg font-semibold text-cream">{item.title}</h3>
                  <span className="mt-2 text-sm leading-6 text-muted">{item.text}</span>
                  <span className="mt-4 text-sm font-semibold text-orange">{item.link}</span>
                </span>
              </LocaleLink>
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}

function StageMark({ index }: { index: number }) {
  const common = "h-7 w-7 text-gold";
  if (index === 0) {
    return (
      <svg viewBox="0 0 48 48" className={common} aria-hidden>
        <path d="M10 16h28v18H10z" fill="none" stroke="currentColor" strokeWidth="1.8" />
        <path d="M10 16l14 10 14-10" fill="none" stroke="#ff6b1a" strokeWidth="1.8" />
      </svg>
    );
  }
  if (index === 1) {
    return (
      <svg viewBox="0 0 48 48" className={common} aria-hidden>
        <path d="M8 14h18v12H14z" fill="none" stroke="currentColor" strokeWidth="1.8" />
        <path d="M22 24h18v12H28z" fill="none" stroke="#ff6b1a" strokeWidth="1.8" />
      </svg>
    );
  }
  if (index === 2) {
    return (
      <svg viewBox="0 0 48 48" className={common} aria-hidden>
        <path d="M16 10h16l6 6v22H16z" fill="none" stroke="currentColor" strokeWidth="1.8" />
        <path d="M22 24h10M22 30h8" stroke="#ff6b1a" strokeWidth="1.8" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 48 48" className={common} aria-hidden>
      <circle cx="24" cy="24" r="12" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <path d="M17 24l5 5 9-10" fill="none" stroke="#ff6b1a" strokeWidth="1.8" />
    </svg>
  );
}

function PrepareMark({ index }: { index: number }) {
  const common = "h-6 w-6 text-orange";
  if (index === 0) {
    return (
      <svg viewBox="0 0 48 48" className={common} aria-hidden>
        <circle cx="24" cy="16" r="6" fill="none" stroke="currentColor" strokeWidth="1.8" />
        <path d="M12 36c2-7 7-10 12-10s10 3 12 10" fill="none" stroke="#f0c14b" strokeWidth="1.8" />
      </svg>
    );
  }
  if (index === 1) {
    return (
      <svg viewBox="0 0 48 48" className={common} aria-hidden>
        <path d="M24 10c6 0 10 5 10 10 0 8-10 18-10 18S14 28 14 20c0-5 4-10 10-10z" fill="none" stroke="currentColor" strokeWidth="1.8" />
        <circle cx="24" cy="20" r="3" fill="#f0c14b" />
      </svg>
    );
  }
  if (index === 2) {
    return (
      <svg viewBox="0 0 48 48" className={common} aria-hidden>
        <path d="M14 12h20v24H14z" fill="none" stroke="currentColor" strokeWidth="1.8" />
        <path d="M19 22l3 3 7-7" fill="none" stroke="#f0c14b" strokeWidth="1.8" />
      </svg>
    );
  }
  if (index === 3) {
    return (
      <svg viewBox="0 0 48 48" className={common} aria-hidden>
        <path d="M10 16h16v10H16z" fill="none" stroke="currentColor" strokeWidth="1.8" />
        <path d="M22 22h16v10H26z" fill="none" stroke="#f0c14b" strokeWidth="1.8" />
      </svg>
    );
  }
  if (index === 4) {
    return (
      <svg viewBox="0 0 48 48" className={common} aria-hidden>
        <path d="M12 14h24v20H12z" fill="none" stroke="currentColor" strokeWidth="1.8" />
        <path d="M18 22h12M18 28h8" stroke="#f0c14b" strokeWidth="1.8" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 48 48" className={common} aria-hidden>
      <path d="M14 12h14l6 6v18H14z" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <path d="M28 12v6h6" stroke="#f0c14b" strokeWidth="1.8" />
    </svg>
  );
}
