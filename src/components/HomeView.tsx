import Image from "next/image";
import { FaqList } from "@/components/FaqList";
import { GameCarousel } from "@/components/GameCarousel";
import { LocaleLink } from "@/components/LocaleLink";
import type { Dictionary } from "@/content/types";
import { CATEGORY_IMAGES, GAME_IMAGES, PAYMENT_LOGOS, PHONE_SCREENS, PROVIDERS } from "@/lib/assets";
import type { Locale } from "@/lib/site";

const guide = {
  "zh": {
    "label": "马来西亚玩家指南",
    "heading": "在 M2 看懂每一局",
    "intro": "老虎机看赔付表，真人桌看限额，捕鱼游戏看每发消耗。先了解规则，再决定是否参与。",
    "compare": "比较游戏规则",
    "faq": "常见问题",
    "links": [
      "登录帮助",
      "应用下载",
      "付款方式",
      "负责任游戏"
    ]
  },
  "en": {
    "label": "Malaysia player guide",
    "heading": "Know the rules at M2",
    "intro": "Check the paytable on a slot, the limits at a live table or the cost of each shot in a fishing game before deciding whether to play.",
    "compare": "Compare games",
    "faq": "FAQs",
    "links": [
      "Login help",
      "App download",
      "Payments",
      "Responsible gaming"
    ]
  },
  "ms": {
    "label": "Panduan pemain Malaysia",
    "heading": "Kenali peraturan di M2",
    "intro": "Semak jadual bayaran slot, had meja langsung atau kos setiap tembakan dalam permainan memancing sebelum membuat keputusan untuk bermain.",
    "compare": "Bandingkan permainan",
    "faq": "Soalan lazim",
    "links": [
      "Log masuk",
      "Muat turun",
      "Bayaran",
      "Permainan bertanggungjawab"
    ]
  }
} as const;

