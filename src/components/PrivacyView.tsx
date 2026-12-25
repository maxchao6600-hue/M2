import Image from "next/image";
import { FaqList } from "@/components/FaqList";
import { JsonLd } from "@/components/JsonLd";
import { LocaleLink } from "@/components/LocaleLink";
import type { Dictionary } from "@/content/types";
import { PRIVACY_IMAGES } from "@/lib/assets";
import { absoluteUrl, SOCIALS, type Locale } from "@/lib/site";

const telegram = SOCIALS.find((item) => item.label === "Telegram");

export function PrivacyView({ locale, dict, path }: { locale: Locale; dict: Dictionary; path: string }) {
  const page = dict.pages.privacy;
  const guide = page.guide;

  return (
    <article className="mx-auto min-w-0 max-w-4xl overflow-x-clip px-4 py-6 sm:px-6 sm:py-8">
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

      <header className="mt-5">
        <div className="relative aspect-[16/7] max-h-72 overflow-hidden rounded-[1.6rem] ring-1 ring-gold/25">
          <Image src={PRIVACY_IMAGES.hero} alt="" fill priority sizes="(max-width: 896px) 100vw, 896px" className="object-cover" />
        </div>
        <p className="mt-6 text-xs font-semibold tracking-[0.28em] text-gold uppercase">{page.eyebrow}</p>
        <h1 className="font-display mt-3 text-4xl text-cream sm:text-6xl">{page.h1}</h1>
        <p className="font-display mt-3 text-2xl leading-snug text-gold-soft sm:text-3xl">{guide.headline}</p>
        <p className="mt-4 text-base leading-7 text-cream/90">{page.lead}</p>
        <p className="mt-4 flex flex-wrap gap-x-6 gap-y-1 text-sm text-muted">
          <span>
            {guide.updatedLabel}: <time dateTime="2026-11-06">{guide.updated}</time>
          </span>
          <span>
            {guide.versionLabel}: {guide.version}
          </span>
        </p>
      </header>

      <nav aria-label={guide.tocTitle} className="mt-8 rounded-[1.4rem] border border-gold/25 bg-[#120e0b] p-5">
        <h2 className="text-sm font-semibold tracking-[0.16em] text-gold uppercase">{guide.tocTitle}</h2>
        <ol className="mt-3 grid gap-2 sm:grid-cols-2">
          {guide.toc.map((item, index) => (
            <li key={item.id}>
              <a href={`#${item.id}`} className="text-sm leading-6 text-cream hover:text-gold">
                <span className="mr-2 font-display text-gold">{String(index + 1).padStart(2, "0")}</span>
                {item.label}
              </a>
            </li>
          ))}
        </ol>
      </nav>

      <section id="overview" className="mt-12 scroll-mt-28">
        <h2 className="font-display text-3xl text-cream">{guide.overviewTitle}</h2>
        <ol className="mt-5 grid gap-4">
          {guide.overview.map((item, index) => (
            <li key={item.title} className="grid gap-1 border-t border-white/10 pt-4 sm:grid-cols-[7rem_1fr]">
              <p className="font-display text-sm text-orange">{String(index + 1).padStart(2, "0")}</p>
              <div>
                <h3 className="text-lg font-semibold text-cream">{item.title}</h3>
                <p className="mt-1 text-sm leading-7 text-muted">{item.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section id="collect" className="mt-12 scroll-mt-28">
        <div className="grid items-start gap-6 lg:grid-cols-[1fr_16rem]">
          <div className="min-w-0">
            <h2 className="font-display text-3xl text-cream">{guide.collectTitle}</h2>
            <p className="mt-3 text-sm leading-7 text-muted">{guide.collectLead}</p>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl ring-1 ring-white/10">
            <Image src={PRIVACY_IMAGES.data} alt="" fill sizes="16rem" className="object-cover" />
          </div>
        </div>
        <Sub title={guide.providedTitle} items={guide.provided} />
        <Sub title={guide.technicalTitle} items={guide.technical} />
        <Sub title={guide.accountTitle} items={guide.account} />
        <Sub title={guide.commsTitle} items={guide.comms} />
      </section>

      <section id="use" className="mt-12 scroll-mt-28">
        <h2 className="font-display text-3xl text-cream">{guide.useTitle}</h2>
        <ul className="mt-5 grid gap-4">
          {guide.use.map((item) => (
            <li key={item.title}>
              <h3 className="text-base font-semibold text-cream">{item.title}</h3>
              <p className="mt-1 text-sm leading-7 text-muted">{item.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section id="cookies" className="mt-12 scroll-mt-28">
        <h2 className="font-display text-3xl text-cream">{guide.cookiesTitle}</h2>
        <div className="mt-4 grid items-start gap-6 lg:grid-cols-[14rem_1fr]">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl ring-1 ring-white/10">
            <Image src={PRIVACY_IMAGES.cookies} alt="" fill sizes="14rem" className="object-cover" />
          </div>
          <div className="min-w-0">
            {guide.cookies.map((item) => (
              <p key={item.slice(0, 40)} className="mt-3 text-sm leading-7 text-muted first:mt-0">
                {item}
              </p>
            ))}
            <p className="mt-4 border-l-2 border-gold pl-4 text-sm leading-7 text-cream/90">{guide.cookiesManage}</p>
          </div>
        </div>
      </section>

      <section id="third" className="mt-12 scroll-mt-28">
        <h2 className="font-display text-3xl text-cream">{guide.thirdTitle}</h2>
        <ul className="mt-5 grid gap-4">
          {guide.third.map((item) => (
            <li key={item.title} className="border-t border-white/10 pt-4">
              <h3 className="text-base font-semibold text-cream">{item.title}</h3>
              <p className="mt-1 text-sm leading-7 text-muted">{item.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section id="sharing" className="mt-12 scroll-mt-28">
        <h2 className="font-display text-3xl text-cream">{guide.shareTitle}</h2>
        <ul className="mt-4 grid gap-3">
          {guide.share.map((item) => (
            <li key={item.slice(0, 36)} className="text-sm leading-7 text-muted">
              {item}
            </li>
          ))}
        </ul>
        <p className="mt-4 rounded-2xl bg-[#1a120c] p-4 text-sm leading-7 text-cream/90 ring-1 ring-gold/20">{guide.shareNote}</p>
      </section>

      <section id="retention" className="mt-12 scroll-mt-28">
        <div className="grid items-center gap-6 lg:grid-cols-[1fr_15rem]">
          <h2 className="font-display text-3xl text-cream">{guide.retentionTitle}</h2>
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl ring-1 ring-white/10">
            <Image src={PRIVACY_IMAGES.retention} alt="" fill sizes="15rem" className="object-cover" />
          </div>
        </div>
        <ul className="mt-5 grid gap-4">
          {guide.retention.map((item) => (
            <li key={item.title}>
              <h3 className="text-base font-semibold text-cream">{item.title}</h3>
              <p className="mt-1 text-sm leading-7 text-muted">{item.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section id="security" className="mt-12 scroll-mt-28">
        <h2 className="font-display text-3xl text-cream">{guide.securityTitle}</h2>
        <div className="mt-4 grid items-start gap-6 lg:grid-cols-[15rem_1fr]">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl ring-1 ring-white/10">
            <Image src={PRIVACY_IMAGES.security} alt="" fill sizes="15rem" className="object-cover" />
          </div>
          <div className="min-w-0">
            {guide.security.map((item) => (
              <p key={item.slice(0, 40)} className="mt-3 text-sm leading-7 text-muted first:mt-0">
                {item}
              </p>
            ))}
          </div>
        </div>
        <p className="mt-5 border-l-2 border-orange bg-[#1a100c] px-4 py-3 text-sm leading-7 text-cream">{guide.safetyNotice}</p>
      </section>

      <section id="rights" className="mt-12 scroll-mt-28">
        <div className="grid items-start gap-6 lg:grid-cols-[1fr_15rem]">
          <div className="min-w-0">
            <h2 className="font-display text-3xl text-cream">{guide.rightsTitle}</h2>
            <ul className="mt-4 grid gap-3">
              {guide.rights.map((item) => (
                <li key={item.slice(0, 36)} className="text-sm leading-7 text-muted">
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl ring-1 ring-white/10">
            <Image src={PRIVACY_IMAGES.rights} alt="" fill sizes="15rem" className="object-cover" />
          </div>
        </div>
        <p className="mt-4 text-sm leading-7 text-cream/90">{guide.rightsLaw}</p>
      </section>

      <section id="children" className="mt-12 scroll-mt-28">
        <h2 className="font-display text-3xl text-cream">{guide.childrenTitle}</h2>
        {guide.children.map((item) => (
          <p key={item.slice(0, 40)} className="mt-3 text-sm leading-7 text-muted">
            {item}
          </p>
        ))}
      </section>

      <section id="transfers" className="mt-12 scroll-mt-28">
        <h2 className="font-display text-3xl text-cream">{guide.transferTitle}</h2>
        {guide.transfer.map((item) => (
          <p key={item.slice(0, 40)} className="mt-3 text-sm leading-7 text-muted">
            {item}
          </p>
        ))}
      </section>

      <section id="updates" className="mt-12 scroll-mt-28">
        <h2 className="font-display text-3xl text-cream">{guide.updatesTitle}</h2>
        {guide.updates.map((item) => (
          <p key={item.slice(0, 40)} className="mt-3 text-sm leading-7 text-muted">
            {item}
          </p>
        ))}
      </section>

      <section id="faq" className="mt-12 scroll-mt-28">
        <h2 className="font-display text-3xl text-cream">{guide.faqTitle}</h2>
        <p className="mt-3 text-sm leading-7 text-muted">{guide.faqLead}</p>
        <div className="mt-5">
          <FaqList items={guide.faqs} />
        </div>
      </section>

      <section id="contact" className="mt-12 scroll-mt-28 rounded-[1.4rem] border border-gold/30 px-5 py-6">
        <h2 className="font-display text-3xl text-cream">{guide.contactTitle}</h2>
        <p className="mt-3 text-sm leading-7 text-muted">{guide.contactLead}</p>
        <div className="mt-5 flex flex-wrap gap-3">
          <LocaleLink locale={locale} href="/contact-us" className="btn-primary rounded-full px-5 py-3 text-sm font-semibold">
            {guide.contactCta}
          </LocaleLink>
          {telegram ? (
            <a href={telegram.href} className="btn-ghost rounded-full px-5 py-3 text-sm font-semibold" rel="noopener noreferrer" target="_blank">
              {guide.telegramCta}
            </a>
          ) : null}
          <LocaleLink locale={locale} href="/faq" className="btn-ghost rounded-full px-5 py-3 text-sm font-semibold">
            {guide.faqCta}
          </LocaleLink>
        </div>
      </section>

      <section className="mt-12 border-t border-white/10 pt-6">
        <h2 className="text-lg font-semibold text-cream">{guide.relatedTitle}</h2>
        <ul className="mt-4 grid gap-4 sm:grid-cols-3">
          {guide.related.map((item, index) => (
            <li key={item.href}>
              <LocaleLink locale={locale} href={item.href} className="block h-full">
                <span className="font-display text-sm text-gold">{String(index + 1).padStart(2, "0")}</span>
                <span className="mt-1 block font-semibold text-cream">{item.title}</span>
                <span className="mt-1 block text-sm leading-6 text-muted">{item.text}</span>
              </LocaleLink>
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}

function Sub({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="mt-6">
      <h3 className="text-lg font-semibold text-cream">{title}</h3>
      {items.map((item) => (
        <p key={item.slice(0, 48)} className="mt-2 text-sm leading-7 text-muted">
          {item}
        </p>
      ))}
    </div>
  );
}
