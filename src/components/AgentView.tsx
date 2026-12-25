import Image from "next/image";
import { FaqList } from "@/components/FaqList";
import { JsonLd } from "@/components/JsonLd";
import { LocaleLink } from "@/components/LocaleLink";
import type { Dictionary } from "@/content/types";
import { AGENT_IMAGES } from "@/lib/assets";
import { absoluteUrl, type Locale } from "@/lib/site";

const OVERVIEW_IMAGES = [AGENT_IMAGES.introduction, AGENT_IMAGES.assistance, AGENT_IMAGES.communication] as const;
const STAGE_IMAGES = [AGENT_IMAGES.enquiry, AGENT_IMAGES.review, AGENT_IMAGES.agreement, AGENT_IMAGES.ongoing] as const;
const DUTY_IMAGES = [AGENT_IMAGES.registration, AGENT_IMAGES.cashier, AGENT_IMAGES.promotion, AGENT_IMAGES.security, AGENT_IMAGES.support] as const;

export function AgentView({ locale, dict, path }: { locale: Locale; dict: Dictionary; path: string }) {
  const page = dict.pages.agent;
  const guide = page.guide;
  const overviewAlts = [guide.alts.introduction, guide.alts.assistance, guide.alts.partnership] as const;
  const stageAlts = [guide.alts.enquiry, guide.alts.review, guide.alts.agreement, guide.alts.ongoing] as const;
  const dutyAlts = [guide.alts.registration, guide.alts.cashier, guide.alts.promotion, guide.alts.security, guide.alts.communication] as const;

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

      <section className="mt-5 grid items-stretch gap-4 lg:grid-cols-[0.82fr_1.18fr]">
        <div className="flex min-w-0 flex-col justify-center rounded-[2rem] bg-[#120c09] px-5 py-7 ring-1 ring-gold/25 sm:px-8 sm:py-10">
          <p className="text-xs font-semibold tracking-[0.22em] text-gold uppercase">{page.eyebrow}</p>
          <h1 className="font-display mt-2 break-words text-4xl leading-tight text-cream sm:text-5xl">{page.h1}</h1>
          <p className="mt-3 max-w-xl text-base leading-7 text-muted">{page.lead}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <LocaleLink locale={locale} href="/contact-us" className="btn-primary rounded-full px-5 py-3 text-sm font-semibold">
              {guide.contactCta}
            </LocaleLink>
            <LocaleLink locale={locale} href="/shareholder" className="btn-ghost rounded-full px-5 py-3 text-sm font-semibold">
              {guide.shareholderCta}
            </LocaleLink>
          </div>
        </div>
        <div className="relative min-h-64 overflow-hidden rounded-[2rem] ring-1 ring-gold/30 sm:min-h-80 lg:min-h-[30rem]">
          <Image src={AGENT_IMAGES.hero} alt={guide.alts.hero} fill priority sizes="(max-width: 1024px) 100vw, 58vw" className="object-cover" />
        </div>
      </section>

      <section className="mt-12">
        <h2 className="font-display text-3xl text-cream">{guide.overviewTitle}</h2>
        <p className="mt-2 max-w-3xl text-sm leading-7 text-muted">{guide.overviewLead}</p>
        <ul className="mt-5 grid gap-4 lg:grid-cols-3">
          {guide.overview.map((item, index) => (
            <li key={item.title} className="surface overflow-hidden rounded-[1.5rem]">
              <div className="relative aspect-[16/9]">
                <Image src={OVERVIEW_IMAGES[index]} alt={overviewAlts[index]} fill sizes="(max-width: 1024px) 100vw, 30vw" className="object-cover" />
              </div>
              <div className="p-5">
                <h3 className="text-lg font-semibold text-cream">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{item.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section id="process" className="mt-12 scroll-mt-28">
        <h2 className="font-display text-3xl text-cream">{guide.processTitle}</h2>
        <p className="mt-2 max-w-3xl text-sm leading-7 text-muted">{guide.processLead}</p>
        <ol className="relative mt-5 flex flex-col gap-6 xl:grid xl:grid-cols-4 xl:gap-5">
          {guide.stages.map((stage, index) => (
            <li key={stage.title} className="relative border-l border-gold/40 pl-5 xl:border-l-0 xl:pl-0">
              <span className="absolute top-4 -left-[0.45rem] h-3.5 w-3.5 rounded-full bg-orange ring-4 ring-[#090807] xl:hidden" aria-hidden />
              <div className="relative aspect-[16/9] overflow-hidden rounded-[1.4rem] ring-1 ring-gold/25 xl:aspect-[4/3]">
                <Image src={STAGE_IMAGES[index]} alt={stageAlts[index]} fill sizes="(max-width: 1280px) 100vw, 22vw" className="object-cover" />
              </div>
              <div className="mt-3 flex items-center gap-3">
                <span className="font-display text-2xl leading-none text-orange">{String(index + 1).padStart(2, "0")}</span>
                <span className="hidden h-px flex-1 bg-gold/40 xl:block" aria-hidden />
              </div>
              <h3 className="mt-2 text-lg font-semibold text-cream">{stage.title}</h3>
              <p className="mt-2 text-sm leading-6 text-muted">{stage.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-12">
        <h2 className="font-display text-3xl text-cream">{guide.dutiesTitle}</h2>
        <p className="mt-2 max-w-3xl text-sm leading-7 text-muted">{guide.dutiesLead}</p>
        <ul className="mt-5 grid gap-4">
          {guide.duties.map((item, index) => (
            <li key={item.title} className="surface grid overflow-hidden rounded-[1.5rem] lg:grid-cols-2 lg:items-stretch">
              <div className={`relative aspect-[16/9] lg:aspect-auto lg:min-h-64 ${index % 2 === 1 ? "lg:order-2" : ""}`}>
                <Image src={DUTY_IMAGES[index]} alt={dutyAlts[index]} fill sizes="(max-width: 1024px) 100vw, 46vw" className="object-cover" />
              </div>
              <div className="flex min-w-0 flex-col justify-center p-5 sm:p-7">
                <p className="font-display text-3xl leading-none text-orange">{String(index + 1).padStart(2, "0")}</p>
                <h3 className="mt-3 text-xl font-semibold text-cream">{item.title}</h3>
                <p className="mt-2 text-sm leading-7 text-muted">{item.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-12">
        <h2 className="font-display text-3xl text-cream">{guide.standardsTitle}</h2>
        <p className="mt-2 max-w-3xl text-sm leading-7 text-muted">{guide.standardsLead}</p>
        <div className="mt-5 grid items-center gap-5 lg:grid-cols-2">
          <div className="relative aspect-[16/9] overflow-hidden rounded-[1.6rem] ring-1 ring-gold/30">
            <Image src={AGENT_IMAGES.standards} alt={guide.alts.standards} fill sizes="(max-width: 1024px) 100vw, 48vw" className="object-cover" />
          </div>
          <div className="min-w-0 rounded-[1.5rem] border border-gold/30 bg-[#0c0a09] p-5 sm:p-6">
            <h3 className="text-xl font-semibold text-gold-soft">{guide.standards[0]?.title}</h3>
            <p className="mt-3 text-sm leading-7 text-muted">{guide.standards[0]?.text}</p>
          </div>
        </div>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2">
          {guide.standards.slice(1).map((item) => (
            <li key={item.title} className="rounded-2xl border border-gold/25 bg-black/30 p-4">
              <h3 className="text-base font-semibold text-gold-soft">{item.title}</h3>
              <p className="mt-2 text-sm leading-6 text-muted">{item.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-12 rounded-[2rem] border border-gold/35 bg-[#0c0a09] px-4 py-7 sm:px-7">
        <div className="border-l-2 border-orange pl-4">
          <h2 className="font-display text-3xl text-cream">{guide.faqTitle}</h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">{guide.faqLead}</p>
        </div>
        <div className="mt-5 rounded-[1.4rem] bg-black/40 p-3 ring-1 ring-gold/20 sm:p-5">
          <FaqList items={guide.faqs} />
        </div>
      </section>

      <section className="relative mt-12 overflow-hidden rounded-[2rem] ring-1 ring-orange/40">
        <div className="absolute inset-0">
          <Image src={AGENT_IMAGES.cta} alt={guide.alts.cta} fill sizes="100vw" className="object-cover" />
        </div>
        <div className="absolute inset-0 bg-black/72" />
        <div className="relative max-w-2xl px-5 py-14 sm:px-10 sm:py-16">
          <h2 className="font-display text-3xl text-cream sm:text-4xl">{guide.ctaTitle}</h2>
          <p className="mt-3 text-sm leading-7 text-cream/85">{guide.ctaLead}</p>
          <LocaleLink locale={locale} href="/contact-us" className="btn-primary mt-6 inline-flex rounded-full px-5 py-3 text-sm font-semibold">
            {guide.ctaButton}
          </LocaleLink>
        </div>
      </section>
    </article>
  );
}