export function HomeView({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const hero = guide[locale];

  return (
    <>
      <section className="home-hero">
        <div className="relative mx-auto grid max-w-7xl items-center px-5 pb-9 sm:grid-cols-[55%_45%] sm:px-6">
          <div className="relative z-10 py-8 sm:py-12 lg:pl-6">
            <p className="flex items-center gap-3 text-xs font-bold tracking-widest uppercase">
              <span className="h-0.5 w-7 bg-white" />{hero.label}
            </p>
            <h1 className="mt-3 text-[clamp(2.65rem,6vw,5rem)] leading-none font-extrabold tracking-[-0.065em]">M2 Casino</h1>
            <p className="mt-3 text-base font-bold max-sm:max-w-[51%] lg:text-2xl">{hero.heading}</p>
            <p className="mt-3 hidden max-w-md text-sm leading-6 sm:block">{hero.intro}</p>
            <div className="mt-6 flex flex-wrap items-center gap-4 max-sm:max-w-[48%]">
              <LocaleLink locale={locale} href="/blog/reading-the-lobby" className="rounded-xl bg-white px-4 py-3 text-sm font-extrabold text-orange shadow-md transition hover:-translate-y-1">{hero.compare} <span aria-hidden>→</span></LocaleLink>
              <LocaleLink locale={locale} href="/faq" className="px-2 text-sm font-bold hover:underline">{hero.faq}</LocaleLink>
            </div>
          </div>
          <div className="home-art">
            <Image src="/images/hero/m2-temple.webp" alt="" width={585} height={634} preload
              className="relative mx-auto w-full max-w-[365px] drop-shadow-xl" />
          </div>
        </div>
      </section>

      <div className="relative mx-auto -mt-9 max-w-7xl px-4 sm:px-6">
        <nav aria-label={hero.label} className="grid grid-cols-2 overflow-hidden rounded-2xl bg-white shadow-[0_8px_32px_#91360018] ring-1 ring-orange/10 md:grid-cols-4">
          {[
            ["/login", "M14 3h6v18h-6M3 12h12m-5-5 5 5-5 5"],
            ["/download", "M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5"],
            ["/payment-methods", "M3 5h18v14H3zM3 10h18M7 15h3"],
            ["/responsible-gaming", "M12 2 3 6v5q0 7 9 11 9-4 9-11V6zM8 12l3 3 5-6"],
          ].map(([href, path], i) => (
            <LocaleLink key={href} locale={locale} href={href} className="flex items-center gap-2 px-3 py-4 max-[365px]:flex-col max-[365px]:text-center text-xs font-bold transition hover:bg-panel sm:gap-4 sm:px-6 sm:py-5 sm:text-sm">
              <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-orange-50 text-orange sm:size-11">
                <svg aria-hidden width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round"><path d={path} /></svg>
              </span>
              <span className="min-w-0 [overflow-wrap:anywhere]">{hero.links[i]}</span><span aria-hidden className="ml-auto hidden text-xl text-orange sm:block">›</span>
            </LocaleLink>
          ))}
        </nav>
      </div>

      <section className="mx-auto max-w-7xl px-4 py-9 sm:px-6">
        <GameCarousel
          games={dict.games}
          images={GAME_IMAGES}
          label={dict.home.popularTitle}
          prevLabel={dict.a11y.prev}
          nextLabel={dict.a11y.next}
          viewAll={<LocaleLink locale={locale} href="/popular-games" className="text-sm font-bold text-orange hover:underline">{dict.cta.viewAll} →</LocaleLink>}
        />
        <p className="mt-4 text-xs text-muted">{dict.home.popularLead}</p>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-4 sm:px-6">
        <SectionHeading title={dict.home.categoryTitle} lead={dict.home.categoryLead} />
        <ul className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {dict.home.categories.map((category, index) => (
            <li key={category.name}>
              <LocaleLink locale={locale} href={category.href} className="surface flex h-full gap-4 rounded-3xl p-4">
                <span className="flex h-28 w-24 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-panel">
                  <Image
                    src={CATEGORY_IMAGES[index]}
                    alt=""
                    width={180}
                    height={240}
                    className="h-full w-full object-cover object-top"
                  />
                </span>
                <span>
                  <h3 className="text-lg font-semibold">{category.name}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted">{category.text}</p>
                </span>
              </LocaleLink>
            </li>
          ))}
        </ul>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <SectionHeading title={dict.home.studioTitle} lead={dict.home.studioLead} />
        <ul className="mt-8 grid grid-cols-3 gap-3 sm:grid-cols-4 lg:grid-cols-6">
          {PROVIDERS.map((provider) => (
            <li key={provider.name} className="flex h-32 items-center justify-center rounded-2xl bg-panel p-3">
              <Image src={provider.src} alt={provider.name} width={200} height={260} className="max-h-28 w-auto object-contain" />
            </li>
          ))}
        </ul>
        <p className="mt-4 text-sm text-muted">{dict.home.studioNote}</p>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading title={dict.home.promoTitle} lead={dict.home.promoLead} />
        <ul className="mt-8 grid gap-4 lg:grid-cols-3">
          {dict.promos.map((promo) => (
            <li key={promo.slug} className="surface rounded-3xl p-5">
              <h3 className="text-xl font-semibold">{promo.title}</h3>
              <p className="mt-2 text-sm leading-6 text-muted">{promo.summary}</p>
              <ul className="mt-3 grid gap-1 text-sm text-cream/90">
                {promo.points.map((point) => (
                  <li key={point}>• {point}</li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
        <LocaleLink locale={locale} href="/promotion" className="btn-primary mt-6 inline-flex rounded-full px-5 py-2.5 text-sm font-semibold">
          {dict.cta.viewAll}
        </LocaleLink>
      </section>

      <section className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-16 sm:px-6 lg:grid-cols-2">
        <div>
          <SectionHeading title={dict.home.registerTitle} lead={dict.home.registerLead} />
          <ol className="mt-8 grid gap-4">
            {dict.home.steps.map((step, index) => (
              <li key={step.title} className="surface rounded-3xl p-5">
                <p className="text-xs font-semibold tracking-[0.18em] text-gold uppercase">0{index + 1}</p>
                <h3 className="mt-2 text-lg font-semibold">{step.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{step.text}</p>
              </li>
            ))}
          </ol>
          <LocaleLink locale={locale} href="/register" className="btn-primary mt-6 inline-flex rounded-full px-5 py-2.5 text-sm font-semibold">
            {dict.cta.register}
          </LocaleLink>
        </div>
        <div className="flex justify-center rounded-3xl bg-panel p-6">
          <Image
            src={GAME_IMAGES["wild-ape"]}
            alt="Wild Ape"
            width={256}
            height={320}
            className="h-80 w-auto object-contain"
          />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading title={dict.home.downloadTitle} lead={dict.home.downloadLead} />
        <ul className="mt-8 grid gap-6 md:grid-cols-3">
          {dict.home.platforms.map((platform, index) => (
            <li key={platform.name} className="surface rounded-3xl p-5">
              <div className="mx-auto mb-4 w-40 rounded-[1.8rem] border-4 border-orange-200 bg-orange-50 p-2">
                <div className="flex h-56 items-center justify-center overflow-hidden rounded-[1.2rem] bg-panel">
                  <Image
                    src={PHONE_SCREENS[index]}
                    alt=""
                    width={256}
                    height={320}
                    className="h-52 w-auto object-contain"
                  />
                </div>
              </div>
              <h3 className="text-lg font-semibold">{platform.name}</h3>
              <p className="mt-2 text-sm leading-6 text-muted">{platform.text}</p>
            </li>
          ))}
        </ul>
        <LocaleLink locale={locale} href="/download" className="btn-ghost mt-6 inline-flex rounded-full px-5 py-2.5 text-sm font-semibold">
          {dict.cta.download}
        </LocaleLink>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <SectionHeading title={dict.home.payTitle} lead={dict.home.payLead} />
        <ul className="mt-8 grid gap-4 md:grid-cols-2">
          {dict.payments.map((method, index) => (
            <li key={method.name} className="surface flex gap-4 rounded-3xl p-4">
              <span className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-white p-2">
                <Image
                  src={PAYMENT_LOGOS[index].src}
                  alt={PAYMENT_LOGOS[index].name}
                  width={PAYMENT_LOGOS[index].width}
                  height={PAYMENT_LOGOS[index].height}
                  className="max-h-14 w-auto object-contain"
                />
              </span>
              <div>
                <h3 className="text-lg font-semibold">{method.name}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{method.text}</p>
              </div>
            </li>
          ))}
        </ul>
        <LocaleLink locale={locale} href="/payment-methods" className="btn-ghost mt-6 inline-flex rounded-full px-5 py-2.5 text-sm font-semibold">
          {dict.cta.learnMore}
        </LocaleLink>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading title={dict.home.featureTitle} lead={dict.home.featureLead} />
        <ul className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {dict.home.features.map((feature) => (
            <li key={feature.title} className="surface rounded-3xl p-5">
              <h3 className="text-lg font-semibold">{feature.title}</h3>
              <p className="mt-2 text-sm leading-6 text-muted">{feature.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
        <SectionHeading title={dict.home.guideTitle} lead={dict.home.guideLead} />
        <ul className="mt-6 grid gap-2 text-sm leading-6 text-cream/90">
          {dict.home.guidePoints.map((point) => (
            <li key={point} className="surface rounded-2xl px-4 py-3">
              {point}
            </li>
          ))}
        </ul>
        <LocaleLink locale={locale} href="/topup-withdrawal-guide" className="btn-primary mt-6 inline-flex rounded-full px-5 py-2.5 text-sm font-semibold">
          {dict.cta.readGuide}
        </LocaleLink>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading title={dict.home.programTitle} lead={dict.home.programLead} />
        <ul className="mt-8 grid gap-4 md:grid-cols-2">
          {dict.home.programs.map((program) => (
            <li key={program.href} className="surface rounded-3xl p-6">
              <h3 className="text-2xl font-semibold">{program.title}</h3>
              <p className="mt-2 text-sm leading-6 text-muted">{program.text}</p>
              <LocaleLink locale={locale} href={program.href} className="mt-4 inline-flex text-sm font-semibold text-gold">
                {dict.cta.learnMore}
              </LocaleLink>
            </li>
          ))}
        </ul>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
        <SectionHeading title={dict.home.faqTitle} lead={dict.home.faqLead} />
        <div className="mt-8">
          <FaqList items={dict.faqs.slice(0, 6)} />
        </div>
        <LocaleLink locale={locale} href="/faq" className="btn-ghost mt-6 inline-flex rounded-full px-5 py-2.5 text-sm font-semibold">
          {dict.cta.viewAll}
        </LocaleLink>
      </section>

      <section className="mx-auto max-w-3xl px-4 pb-8 sm:px-6">
        <h2 className="text-2xl font-extrabold tracking-tight text-cream">{dict.home.seoTitle}</h2>
        <div className="mt-6 grid gap-8">
          {dict.seoBlocks.map((block) => (
            <article key={block.heading}>
              <h3 className="text-xl font-semibold">{block.heading}</h3>
              {block.paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 32)} className="mt-3 text-sm leading-7 text-muted">
                  {paragraph}
                </p>
              ))}
            </article>
          ))}
        </div>
      </section>
    </>
  );
}

function SectionHeading({ title, lead }: { title: string; lead: string }) {
  return (
    <div className="max-w-3xl">
      <h2 className="text-2xl font-extrabold tracking-tight text-cream sm:text-3xl">{title}</h2>
      <p className="mt-3 text-sm leading-7 text-muted sm:text-base">{lead}</p>
    </div>
  );
}
