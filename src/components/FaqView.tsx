import Image from "next/image";
import { FaqBoard } from "@/components/FaqBoard";
import { JsonLd } from "@/components/JsonLd";
import { LocaleLink } from "@/components/LocaleLink";
import type { Dictionary } from "@/content/types";
import { FAQ_IMAGES } from "@/lib/assets";
import { absoluteUrl, type Locale } from "@/lib/site";

export function FaqView({ locale, dict, path }: { locale: Locale; dict: Dictionary; path: string }) {
  const page = dict.pages.faq;
  const guide = page.guide;
  const visible = guide.groups.flatMap((group) => group.items);
  const nextGuides = page.related.filter((item) => item.href !== "/contact-us");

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
          mainEntity: visible.map((faq) => ({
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

      <FaqBoard locale={locale} guide={guide} page={{ eyebrow: page.eyebrow, h1: page.h1, lead: page.lead }} />

      <section className="mt-16 grid overflow-hidden rounded-[1.75rem] bg-[#0e0c0a] ring-1 ring-gold/30 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="relative min-h-64 sm:min-h-80">
          <Image src={FAQ_IMAGES.help} alt={guide.alts.help} fill sizes="(max-width: 1024px) 100vw, 55vw" className="object-cover" />
        </div>
        <div className="flex min-w-0 flex-col justify-center px-5 py-7 sm:px-8">
          <h2 className="font-display text-3xl text-cream sm:text-4xl">{guide.helpTitle}</h2>
          <p className="mt-3 text-sm leading-7 text-muted">{guide.helpLead}</p>
          <LocaleLink locale={locale} href="/contact-us" className="btn-primary mt-6 inline-flex w-fit rounded-full px-5 py-3 text-sm font-semibold">
            {guide.helpCta}
          </LocaleLink>
          <ul className="mt-5 space-y-2 border-t border-gold/25 pt-4 text-sm">
            {nextGuides.map((item) => (
              <li key={item.href}>
                <LocaleLink locale={locale} href={item.href} className="font-semibold text-gold hover:text-orange">
                  {item.label}
                </LocaleLink>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </article>
  );
}
