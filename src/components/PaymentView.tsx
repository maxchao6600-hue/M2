import Image from "next/image";
import { FaqList } from "@/components/FaqList";
import { JsonLd } from "@/components/JsonLd";
import { LocaleLink } from "@/components/LocaleLink";
import { PartnershipChecklist } from "@/components/PartnershipChecklist";
import { PaymentIssues } from "@/components/PaymentIssues";
import type { Dictionary } from "@/content/types";
import { PAYMENT_LOGOS, PAYMENT_IMAGES } from "@/lib/assets";
import { absoluteUrl, type Locale } from "@/lib/site";

const METHOD_KEYS = ["tng", "fpx", "grabpay", "duitnow"] as const;
const RELATED_KEYS = ["guide", "answers", "desk", "pause"] as const;

export function PaymentView({ locale, dict, path }: { locale: Locale; dict: Dictionary; path: string }) {
  const page = dict.pages.payments;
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

      <section className="mt-5 overflow-hidden rounded-[2rem] bg-[#140e0b] ring-1 ring-gold/25">
        <div className="grid items-stretch lg:grid-cols-[1.05fr_0.95fr]">
          <div className="flex min-w-0 flex-col justify-center px-5 py-8 sm:px-8 sm:py-10">
            <p className="text-xs font-semibold tracking-[0.28em] text-gold uppercase">{page.eyebrow}</p>
            <h1 className="font-display mt-3 text-4xl leading-[1.05] text-cream sm:text-5xl lg:text-6xl">{page.h1}</h1>
            <p className="mt-4 max-w-xl text-base leading-7 text-cream/90">{page.lead}</p>
            <p className="mt-3 max-w-xl text-base leading-7 text-muted">{guide.intro}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="#methods" className="btn-primary rounded-full px-5 py-3 text-sm font-semibold">
                {guide.methodsCta}
              </a>
              <LocaleLink locale={locale} href="/topup-withdrawal-guide" className="btn-ghost rounded-full px-5 py-3 text-sm font-semibold">
                {guide.guideCta}
              </LocaleLink>
            </div>
          </div>
          <div className="relative min-h-72 sm:min-h-96 lg:min-h-[34rem]">
            <Image src={PAYMENT_IMAGES.hero} alt="" fill priority sizes="(max-width: 1024px) 100vw, 48vw" className="object-cover" />
          </div>
        </div>
      </section>

      <section id="methods" className="mt-16 scroll-mt-28">
        <h2 className="font-display text-3xl text-cream sm:text-4xl">{guide.exploreTitle}</h2>
        <p className="mt-3 max-w-3xl text-sm leading-7 text-muted">{guide.exploreLead}</p>
        <div className="mt-8 grid gap-8">
          {guide.methods.map((method, index) => {
            const key = METHOD_KEYS[index];
            const logo = PAYMENT_LOGOS[index];
            const image = (
              <div className={`relative overflow-hidden rounded-[1.4rem] ring-1 ring-white/10 ${index === 2 ? "aspect-[16/9]" : "aspect-[4/3] lg:aspect-auto lg:min-h-80"}`}>
                <Image src={PAYMENT_IMAGES[key]} alt="" fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
              </div>
            );
            const copy = (
              <div className="min-w-0">
                <div className="flex items-center gap-4">
                  <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-white p-2">
                    <Image src={logo.src} alt={logo.name} width={logo.width} height={logo.height} className="max-h-10 w-auto object-contain" />
                  </span>
                  <h3 className="font-display text-2xl text-cream sm:text-3xl">{method.name}</h3>
                </div>
                <p className="mt-3 text-xs leading-5 text-gold/80">{guide.logoNote}</p>
                <p className="mt-4 text-sm leading-7 text-cream/90">{method.summary}</p>
                <p className="mt-3 text-sm leading-7 text-muted">{method.experience}</p>
                <p className="mt-4 text-xs font-semibold tracking-[0.16em] text-gold uppercase">{guide.checksLabel}</p>
                <ul className="mt-2 grid gap-2">
                  {method.checks.map((check) => (
                    <li key={check} className="border-l border-orange/70 pl-3 text-sm leading-6 text-muted">
                      {check}
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-xs font-semibold tracking-[0.16em] text-orange uppercase">{guide.cautionLabel}</p>
                <p className="mt-2 text-sm leading-7 text-cream/90">{method.caution}</p>
              </div>
            );
            if (index === 2) {
              return (
                <article key={method.name} className="rounded-[1.6rem] bg-[#100c09] p-4 ring-1 ring-gold/20 sm:p-6">
                  {image}
                  <div className="mt-5">{copy}</div>
                </article>
              );
            }
            const reversed = index === 1 || index === 3;
            return (
              <article key={method.name} className="grid items-center gap-6 lg:grid-cols-2">
                <div className={reversed ? "lg:order-2" : ""}>{image}</div>
                <div className={reversed ? "lg:order-1" : ""}>{copy}</div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="mt-16">
        <div className="grid items-start gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[1.4rem] ring-1 ring-white/10">
              <Image src={PAYMENT_IMAGES.ewallet} alt="" fill sizes="(max-width: 1024px) 100vw, 34vw" className="object-cover" />
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-[1.4rem] ring-1 ring-white/10">
              <Image src={PAYMENT_IMAGES.banking} alt="" fill sizes="(max-width: 1024px) 100vw, 34vw" className="object-cover" />
            </div>
          </div>
          <div className="min-w-0">
            <h2 className="font-display text-3xl text-cream sm:text-4xl">{guide.chooseTitle}</h2>
            <p className="mt-3 text-sm leading-7 text-muted">{guide.chooseLead}</p>
            <ol className="mt-6 grid gap-4">
              {guide.choose.map((item, index) => (
                <li key={item.title} className="grid grid-cols-[auto_1fr] gap-3">
                  <span className="font-display text-lg text-gold">{String(index + 1).padStart(2, "0")}</span>
                  <span>
                    <span className="block font-semibold text-cream">{item.title}</span>
                    <span className="mt-1 block text-sm leading-6 text-muted">{item.text}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </div>
        <h3 className="mt-10 font-display text-2xl text-cream">{guide.tableTitle}</h3>
        <p className="mt-2 max-w-3xl text-sm leading-6 text-muted">{guide.tableNote}</p>
        <div className="mt-4 overflow-hidden rounded-[1.4rem] ring-1 ring-gold/25">
          <table className="w-full table-fixed text-left text-sm">
            <thead className="bg-[#1a120c] text-gold">
              <tr>
                {guide.tableHeaders.map((header) => (
                  <th key={header} className="px-3 py-3 font-semibold break-words sm:px-4">
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {guide.rows.map((row) => (
                <tr key={row.method} className="border-t border-white/10">
                  <th scope="row" className="px-3 py-3 font-semibold break-words text-cream sm:px-4">
                    {row.method}
                  </th>
                  <td className="px-3 py-3 break-words text-muted sm:px-4">{row.type}</td>
                  <td className="px-3 py-3 break-words text-muted sm:px-4">{row.verify}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mt-16">
        <div className="grid items-start gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="relative aspect-[16/9] overflow-hidden rounded-[1.6rem] ring-1 ring-gold/30 lg:aspect-auto lg:min-h-[28rem]">
            <Image src={PAYMENT_IMAGES.deposit} alt="" fill sizes="(max-width: 1024px) 100vw, 42vw" className="object-cover" />
          </div>
          <div className="min-w-0">
            <h2 className="font-display text-3xl text-cream sm:text-4xl">{guide.depositTitle}</h2>
            <p className="mt-3 text-sm leading-7 text-muted">{guide.depositLead}</p>
            <ol className="mt-6 border-l border-gold/40">
              {guide.depositSteps.map((step, index) => (
                <li key={step.title} className="relative py-3 pl-6">
                  <span className="absolute top-4 -left-[0.4rem] h-3 w-3 rounded-full bg-orange" aria-hidden />
                  <p className="text-xs font-semibold tracking-[0.16em] text-gold uppercase">{String(index + 1).padStart(2, "0")}</p>
                  <h3 className="mt-1 text-lg font-semibold text-cream">{step.title}</h3>
                  <p className="mt-1 text-sm leading-6 text-muted">{step.text}</p>
                </li>
              ))}
            </ol>
            <LocaleLink locale={locale} href="/topup-withdrawal-guide" className="mt-4 inline-flex text-sm font-semibold text-orange">
              {guide.depositLink}
            </LocaleLink>
          </div>
        </div>
      </section>

      <section className="mt-16 rounded-[1.8rem] bg-[#1a120c] p-5 ring-1 ring-white/10 sm:p-8">
        <div className="grid items-start gap-8 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="min-w-0">
            <h2 className="font-display text-3xl text-cream sm:text-4xl">{guide.withdrawTitle}</h2>
            <p className="mt-3 text-sm leading-7 text-muted">{guide.withdrawLead}</p>
            <ol className="mt-6 grid gap-4 sm:grid-cols-2">
              {guide.withdraw.map((item, index) => (
                <li key={item.title} className={index === 4 ? "sm:col-span-2" : ""}>
                  <p className="font-display text-sm text-orange">{String(index + 1).padStart(2, "0")}</p>
                  <h3 className="mt-1 font-semibold text-cream">{item.title}</h3>
                  <p className="mt-1 text-sm leading-6 text-muted">{item.text}</p>
                </li>
              ))}
            </ol>
            <p className="mt-5 border-t border-gold/30 pt-4 text-sm leading-7 text-cream/90">{guide.withdrawName}</p>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-[1.4rem] ring-1 ring-gold/25">
            <Image src={PAYMENT_IMAGES.withdrawal} alt="" fill sizes="(max-width: 1024px) 100vw, 40vw" className="object-cover" />
          </div>
        </div>
      </section>

      <section className="mt-16">
        <div className="relative mb-6 aspect-[16/9] max-h-80 overflow-hidden rounded-[1.6rem] ring-1 ring-white/10 sm:aspect-[21/9]">
          <Image src={PAYMENT_IMAGES.security} alt="" fill sizes="100vw" className="object-cover" />
        </div>
        <h2 className="font-display text-3xl text-cream sm:text-4xl">{guide.securityTitle}</h2>
        <p className="mt-3 max-w-3xl text-sm leading-7 text-muted">{guide.securityLead}</p>
        <ol className="mt-6 grid gap-px overflow-hidden rounded-[1.4rem] bg-gold/20 sm:grid-cols-2">
          {guide.security.map((item, index) => (
            <li key={item.title} className={`bg-[#0c0a09] p-5 ${index % 3 === 0 ? "sm:bg-[#16110e]" : ""}`}>
              <p className="font-display text-sm text-gold">{String(index + 1).padStart(2, "0")}</p>
              <h3 className="mt-2 text-lg font-semibold text-cream">{item.title}</h3>
              <p className="mt-2 text-sm leading-6 text-muted">{item.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-16">
        <div className="grid items-start gap-8 lg:grid-cols-[0.72fr_1.28fr]">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[1.4rem] ring-1 ring-white/10 lg:sticky lg:top-24">
            <Image src={PAYMENT_IMAGES.trouble} alt="" fill sizes="(max-width: 1024px) 100vw, 32vw" className="object-cover" />
          </div>
          <div className="min-w-0">
            <h2 className="font-display text-3xl text-cream sm:text-4xl">{guide.issuesTitle}</h2>
            <p className="mt-3 text-sm leading-7 text-muted">{guide.issuesLead}</p>
            <div className="mt-5">
              <PaymentIssues items={guide.issues} labels={guide.issueLabels} />
            </div>
          </div>
        </div>
      </section>

      <section className="mt-16">
        <div className="grid items-center gap-6 lg:grid-cols-[0.7fr_1.3fr]">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[1.4rem] ring-1 ring-gold/25">
            <Image src={PAYMENT_IMAGES.checklist} alt="" fill sizes="(max-width: 1024px) 100vw, 32vw" className="object-cover" />
          </div>
          <div className="min-w-0">
            <h2 className="font-display text-3xl text-cream sm:text-4xl">{guide.checkTitle}</h2>
            <p className="mt-3 text-sm leading-7 text-muted">{guide.checkLead}</p>
          </div>
        </div>
        <div className="mt-5">
          <PartnershipChecklist items={guide.checks} />
        </div>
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
            const key = RELATED_KEYS[index];
            return (
              <li key={item.href}>
                <LocaleLink locale={locale} href={item.href} className="group flex h-full flex-col overflow-hidden rounded-[1.4rem] bg-[#100c09] ring-1 ring-white/10 transition hover:-translate-y-0.5 hover:ring-gold/50">
                  <span className="relative block aspect-[4/3] overflow-hidden">
                    <Image src={PAYMENT_IMAGES[key]} alt="" fill sizes="(max-width: 768px) 100vw, 25vw" className="object-cover transition duration-300 group-hover:scale-105" />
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

      <section className="mt-16 overflow-hidden rounded-[1.8rem] bg-[#1a100c] ring-1 ring-orange/30">
        <div className="grid items-center lg:grid-cols-2">
          <div className="relative aspect-[16/9] lg:aspect-auto lg:min-h-80">
            <Image src={PAYMENT_IMAGES.cta} alt="" fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
          </div>
          <div className="min-w-0 px-5 py-8 sm:px-8">
            <h2 className="font-display text-3xl text-cream sm:text-4xl">{guide.ctaTitle}</h2>
            <p className="mt-3 max-w-xl text-sm leading-7 text-muted">{guide.ctaLead}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <LocaleLink locale={locale} href="/contact-us" className="btn-primary rounded-full px-5 py-3 text-sm font-semibold">
                {guide.ctaContact}
              </LocaleLink>
              <LocaleLink locale={locale} href="/topup-withdrawal-guide" className="btn-ghost rounded-full px-5 py-3 text-sm font-semibold">
                {guide.ctaGuide}
              </LocaleLink>
            </div>
          </div>
        </div>
      </section>
    </article>
  );
}
