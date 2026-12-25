import Image from "next/image";
import { FaqList } from "@/components/FaqList";
import { JsonLd } from "@/components/JsonLd";
import { LocaleLink } from "@/components/LocaleLink";
import { TermsToc } from "@/components/TermsToc";
import type { Dictionary } from "@/content/types";
import { absoluteUrl, type Locale } from "@/lib/site";

const visuals = {
  hero: "/images/shareholder/hero.webp",
  eligibility: "/images/faq/register.webp",
  account: "/images/contact/account.webp",
  promotions: "/images/contact/promotion.webp",
  payment: "/images/cashier/methods.webp",
  compliance: "/images/shareholder/agreement.webp",
} as const;

export function TermsView({ locale, dict, path }: { locale: Locale; dict: Dictionary; path: string }) {
  const page = dict.pages.terms;
  const guide = page.guide;
  const jumps = [guide.toc[1], guide.toc[3], guide.toc[7], guide.toc[16]];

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

      <header className="mt-5 grid items-center gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
        <div className="min-w-0">
          <p className="text-xs font-semibold tracking-[0.28em] text-gold uppercase">{page.eyebrow}</p>
          <h1 className="font-display mt-3 text-4xl text-cream sm:text-6xl">{page.h1}</h1>
          <p className="font-display mt-3 text-2xl leading-snug text-gold-soft sm:text-3xl">{guide.headline}</p>
          <p className="mt-4 max-w-2xl text-base leading-7 text-cream/90">{page.lead}</p>
          <p className="mt-4 flex flex-wrap gap-x-6 gap-y-1 text-sm text-muted">
            <span>
              {guide.updatedLabel}: <time dateTime="2026-11-06">{guide.updated}</time>
            </span>
            <span>
              {guide.versionLabel}: {guide.version}
            </span>
          </p>
          <ul className="mt-5 flex flex-wrap gap-2">
            {jumps.map((item) =>
              item ? (
                <li key={item.id}>
                  <a href={`#${item.id}`} className="inline-flex rounded-full border border-gold/35 px-3 py-1.5 text-sm text-cream hover:text-gold">
                    {item.label}
                  </a>
                </li>
              ) : null,
            )}
          </ul>
        </div>
        <div className="relative aspect-[4/3] overflow-hidden rounded-[1.6rem] ring-1 ring-gold/30">
          <Image src={visuals.hero} alt={guide.alts.hero} fill priority sizes="(max-width: 1024px) 100vw, 40vw" className="object-cover" />
        </div>
      </header>

      <aside className="mt-6 border-l-4 border-orange bg-[#24160f] px-5 py-4">
        <p className="text-xs font-semibold tracking-[0.2em] text-orange uppercase">{guide.noticeLabel}</p>
        <p className="mt-2 text-base leading-7 text-cream">{guide.notice}</p>
      </aside>

      <div className="mt-8 grid items-start gap-8 lg:grid-cols-[16.5rem_minmax(0,1fr)]">
        <TermsToc title={guide.tocTitle} items={guide.toc} />

        <div className="min-w-0 grid gap-8">
          <section id="intro" className="scroll-mt-28">
            <h2 className="font-display text-3xl text-cream">{guide.introTitle}</h2>
            <div className="mt-4 grid gap-3 text-[15px] leading-7 text-cream/90">
              {guide.intro.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </section>

          <section id="eligibility" className="scroll-mt-28 border-t border-gold/15 pt-8">
            <div className="grid items-start gap-5 md:grid-cols-[minmax(0,1fr)_13rem]">
              <div>
                <h2 className="font-display text-3xl text-cream">{guide.eligibilityTitle}</h2>
                <div className="mt-4 grid gap-3 text-[15px] leading-7 text-cream/90">
                  {guide.eligibility.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
                <p className="mt-4 border border-gold bg-[#1a140c] px-4 py-3 text-sm font-semibold leading-6 text-gold">{guide.ageNotice}</p>
              </div>
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl ring-1 ring-gold/25">
                <Image src={visuals.eligibility} alt={guide.alts.eligibility} fill sizes="(max-width: 768px) 100vw, 13rem" className="object-cover" />
              </div>
            </div>
          </section>

          <section id="law" className="scroll-mt-28 border-t border-gold/15 pt-8">
            <div className="grid items-start gap-5 md:grid-cols-[13rem_minmax(0,1fr)]">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl ring-1 ring-gold/25">
                <Image src={visuals.compliance} alt={guide.alts.compliance} fill sizes="(max-width: 768px) 100vw, 13rem" className="object-cover" />
              </div>
              <div>
                <h2 className="font-display text-3xl text-cream">{guide.lawTitle}</h2>
                <div className="mt-4 grid gap-3 text-[15px] leading-7 text-cream/90">
                  {guide.law.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <section id="use" className="scroll-mt-28 border-t border-gold/15 pt-8">
            <h2 className="font-display text-3xl text-cream">{guide.useTitle}</h2>
            <p className="mt-4 text-[15px] leading-7 text-cream/90">{guide.useLead}</p>
            <div className="mt-5 grid gap-4 md:grid-cols-2">
              <div className="border-t-2 border-gold bg-[#14110e] p-4">
                <h3 className="font-display text-xl text-gold">{guide.permittedTitle}</h3>
                <ul className="mt-3 grid gap-2 text-sm leading-6 text-cream">
                  {guide.permitted.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div className="border-t-2 border-orange bg-[#1c120e] p-4">
                <h3 className="font-display text-xl text-orange">{guide.prohibitedTitle}</h3>
                <ul className="mt-3 grid gap-2 text-sm leading-6 text-cream">
                  {guide.prohibitedUse.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          <section id="account" className="scroll-mt-28 border-t border-gold/15 pt-8">
            <div className="grid items-start gap-5 md:grid-cols-[minmax(0,1fr)_13rem]">
              <div>
                <h2 className="font-display text-3xl text-cream">{guide.accountTitle}</h2>
                <div className="mt-4 grid gap-3 text-[15px] leading-7 text-cream/90">
                  {guide.account.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </div>
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl ring-1 ring-gold/25">
                <Image src={visuals.account} alt={guide.alts.account} fill sizes="(max-width: 768px) 100vw, 13rem" className="object-cover" />
              </div>
            </div>
          </section>

          <section id="games" className="scroll-mt-28 border-t border-gold/15 pt-8">
            <h2 className="font-display text-3xl text-cream">{guide.gamesTitle}</h2>
            <ol className="mt-4 grid gap-3">
              {guide.games.map((item, index) => (
                <li key={item.title} className="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-3 border border-gold/20 bg-[#120e0b] p-4">
                  <span className="font-display text-2xl text-gold">{String.fromCharCode(65 + index)}</span>
                  <span>
                    <span className="block font-semibold text-cream">{item.title}</span>
                    <span className="mt-1 block text-sm leading-6 text-cream/85">{item.text}</span>
                  </span>
                </li>
              ))}
            </ol>
          </section>

          <section id="promo" className="scroll-mt-28 border-t border-gold/15 pt-8">
            <div className="grid items-start gap-5 md:grid-cols-[13rem_minmax(0,1fr)]">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl ring-1 ring-gold/25">
                <Image src={visuals.promotions} alt={guide.alts.promotions} fill sizes="(max-width: 768px) 100vw, 13rem" className="object-cover" />
              </div>
              <div>
                <h2 className="font-display text-3xl text-cream">{guide.promoTitle}</h2>
                <div className="mt-4 grid gap-3 text-[15px] leading-7 text-cream/90">
                  {guide.promo.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
                <p className="mt-4 bg-gold px-4 py-3 text-sm font-semibold leading-6 text-[#1a1208]">{guide.promoNotice}</p>
              </div>
            </div>
          </section>

          <section id="cashier" className="scroll-mt-28 border-t border-gold/15 pt-8">
            <h2 className="font-display text-3xl text-cream">{guide.cashierTitle}</h2>
            <div className="mt-4 grid gap-3 text-[15px] leading-7 text-cream/90">
              {guide.cashier.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <ul className="mt-4 flex flex-wrap gap-3">
              {guide.cashierLinks.map((link) => (
                <li key={link.href}>
                  <LocaleLink locale={locale} href={link.href} className="btn-ghost rounded-full px-4 py-2 text-sm font-semibold">
                    {link.label}
                  </LocaleLink>
                </li>
              ))}
            </ul>
          </section>

          <section id="methods" className="scroll-mt-28 border-t border-gold/15 pt-8">
            <div className="grid items-start gap-5 md:grid-cols-[minmax(0,1fr)_13rem]">
              <div>
                <h2 className="font-display text-3xl text-cream">{guide.methodsTitle}</h2>
                <div className="mt-4 grid gap-3 text-[15px] leading-7 text-cream/90">
                  {guide.methods.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
                <h3 className="mt-5 text-lg font-semibold text-gold">{guide.safetyTitle}</h3>
                <ol className="mt-3 grid gap-2">
                  {guide.safety.map((item, index) => (
                    <li key={item} className="grid grid-cols-[2rem_minmax(0,1fr)] items-start gap-2 text-sm leading-6 text-cream">
                      <span className="font-display text-gold">{String(index + 1).padStart(2, "0")}</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ol>
              </div>
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl ring-1 ring-gold/25">
                <Image src={visuals.payment} alt={guide.alts.payment} fill sizes="(max-width: 768px) 100vw, 13rem" className="object-cover" />
              </div>
            </div>
          </section>

          <section id="banned" className="scroll-mt-28 border-t border-gold/15 pt-8">
            <h2 className="font-display text-3xl text-cream">{guide.bannedTitle}</h2>
            <ul className="mt-4 grid gap-2 sm:grid-cols-2">
              {guide.banned.map((item) => (
                <li key={item} className="border border-orange/30 bg-[#1a100c] px-4 py-3 text-sm leading-6 text-cream">
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-[15px] leading-7 text-cream/90">{guide.bannedNote}</p>
          </section>

          <section id="care" className="scroll-mt-28 border-t border-gold/15 pt-8">
            <h2 className="font-display text-3xl text-cream">{guide.careTitle}</h2>
            <ul className="mt-4 grid gap-2">
              {guide.care.map((item) => (
                <li key={item} className="border-l-2 border-gold pl-3 text-[15px] leading-7 text-cream/90">
                  {item}
                </li>
              ))}
            </ul>
            <ul className="mt-4 flex flex-wrap gap-3">
              {guide.careLinks.map((link) => (
                <li key={link.href}>
                  <LocaleLink locale={locale} href={link.href} className="text-sm font-semibold text-gold underline decoration-gold/40 underline-offset-4">
                    {link.label}
                  </LocaleLink>
                </li>
              ))}
            </ul>
          </section>

          <section id="ip" className="scroll-mt-28 border-t border-gold/15 pt-8">
            <h2 className="font-display text-3xl text-cream">{guide.ipTitle}</h2>
            <div className="mt-4 grid gap-3 text-[15px] leading-7 text-cream/90">
              {guide.ip.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </section>

          <section id="third" className="scroll-mt-28 border-t border-gold/15 pt-8">
            <h2 className="font-display text-3xl text-cream">{guide.thirdTitle}</h2>
            <div className="mt-4 grid gap-3 text-[15px] leading-7 text-cream/90">
              {guide.third.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </section>

          <section id="availability" className="scroll-mt-28 border-t border-gold/15 pt-8">
            <h2 className="font-display text-3xl text-cream">{guide.availabilityTitle}</h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {guide.availability.map((paragraph, index) => (
                <p key={paragraph} className="bg-[#14110e] p-4 text-sm leading-6 text-cream">
                  <span className="mb-1 block font-display text-gold">{String(index + 1).padStart(2, "0")}</span>
                  {paragraph}
                </p>
              ))}
            </div>
          </section>

          <section id="disclaimer" className="scroll-mt-28 border-t border-gold/15 pt-8">
            <h2 className="font-display text-3xl text-cream">{guide.disclaimerTitle}</h2>
            <div className="mt-4 grid gap-3 text-[15px] leading-7 text-cream/90">
              {guide.disclaimer.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </section>

          <section id="changes" className="scroll-mt-28 border-t border-gold/15 pt-8">
            <h2 className="font-display text-3xl text-cream">{guide.changesTitle}</h2>
            <div className="mt-4 grid gap-3 text-[15px] leading-7 text-cream/90">
              {guide.changes.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </section>

          <section id="complaints" className="scroll-mt-28 border-t border-gold/15 pt-8">
            <h2 className="font-display text-3xl text-cream">{guide.complaintsTitle}</h2>
            <div className="mt-4 grid gap-3 text-[15px] leading-7 text-cream/90">
              {guide.complaints.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </section>

          <section id="faq" className="scroll-mt-28 border-t border-gold/15 pt-8">
            <h2 className="font-display text-3xl text-cream">{guide.faqTitle}</h2>
            <p className="mt-3 text-[15px] leading-7 text-cream/90">{guide.faqLead}</p>
            <div className="mt-4">
              <FaqList items={guide.faqs} />
            </div>
          </section>

          <section id="proceed" className="scroll-mt-28 border border-gold bg-[#1a140c] p-5 sm:p-7">
            <h2 className="font-display text-3xl text-gold-soft">{guide.closeTitle}</h2>
            <p className="mt-3 text-[15px] leading-7 text-cream">{guide.close}</p>
            <ul className="mt-4 flex flex-wrap gap-3">
              {guide.closeLinks.slice(0, 2).map((link) => (
                <li key={link.href}>
                  <LocaleLink locale={locale} href={link.href} className="btn-ghost rounded-full px-4 py-2 text-sm font-semibold">
                    {link.label}
                  </LocaleLink>
                </li>
              ))}
            </ul>
            <LocaleLink locale={locale} href="/contact-us" className="btn-primary mt-5 inline-flex rounded-full px-5 py-2.5 text-sm font-semibold">
              {guide.closeCta}
            </LocaleLink>
          </section>
        </div>
      </div>
    </article>
  );
}
