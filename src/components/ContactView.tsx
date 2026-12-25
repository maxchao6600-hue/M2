import Image from "next/image";
import { ContactForm } from "@/components/Forms";
import { JsonLd } from "@/components/JsonLd";
import { LocaleLink } from "@/components/LocaleLink";
import type { Dictionary } from "@/content/types";
import { CONTACT_IMAGES } from "@/lib/assets";
import { SOCIALS, absoluteUrl, type Locale } from "@/lib/site";

const CATEGORY_IMAGES = [
  CONTACT_IMAGES.account,
  CONTACT_IMAGES.deposit,
  CONTACT_IMAGES.games,
  CONTACT_IMAGES.promotion,
  CONTACT_IMAGES.partnership,
  CONTACT_IMAGES.technical,
] as const;

const RELATED_IMAGES: Record<string, { src: string; key: "faq" | "cashier" | "payments" }> = {
  "/faq": { src: CONTACT_IMAGES.faq, key: "faq" },
  "/topup-withdrawal-guide": { src: CONTACT_IMAGES.cashier, key: "cashier" },
  "/payment-methods": { src: CONTACT_IMAGES.payments, key: "payments" },
};

const CHANNEL_ACCENT: Record<string, string> = {
  Facebook: "border-[#8ea0c4]",
  X: "border-cream/70",
  Instagram: "border-[#c48a62]",
  Threads: "border-gold/70",
  YouTube: "border-orange",
  Reddit: "border-[#c56a45]",
};

