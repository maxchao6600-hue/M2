import Image from "next/image";
import { FaqList } from "@/components/FaqList";
import { JsonLd } from "@/components/JsonLd";
import { LocaleLink } from "@/components/LocaleLink";
import { ReflectionList } from "@/components/ReflectionList";
import type { Dictionary } from "@/content/types";
import { RESPONSIBLE_IMAGES } from "@/lib/assets";
import { absoluteUrl, type Locale } from "@/lib/site";

const RELATED = ["relateFaq", "relateContact", "relateAbout", "relatePay"] as const;

export function ResponsibleView({ locale, dict, path }: { locale: Locale; dict: Dictionary; path: string }) {
  const page = dict.pages.responsible;
  const guide = page.guide;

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

      <section className="mt-5">
        <div className="relative aspect-[16/9] max-h-[28rem] overflow-hidden rounded-[2rem] ring-1 ring-gold/20">
          <Image src={RESPONSIBLE_IMAGES.hero} alt="" fill priority sizes="100vw" className="object-cover" />
        </div>
        <div className="mt-6 grid gap-6 border-t border-gold/30 pt-6 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="min-w-0">
            <p className="text-xs font-semibold tracking-[0.28em] text-gold uppercase">{page.eyebrow}</p>
            <h1 className="font-display mt-3 text-4xl leading-[1.05] text-cream sm:text-6xl">{page.h1}</h1>
            <p className="font-display mt-4 max-w-2xl text-2xl leading-snug text-gold-soft sm:text-3xl">{guide.headline}</p>
          </div>
          <div className="min-w-0">
            <p className="text-base leading-7 text-cream/90">{page.lead}</p>
            <p className="mt-3 text-sm leading-6 text-orange">{guide.ageNote}</p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a href="#limits" className="btn-primary rounded-full px-5 py-3 text-sm font-semibold">
                {guide.limitsCta}
              </a>
              <a href="#help" className="btn-ghost rounded-full px-5 py-3 text-sm font-semibold">
                {guide.helpCta}
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="mt-16 grid items-center gap-8 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="min-w-0">
          <h2 className="font-display text-3xl text-cream sm:text-4xl">{guide.meaningTitle}</h2>
          <div className="mt-4 grid gap-3">
            {guide.meaning.map((paragraph) => (
              <p key={paragraph.slice(0, 32)} className="text-sm leading-7 text-muted">
                {paragraph}
              </p>
            ))}
          </div>
        </div>
        <div className="relative aspect-[4/3] overflow-hidden rounded-[1.6rem] ring-1 ring-white/10">
          <Image src={RESPONSIBLE_IMAGES.balance} alt="" fill sizes="(max-width: 1024px) 100vw, 46vw" className="object-cover" />
        </div>
        <blockquote className="border-y border-gold/30 py-6 font-display text-2xl leading-snug text-cream sm:text-3xl lg:col-span-2">
          {guide.statement}
        </blockquote>
      </section>

      <section id="limits" className="mt-16 scroll-mt-28">
        <h2 className="font-display text-3xl text-cream sm:text-4xl">{guide.limitsTitle}</h2>
        <p className="mt-3 max-w-3xl text-sm leading-7 text-muted">{guide.limitsLead}</p>
        <div className="mt-8 grid items-center gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[1.5rem] ring-1 ring-gold/25">
            <Image src={RESPONSIBLE_IMAGES.budget} alt="" fill sizes="(max-width: 1024px) 100vw, 42vw" className="object-cover" />
          </div>
          <div className="min-w-0">
            <h3 className="font-display text-2xl text-cream">{guide.financialTitle}</h3>
            <p className="mt-2 text-sm leading-7 text-muted">{guide.financialLead}</p>
            <ul className="mt-4 grid gap-2">
              {guide.financial.map((item) => (
                <li key={item} className="border-l border-orange/70 pl-3 text-sm leading-6 text-cream/90">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-8 grid gap-6 rounded-[1.6rem] bg-[#140e0b] p-5 ring-1 ring-white/10 sm:p-6 lg:grid-cols-[7rem_1fr]">
          <div className="relative aspect-square overflow-hidden rounded-2xl ring-1 ring-gold/20">
            <Image src={RESPONSIBLE_IMAGES.time} alt="" fill sizes="160px" className="object-cover" />
          </div>
          <div className="min-w-0">
            <h3 className="font-display text-2xl text-cream">{guide.timeTitle}</h3>
            <p className="mt-2 text-sm leading-7 text-muted">{guide.timeLead}</p>
            <ol className="mt-3 grid gap-2 sm:grid-cols-2">
              {guide.time.map((item, index) => (
                <li key={item} className="text-sm leading-6 text-cream/90">
                  <span className="mr-2 font-display text-gold">{String(index + 1).padStart(2, "0")}</span>
                  {item}
                </li>
              ))}
            </ol>
          </div>
        </div>
        <div className="mt-8 max-w-3xl border-l-2 border-gold pl-5">
          <h3 className="font-display text-2xl text-cream">{guide.emotionTitle}</h3>
          <p className="mt-2 text-sm leading-7 text-muted">{guide.emotionLead}</p>
          <ul className="mt-3 grid gap-2">
            {guide.emotion.map((item) => (
              <li key={item} className="text-sm leading-6 text-cream/90">
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-8">
          <h3 className="font-display text-2xl text-cream">{guide.priorityTitle}</h3>
          <p className="mt-2 max-w-3xl text-sm leading-7 text-muted">{guide.priorityLead}</p>
          <ol className="mt-4 grid gap-4 sm:grid-cols-2">
            {guide.priority.map((item, index) => (
              <li key={item} className="border-t border-white/10 pt-3 text-sm leading-6 text-cream/90">
                <span className="mr-2 font-display text-orange">{String(index + 1).padStart(2, "0")}</span>
                {item}
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mt-16 grid items-start gap-8 lg:grid-cols-[0.78fr_1.22fr]">
        <div className="relative aspect-[4/3] overflow-hidden rounded-[1.6rem] ring-1 ring-white/10 lg:aspect-[3/4] lg:max-h-[36rem]">
          <Image src={RESPONSIBLE_IMAGES.warning} alt="" fill sizes="(max-width: 1024px) 100vw, 36vw" className="object-cover" />
        </div>
        <div className="min-w-0">
          <h2 className="font-display text-3xl text-cream sm:text-4xl">{guide.signsTitle}</h2>
          <p className="mt-3 text-sm leading-7 text-muted">{guide.signsLead}</p>
          <ol className="mt-6 grid gap-4">
            {guide.signs.map((sign, index) => {
              const marked = index === 0 || index === 2 || index === 7;
              return (
                <li key={sign.title} className={marked ? "rounded-2xl bg-[#1a100c] p-4 ring-1 ring-orange/40" : "border-b border-white/10 pb-4"}>
                  <p className="font-display text-sm text-gold">{String(index + 1).padStart(2, "0")}</p>
                  <h3 className="mt-1 text-lg font-semibold text-cream">{sign.title}</h3>
                  <p className="mt-1 text-sm leading-6 text-muted">{sign.text}</p>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      <section className="mt-16">
        <div className="grid items-start gap-8 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="min-w-0">
            <h2 className="font-display text-3xl text-cream sm:text-4xl">{guide.breakTitle}</h2>
            <p className="mt-3 text-sm leading-7 text-muted">{guide.breakLead}</p>
            <ol className="mt-6 border-l border-gold/40">
              {guide.steps.map((step, index) => (
                <li key={step.title} className="relative py-3 pl-6">
                  <span className="absolute top-5 -left-[0.35rem] h-3 w-3 rounded-full bg-gold" aria-hidden />
                  <p className="text-xs font-semibold tracking-[0.16em] text-orange uppercase">{String(index + 1).padStart(2, "0")}</p>
                  <h3 className="mt-1 text-lg font-semibold text-cream">{step.title}</h3>
                  <p className="mt-1 text-sm leading-6 text-muted">{step.text}</p>
                </li>
              ))}
            </ol>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-[1.6rem] ring-1 ring-gold/25 lg:sticky lg:top-24">
            <Image src={RESPONSIBLE_IMAGES.break} alt="" fill sizes="(max-width: 1024px) 100vw, 40vw" className="object-cover" />
          </div>
        </div>
      </section>

      <section className="mt-16 grid items-start gap-8 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="relative aspect-[4/3] overflow-hidden rounded-[1.5rem] ring-1 ring-white/10">
          <Image src={RESPONSIBLE_IMAGES.selfcheck} alt="" fill sizes="(max-width: 1024px) 100vw, 36vw" className="object-cover" />
        </div>
        <div className="min-w-0">
          <h2 className="font-display text-3xl text-cream sm:text-4xl">{guide.checkTitle}</h2>
          <p className="mt-3 text-sm leading-7 text-muted">{guide.checkLead}</p>
          <div className="mt-5">
            <ReflectionList questions={guide.questions} notice={guide.checkNotice} />
          </div>
        </div>
      </section>

      <section className="mt-16">
        <div className="relative mb-6 aspect-[21/9] max-h-72 overflow-hidden rounded-[1.6rem] ring-1 ring-white/10">
          <Image src={RESPONSIBLE_IMAGES.family} alt="" fill sizes="100vw" className="object-cover" />
        </div>
        <h2 className="font-display text-3xl text-cream sm:text-4xl">{guide.lifeTitle}</h2>
        <p className="mt-3 max-w-3xl text-sm leading-7 text-muted">{guide.lifeLead}</p>
        <ul className="mt-6 grid gap-x-10 gap-y-5 md:grid-cols-2">
          {guide.life.map((item, index) => (
            <li key={item.title} className={index % 2 === 1 ? "md:mt-8" : ""}>
              <h3 className="text-lg font-semibold text-gold-soft">{item.title}</h3>
              <p className="mt-1 text-sm leading-6 text-muted">{item.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section id="help" className="mt-16 scroll-mt-28">
        <div className="grid items-start gap-8 lg:grid-cols-2">
          <div className="min-w-0">
            <h2 className="font-display text-3xl text-cream sm:text-4xl">{guide.helpTitle}</h2>
            <ul className="mt-4 grid gap-3">
              {guide.help.map((item) => (
                <li key={item.slice(0, 24)} className="text-sm leading-7 text-muted">
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-[1.6rem] ring-1 ring-gold/25">
            <Image src={RESPONSIBLE_IMAGES.support} alt="" fill sizes="(max-width: 1024px) 100vw, 48vw" className="object-cover" />
          </div>
        </div>
        <div className="mt-8 rounded-[1.6rem] bg-[#100c09] p-5 ring-1 ring-white/10 sm:p-6">
          <h3 className="font-display text-2xl text-cream">{guide.resourcesTitle}</h3>
          <p className="mt-2 text-sm leading-7 text-muted">{guide.resourcesNote}</p>
          <ul className="mt-5 grid gap-4">
            {guide.resources.map((resource) => (
              <li key={resource.name} className="border-t border-white/10 pt-4">
                <p className="text-lg font-semibold text-cream">{resource.name}</p>
                {resource.meta ? <p className="mt-1 font-display text-gold">{resource.meta}</p> : null}
                <p className="mt-2 text-sm leading-6 text-muted">{resource.text}</p>
                {resource.href ? (
                  <a href={resource.href} className="mt-2 inline-flex text-sm font-semibold text-orange" rel="noopener noreferrer" target="_blank">
                    {resource.href.replace(/^https?:\/\//, "")}
                  </a>
                ) : null}
              </li>
            ))}
          </ul>
          <p className="mt-5 text-sm leading-7 text-cream/90">{guide.accountNote}</p>
        </div>
        <div className="relative mt-6 aspect-[16/9] max-h-64 overflow-hidden rounded-[1.4rem] ring-1 ring-white/10">
          <Image src={RESPONSIBLE_IMAGES.help} alt="" fill sizes="100vw" className="object-cover" />
        </div>
      </section>

      <section className="mt-16 rounded-[1.8rem] bg-[#1a120c] px-5 py-8 ring-1 ring-gold/20 sm:px-8">
        <h2 className="font-display text-3xl text-cream sm:text-4xl">{guide.principlesTitle}</h2>
        <p className="mt-3 max-w-2xl text-sm leading-7 text-muted">{guide.principlesLead}</p>
        <ol className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {guide.principles.map((item, index) => (
            <li key={item.title}>
              <p className="font-display text-4xl text-orange/80">{String(index + 1).padStart(2, "0")}</p>
              <h3 className="mt-2 text-lg font-semibold text-cream">{item.title}</h3>
              <p className="mt-1 text-sm leading-6 text-muted">{item.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-16">
        <h2 className="font-display text-3xl text-cream sm:text-4xl">{guide.faqTitle}</h2>
        <p className="mt-3 max-w-3xl text-sm leading-7 text-muted">{guide.faqLead}</p>
        <div className="mt-5">
          <FaqList items={guide.faqs} />
        </div>
      </section>

      <section className="mt-16">
        <h2 className="font-display text-3xl text-cream sm:text-4xl">{guide.relatedTitle}</h2>
        <p className="mt-3 max-w-3xl text-sm leading-7 text-muted">{guide.relatedLead}</p>
        <ul className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {guide.related.map((item, index) => {
            const key = RELATED[index];
            return (
              <li key={item.href}>
                <LocaleLink locale={locale} href={item.href} className="group flex h-full flex-col overflow-hidden rounded-[1.4rem] bg-[#100c09] ring-1 ring-white/10 transition hover:-translate-y-0.5 hover:ring-gold/40">
                  <span className="relative block aspect-[4/3] overflow-hidden">
                    <Image src={RESPONSIBLE_IMAGES[key]} alt="" fill sizes="(max-width: 768px) 100vw, 25vw" className="object-cover transition duration-300 group-hover:scale-105" />
                  </span>
                  <span className="flex flex-1 flex-col p-4">
                    <span className="text-lg font-semibold text-cream">{item.title}</span>
                    <span className="mt-2 text-sm leading-6 text-muted">{item.text}</span>
                    <span className="mt-4 text-sm font-semibold text-orange">{item.link}</span>
                  </span>
                </LocaleLink>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="mt-16 grid items-center gap-6 overflow-hidden rounded-[1.8rem] bg-[#120c09] ring-1 ring-orange/25 lg:grid-cols-2">
        <div className="min-w-0 px-5 py-8 sm:px-8">
          <h2 className="font-display text-3xl text-cream sm:text-4xl">{guide.ctaTitle}</h2>
          <p className="mt-3 max-w-xl text-sm leading-7 text-muted">{guide.ctaLead}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <LocaleLink locale={locale} href="/contact-us" className="btn-primary rounded-full px-5 py-3 text-sm font-semibold">
              {guide.ctaContact}
            </LocaleLink>
            <LocaleLink locale={locale} href="/faq" className="btn-ghost rounded-full px-5 py-3 text-sm font-semibold">
              {guide.ctaFaq}
            </LocaleLink>
          </div>
        </div>
        <div className="relative aspect-[16/9] lg:aspect-auto lg:min-h-72">
          <Image src={RESPONSIBLE_IMAGES.cta} alt="" fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
        </div>
      </section>
    </article>
  );
}
