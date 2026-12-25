import Image from "next/image";
import { JsonLd } from "@/components/JsonLd";
import { LocaleLink } from "@/components/LocaleLink";
import type { Dictionary } from "@/content/types";
import { ABOUT_IMAGES } from "@/lib/assets";
import { absoluteUrl, type Locale } from "@/lib/site";

const OFFER_KEYS = ["games", "live", "fishing", "promotions", "guides", "community"] as const;

export function AboutView({ locale, dict, path }: { locale: Locale; dict: Dictionary; path: string }) {
  const page = dict.pages.about;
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

      <section className="mt-5 grid items-stretch gap-4 lg:grid-cols-[1.02fr_0.98fr]">
        <div className="flex min-w-0 flex-col justify-center border-l-2 border-gold py-2 pl-5 sm:pl-7">
          <p className="text-xs font-semibold tracking-[0.28em] text-gold uppercase">{page.eyebrow}</p>
          <h1 className="font-display mt-3 text-4xl leading-[1.05] text-cream sm:text-5xl lg:text-6xl">{page.h1}</h1>
          <p className="mt-4 max-w-xl text-base leading-7 text-cream/90">{page.lead}</p>
          <p className="mt-3 max-w-xl text-base leading-7 text-muted">{guide.intro}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <LocaleLink locale={locale} href="/popular-games" className="btn-primary rounded-full px-5 py-3 text-sm font-semibold">
              {guide.gamesCta}
            </LocaleLink>
            <LocaleLink locale={locale} href="/contact-us" className="btn-ghost rounded-full px-5 py-3 text-sm font-semibold">
              {guide.contactCta}
            </LocaleLink>
          </div>
        </div>
        <div className="relative min-h-72 overflow-hidden rounded-[1.6rem] ring-1 ring-gold/30 sm:min-h-96 lg:min-h-[32rem]">
          <Image src={ABOUT_IMAGES.hero} alt={guide.alts.hero} fill priority sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
        </div>
      </section>

      <section className="mt-14">
        <h2 className="font-display text-3xl text-cream sm:text-4xl">{guide.exploreTitle}</h2>
        <p className="mt-3 max-w-3xl text-sm leading-7 text-muted">{guide.exploreLead}</p>
        <ul className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {guide.offers.map((offer, index) => {
            const key = OFFER_KEYS[index];
            const featured = index === 0;
            return (
              <li key={offer.href + offer.title} className={featured ? "md:col-span-2 xl:col-span-2" : ""}>
                <LocaleLink
                  locale={locale}
                  href={offer.href}
                  className="group flex h-full flex-col overflow-hidden rounded-[1.4rem] bg-[#100c09] ring-1 ring-white/10 transition hover:-translate-y-0.5 hover:ring-gold/50"
                >
                  <span className={`relative block overflow-hidden ${featured ? "aspect-[16/8]" : "aspect-[4/3]"}`}>
                    <Image src={ABOUT_IMAGES[key]} alt={guide.alts[key]} fill sizes={featured ? "(max-width: 768px) 100vw, 66vw" : "(max-width: 768px) 100vw, 33vw"} className="object-cover transition duration-300 group-hover:scale-105" />
                  </span>
                  <span className="flex flex-1 flex-col p-4 sm:p-5">
                    <span className="text-lg font-semibold text-cream">{offer.title}</span>
                    <span className="mt-2 text-sm leading-7 text-muted">{offer.text}</span>
                    <span className="mt-4 text-sm font-semibold text-orange">{guide.readMore}</span>
                  </span>
                </LocaleLink>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="mt-16 grid items-center gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="relative min-h-64 overflow-hidden rounded-[1.6rem] ring-1 ring-gold/25 sm:min-h-80">
          <Image src={ABOUT_IMAGES.technology} alt={guide.alts.technology} fill sizes="(max-width: 1024px) 100vw, 42vw" className="object-cover" />
        </div>
        <div className="min-w-0">
          <h2 className="font-display text-3xl text-cream sm:text-4xl">{guide.approachTitle}</h2>
          <p className="mt-3 text-sm leading-7 text-muted">{guide.approachLead}</p>
          <ol className="mt-6 grid gap-5 sm:grid-cols-2">
            {guide.pillars.map((pillar, index) => (
              <li key={pillar.title}>
                <p className="font-display text-sm text-orange">{String(index + 1).padStart(2, "0")}</p>
                <h3 className="mt-1 text-lg font-semibold text-cream">{pillar.title}</h3>
                <p className="mt-2 text-sm leading-7 text-muted">{pillar.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mt-16">
        <h2 className="font-display text-3xl text-cream sm:text-4xl">{guide.experienceTitle}</h2>
        <p className="mt-3 max-w-3xl text-sm leading-7 text-muted">{guide.experienceLead}</p>
        <div className="mt-6 grid items-start gap-5 lg:grid-cols-[0.86fr_1.14fr]">
          <div className="grid gap-4">
            <div className="relative aspect-[16/9] overflow-hidden rounded-[1.6rem] ring-1 ring-gold/25">
              <Image src={ABOUT_IMAGES.platform} alt={guide.alts.platform} fill sizes="(max-width: 1024px) 100vw, 40vw" className="object-cover" />
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-[1.6rem] ring-1 ring-white/10">
              <Image src={ABOUT_IMAGES.payments} alt={guide.alts.payments} fill sizes="(max-width: 1024px) 100vw, 40vw" className="object-cover" />
            </div>
          </div>
          <ol className="divide-y divide-white/10 border-y border-white/10">
            {guide.experience.map((item, index) => (
              <li key={item.href + item.title} className="py-4">
                <div className="flex items-baseline gap-3">
                  <span className="font-display text-xs text-gold">{String(index + 1).padStart(2, "0")}</span>
                  <h3 className="text-base font-semibold text-cream">
                    <LocaleLink locale={locale} href={item.href} className="hover:text-gold">
                      {item.title}
                    </LocaleLink>
                  </h3>
                </div>
                <p className="mt-2 pl-8 text-sm leading-7 text-muted">{item.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mt-16">
        <h2 className="font-display text-3xl text-cream sm:text-4xl">{guide.standardsTitle}</h2>
        <p className="mt-3 max-w-3xl text-sm leading-7 text-muted">{guide.standardsLead}</p>
        <ul className="mt-6 grid gap-4 md:grid-cols-2">
          {guide.standards.map((item, index) => (
            <li key={item.title} className={standardClass(index)}>
              <p className="font-display text-sm text-gold">{String(index + 1).padStart(2, "0")}</p>
              <h3 className="mt-2 text-lg font-semibold text-cream">{item.title}</h3>
              <p className="mt-2 text-sm leading-7 text-muted">{item.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-16">
        <h2 className="font-display text-3xl text-cream sm:text-4xl">{guide.languagesTitle}</h2>
        <p className="mt-3 max-w-3xl text-sm leading-7 text-muted">{guide.languagesLead}</p>
        <ul className="mt-6 grid gap-4 md:grid-cols-3">
          {guide.languages.map((language, index) => (
            <li key={language.name} className={`rounded-[1.4rem] p-5 ring-1 ring-gold/25 ${index === 1 ? "bg-[#1a120c]" : index === 2 ? "bg-[#120e0b]" : "bg-[#0c0a09]"}`}>
              <h3 className="font-display text-2xl text-cream">{language.name}</h3>
              <p className="mt-3 text-sm leading-7 text-muted">{language.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-16 grid items-start gap-5 lg:grid-cols-[0.82fr_1.18fr]">
        <div className="relative min-h-72 overflow-hidden rounded-[1.6rem] ring-1 ring-gold/30 sm:min-h-96">
          <Image src={ABOUT_IMAGES.support} alt={guide.alts.support} fill sizes="(max-width: 1024px) 100vw, 40vw" className="object-cover" />
        </div>
        <div className="min-w-0">
          <h2 className="font-display text-3xl text-cream sm:text-4xl">{guide.supportTitle}</h2>
          <p className="mt-3 text-sm leading-7 text-muted">{guide.supportLead}</p>
          <ul className="mt-5 divide-y divide-white/10 border-y border-white/10">
            {guide.destinations.map((item) => (
              <li key={item.href} className="py-4">
                <h3 className="text-base font-semibold text-cream">{item.title}</h3>
                <p className="mt-1 text-sm leading-7 text-muted">{item.text}</p>
                <LocaleLink locale={locale} href={item.href} className="mt-2 inline-flex text-sm font-semibold text-orange">
                  {item.link}
                </LocaleLink>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mt-16 grid items-center gap-6 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="min-w-0">
          <h2 className="font-display text-3xl text-cream sm:text-4xl">{guide.responsibleTitle}</h2>
          <p className="mt-3 text-sm leading-7 text-muted">{guide.responsibleLead}</p>
          <ul className="mt-5 grid gap-4 sm:grid-cols-2">
            {guide.responsiblePoints.map((point) => (
              <li key={point.title} className="border-t border-gold/30 pt-3">
                <h3 className="text-base font-semibold text-cream">{point.title}</h3>
                <p className="mt-1 text-sm leading-6 text-muted">{point.text}</p>
              </li>
            ))}
          </ul>
          <p className="mt-5 text-sm leading-7 text-muted">{guide.responsibleNote}</p>
          <div className="mt-4 flex flex-wrap gap-4">
            {guide.responsibleLinks.map((item) => (
              <LocaleLink key={item.href} locale={locale} href={item.href} className="text-sm font-semibold text-gold hover:text-orange">
                {item.label}
              </LocaleLink>
            ))}
          </div>
        </div>
        <div className="relative min-h-72 overflow-hidden rounded-[1.6rem] ring-1 ring-gold/25 sm:min-h-96">
          <Image src={ABOUT_IMAGES.responsible} alt={guide.alts.responsible} fill sizes="(max-width: 1024px) 100vw, 40vw" className="object-cover" />
        </div>
      </section>

      <section className="relative mt-16 min-h-80 overflow-hidden rounded-[1.8rem] sm:min-h-96">
        <Image src={ABOUT_IMAGES.cta} alt={guide.alts.cta} fill sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-black/68" />
        <div className="relative flex min-h-80 flex-col justify-end px-5 py-8 sm:min-h-96 sm:px-10 sm:py-12">
          <h2 className="font-display max-w-xl text-3xl text-cream sm:text-5xl">{guide.ctaTitle}</h2>
          <p className="mt-3 max-w-xl text-sm leading-7 text-cream/85">{guide.ctaLead}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <LocaleLink locale={locale} href="/popular-games" className="btn-primary rounded-full px-5 py-3 text-sm font-semibold">
              {guide.ctaGames}
            </LocaleLink>
            <LocaleLink locale={locale} href="/faq" className="btn-ghost rounded-full px-5 py-3 text-sm font-semibold">
              {guide.ctaGuides}
            </LocaleLink>
            <LocaleLink locale={locale} href="/contact-us" className="btn-ghost rounded-full px-5 py-3 text-sm font-semibold">
              {guide.ctaContact}
            </LocaleLink>
          </div>
        </div>
      </section>
    </article>
  );
}

function standardClass(index: number) {
  if (index === 0) return "rounded-[1.4rem] border-l-4 border-orange bg-[#1a100c] p-5 md:col-span-2";
  if (index === 1) return "rounded-[1.4rem] border border-gold/40 bg-transparent p-5";
  if (index === 2) return "rounded-[1.4rem] bg-[#24180f] p-5 ring-1 ring-orange/30";
  if (index === 3) return "rounded-[1.4rem] p-5 ring-1 ring-cream/25";
  return "rounded-[1.4rem] border-t-4 border-gold bg-[#100c09] p-5";
}