export function ContactView({ locale, dict, path }: { locale: Locale; dict: Dictionary; path: string }) {
  const page = dict.pages.contact;
  const guide = page.guide;
  const categoryAlts = [guide.alts.account, guide.alts.deposit, guide.alts.games, guide.alts.promotion, guide.alts.partnership, guide.alts.technical] as const;
  const telegram = SOCIALS.find((social) => social.href.includes("t.me"));
  const updates = SOCIALS.filter((social) => !social.href.includes("t.me"));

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

      <section className="mt-5 grid items-stretch gap-4 lg:grid-cols-[0.86fr_1.14fr]">
        <div className="flex min-w-0 flex-col justify-center rounded-[2rem] bg-[#120c09] px-5 py-7 ring-1 ring-gold/25 sm:px-8 sm:py-10">
          <p className="text-xs font-semibold tracking-[0.22em] text-gold uppercase">{page.eyebrow}</p>
          <h1 className="font-display mt-2 break-words text-4xl leading-tight text-cream sm:text-5xl">{page.h1}</h1>
          <p className="mt-3 max-w-xl text-base leading-7 text-muted">{page.lead}</p>
          <a href="#message" className="btn-primary mt-6 inline-flex w-fit rounded-full px-5 py-3 text-sm font-semibold">
            {guide.formCta}
          </a>
          {telegram ? (
            <aside className="mt-6 rounded-2xl border border-orange/40 bg-black/40 p-4">
              <p className="text-xs font-semibold tracking-[0.16em] text-gold uppercase">{guide.replyLabel}</p>
              <a href={telegram.href} target="_blank" rel="noreferrer" className="mt-2 block text-lg font-semibold text-cream hover:text-gold">
                {telegram.label}
              </a>
              <p className="mt-1 text-sm text-orange">{telegram.href.replace(/^https:\/\//, "")}</p>
              <p className="mt-3 text-xs leading-5 text-muted">{guide.publicLabel}</p>
            </aside>
          ) : null}
        </div>
        <div className="relative min-h-72 overflow-hidden rounded-[2rem] ring-1 ring-gold/30 sm:min-h-96 lg:min-h-[34rem]">
          <Image src={CONTACT_IMAGES.hero} alt={guide.alts.hero} fill priority sizes="(max-width: 1024px) 100vw, 58vw" className="object-cover" />
        </div>
      </section>

      <section className="mt-12">
        <h2 className="font-display text-3xl text-cream">{guide.channelsTitle}</h2>
        <p className="mt-2 max-w-3xl text-sm leading-7 text-muted">{guide.channelsLead}</p>
        <div className="mt-5 grid gap-4 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="relative min-h-56 overflow-hidden rounded-[1.6rem] ring-1 ring-gold/25">
            <Image src={CONTACT_IMAGES.channels} alt={guide.alts.channels} fill sizes="(max-width: 1024px) 100vw, 34vw" className="object-cover" />
          </div>
          {telegram ? (
            <a href={telegram.href} target="_blank" rel="noreferrer" className="grid overflow-hidden rounded-[1.6rem] bg-[#2a160f] ring-2 ring-orange/55 transition hover:-translate-y-0.5 sm:grid-cols-[0.9fr_1.1fr]">
              <div className="relative aspect-[4/3] sm:aspect-auto sm:min-h-56">
                <Image src={CONTACT_IMAGES.telegram} alt={guide.alts.telegram} fill sizes="(max-width: 640px) 100vw, 28vw" className="object-cover" />
              </div>
              <div className="flex min-w-0 flex-col justify-center p-5">
                <p className="text-xs font-semibold tracking-[0.16em] text-gold uppercase">{guide.replyLabel}</p>
                <p className="mt-2 text-2xl font-semibold text-cream">{telegram.label}</p>
                <p className="mt-3 text-sm font-semibold break-all text-orange">{telegram.href.replace(/^https:\/\//, "")}</p>
              </div>
            </a>
          ) : null}
        </div>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {updates.map((social) => (
            <li key={social.href}>
              <a href={social.href} target="_blank" rel="noreferrer" className={`flex h-full items-center gap-3 rounded-2xl border-l-4 bg-[#120c09] px-4 py-3 ring-1 ring-white/10 transition hover:-translate-y-0.5 ${CHANNEL_ACCENT[social.label] ?? "border-gold/50"}`}>
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-black/50 text-sm font-semibold text-gold" aria-hidden>
                  {social.label.slice(0, 1)}
                </span>
                <span className="min-w-0">
                  <span className="block text-[0.68rem] font-semibold tracking-[0.14em] text-muted uppercase">{guide.publicLabel}</span>
                  <span className="block text-base font-semibold text-cream">{social.label}</span>
                  <span className="block truncate text-xs text-orange">{social.href.replace(/^https:\/\//, "")}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-12">
        <h2 className="font-display text-3xl text-cream">{guide.categoriesTitle}</h2>
        <p className="mt-2 max-w-3xl text-sm leading-7 text-muted">{guide.categoriesLead}</p>
        <ul className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-6">
          {guide.categories.map((item, index) => {
            const span = index < 2 ? "xl:col-span-3" : index === 5 ? "xl:col-span-6" : "xl:col-span-2";
            const wide = index === 5;
            return (
              <li key={item.title} className={`${span} group overflow-hidden rounded-[1.5rem] bg-[#120c09] ring-1 ring-gold/20 transition hover:-translate-y-0.5 hover:ring-gold/50`}>
                <div className={wide ? "md:grid md:grid-cols-[18rem_1fr]" : ""}>
                  <div className={`relative overflow-hidden ${wide ? "aspect-[16/9] md:aspect-auto md:min-h-44" : "aspect-[16/9]"}`}>
                    <Image src={CATEGORY_IMAGES[index]} alt={categoryAlts[index]} fill sizes={wide ? "(max-width: 768px) 100vw, 24vw" : "(max-width: 768px) 100vw, 32vw"} className="object-cover transition duration-500 group-hover:scale-105" />
                  </div>
                  <div className="min-w-0 p-4 sm:p-5">
                    <h3 className="text-lg font-semibold text-cream">{item.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-muted">{item.text}</p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      <section id="message" className="mt-12 scroll-mt-28 grid items-start gap-5 lg:grid-cols-[0.84fr_1.16fr]">
        <div className="grid gap-4">
          <div className="relative aspect-[16/9] overflow-hidden rounded-[1.6rem] ring-1 ring-gold/25 lg:aspect-[4/5]">
            <Image src={CONTACT_IMAGES.form} alt={guide.alts.form} fill sizes="(max-width: 1024px) 100vw, 40vw" className="object-cover" />
          </div>
          <div className="rounded-[1.5rem] border border-gold/25 bg-[#120c09] p-5">
            <h2 className="font-display text-2xl text-cream">{guide.processTitle}</h2>
            <p className="mt-2 text-sm leading-6 text-muted">{guide.processLead}</p>
            <ol className="mt-4 grid gap-4">
              {guide.steps.map((step, index) => (
                <li key={step.title} className="grid grid-cols-[2.5rem_1fr] gap-3">
                  <span className="font-display text-2xl leading-none text-orange">{String(index + 1).padStart(2, "0")}</span>
                  <div className="min-w-0">
                    <h3 className="text-base font-semibold text-cream">{step.title}</h3>
                    <p className="mt-1 text-sm leading-6 text-muted">{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
        <ContactForm forms={dict.forms} title={guide.formTitle} />
      </section>

      <section className="mt-12">
        <div className="grid items-center gap-5 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="relative aspect-[16/9] overflow-hidden rounded-[1.6rem] ring-1 ring-gold/30">
            <Image src={CONTACT_IMAGES.security} alt={guide.alts.security} fill sizes="(max-width: 1024px) 100vw, 55vw" className="object-cover" />
          </div>
          <div className="min-w-0">
            <h2 className="font-display text-3xl text-cream">{guide.securityTitle}</h2>
            <p className="mt-3 text-sm leading-7 text-muted">{guide.securityLead}</p>
          </div>
        </div>
        <ul className="mt-4 grid gap-3 md:grid-cols-2">
          {guide.security.map((item, index) => (
            <li key={item.title} className={securityClass(index)}>
              <h3 className="text-base font-semibold text-gold-soft">{item.title}</h3>
              <p className="mt-2 text-sm leading-6 text-muted">{item.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-12">
        <h2 className="font-display text-3xl text-cream">{guide.relatedTitle}</h2>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">{guide.relatedLead}</p>
        <ul className="mt-5 grid gap-4 md:grid-cols-3">
          {guide.related.map((item) => {
            const visual = RELATED_IMAGES[item.href];
            return (
              <li key={item.href}>
                <LocaleLink locale={locale} href={item.href} className="group flex h-full flex-col overflow-hidden rounded-[1.5rem] bg-[#0c0a09] ring-1 ring-gold/20 transition hover:-translate-y-1 hover:ring-orange/50">
                  {visual ? (
                    <div className="relative aspect-[16/9]">
                      <Image src={visual.src} alt={guide.alts[visual.key]} fill sizes="(max-width: 768px) 100vw, 30vw" className="object-cover transition duration-500 group-hover:scale-105" />
                    </div>
                  ) : null}
                  <span className="flex flex-1 flex-col p-4">
                    <h3 className="text-lg font-semibold text-cream">{item.title}</h3>
                    <span className="mt-2 text-sm leading-6 text-muted">{item.text}</span>
                    <span className="mt-4 text-sm font-semibold text-orange">{item.link}</span>
                  </span>
                </LocaleLink>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="relative mt-12 overflow-hidden rounded-[2rem] ring-1 ring-orange/40">
        <div className="absolute inset-0">
          <Image src={CONTACT_IMAGES.cta} alt={guide.alts.cta} fill sizes="100vw" className="object-cover" />
        </div>
        <div className="absolute inset-0 bg-black/72" />
        <div className="relative max-w-2xl px-5 py-14 sm:px-10 sm:py-16">
          <h2 className="font-display text-3xl text-cream sm:text-4xl">{guide.formTitle}</h2>
          <p className="mt-3 text-sm leading-7 text-cream/85">{guide.processLead}</p>
          <a href="#message" className="btn-primary mt-6 inline-flex rounded-full px-5 py-3 text-sm font-semibold">
            {guide.formCta}
          </a>
        </div>
      </section>
    </article>
  );
}

function securityClass(index: number) {
  const shared = "rounded-2xl p-4";
  if (index === 0) return `${shared} border-l-4 border-orange bg-black/45`;
  if (index === 1) return `${shared} border border-gold/40 bg-[#1a120c]`;
  if (index === 2) return `${shared} ring-1 ring-cream/15 bg-[#090807]`;
  return `${shared} border border-orange/35 bg-[#24140f]`;
}
