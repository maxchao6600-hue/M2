import type { BlogCategoryId } from "@/content/types";

export const LOGO = "/images/brand/m2-logo.webp";

export const HERO_SLIDES = [
  {
    src: "/images/hero/rollex-slot-casino.webp",
    alt: "Rollex Slot and Casino promotional artwork with M2 characters",
  },
  {
    src: "/images/promotions/daily-rebate.webp",
    alt: "M2 daily rebate promotional artwork",
  },
  {
    src: "/images/promotions/fachai.webp",
    alt: "Fa Chai launch promotional artwork",
  },
] as const;

export const GAME_IMAGES: Record<string, string> = {
  "fortune-tiger": "/images/games/fortune-tiger.webp",
  zeus: "/images/games/zeus.webp",
  "wisdom-athena-1000": "/images/games/wisdom-athena-1000.webp",
  "mahjong-ways-2": "/images/games/mahjong-ways-2.webp",
  "wild-ape": "/images/games/wild-ape.webp",
  "ways-of-the-qilin": "/images/games/ways-of-the-qilin.webp",
  "mahjong-coming": "/images/games/mahjong-coming.webp",
  "super-plus": "/images/games/super-plus.webp",
  monkey: "/images/games/monkey.webp",
};

export const PROMO_IMAGES: Record<string, string> = {
  rollex: "/images/hero/rollex-slot-casino.webp",
  "daily-rebate": "/images/promotions/daily-rebate.webp",
  fachai: "/images/promotions/fachai.webp",
};

export const CATEGORY_IMAGES = [
  "/images/providers/jili.webp",
  "/images/providers/evolution.webp",
  "/images/providers/fachai.webp",
  "/images/providers/pragmatic-play.webp",
  "/images/providers/playtech-live.webp",
  "/images/providers/askmeslot.webp",
] as const;

export const PROVIDERS = [
  { name: "JDB", src: "/images/providers/jdb.webp" },
  { name: "Playtech", src: "/images/providers/playtech.webp" },
  { name: "Pragmatic Play Live", src: "/images/providers/pragmatic-play-live.webp" },
  { name: "Lucky365", src: "/images/providers/lucky365.webp" },
  { name: "Microslot", src: "/images/providers/microslot.webp" },
  { name: "Monkey King", src: "/images/providers/monkey-king.webp" },
  { name: "Big Gaming", src: "/images/providers/big-gaming.webp" },
  { name: "Sexy", src: "/images/providers/sexy.webp" },
  { name: "Hotroad", src: "/images/providers/hotroad.webp" },
  { name: "Gogoli", src: "/images/providers/gogoli.webp" },
  { name: "MarbleX", src: "/images/providers/marblex.webp" },
  { name: "Maxbet", src: "/images/providers/maxbet.webp" },
  { name: "RCB988", src: "/images/providers/rcb988.webp" },
  { name: "SV388", src: "/images/providers/sv388.webp" },
] as const;

export const CASHIER_IMAGES = {
  hero: "/images/cashier/hero.webp",
  methods: "/images/cashier/methods.webp",
  topup: "/images/cashier/topup.webp",
  withdraw: "/images/cashier/withdraw.webp",
  security: "/images/cashier/security.webp",
  trouble: "/images/cashier/trouble.webp",
  contact: "/images/cashier/contact.webp",
} as const;

export const AGENT_IMAGES = {
  hero: "/images/agent/hero.webp",
  introduction: "/images/agent/introduction.webp",
  assistance: "/images/agent/assistance.webp",
  communication: "/images/agent/communication.webp",
  enquiry: "/images/agent/enquiry.webp",
  review: "/images/agent/review.webp",
  agreement: "/images/agent/agreement.webp",
  ongoing: "/images/agent/ongoing.webp",
  registration: "/images/agent/registration.webp",
  cashier: "/images/agent/cashier.webp",
  promotion: "/images/agent/promotion.webp",
  security: "/images/agent/security.webp",
  support: "/images/agent/support.webp",
  standards: "/images/agent/standards.webp",
  cta: "/images/agent/cta.webp",
} as const;

export const CONTACT_IMAGES = {
  hero: "/images/contact/hero.webp",
  channels: "/images/contact/channels.webp",
  telegram: "/images/contact/telegram.webp",
  account: "/images/contact/account.webp",
  deposit: "/images/contact/deposit.webp",
  games: "/images/contact/games.webp",
  promotion: "/images/contact/promotion.webp",
  partnership: "/images/contact/partnership.webp",
  technical: "/images/contact/technical.webp",
  security: "/images/contact/security.webp",
  form: "/images/contact/form.webp",
  cta: "/images/contact/cta.webp",
  faq: "/images/contact/faq.webp",
  cashier: "/images/contact/cashier.webp",
  payments: "/images/contact/payments.webp",
} as const;

export const FAQ_IMAGES = {
  hero: "/images/faq/hero.webp",
  register: "/images/faq/register.webp",
  login: "/images/faq/login.webp",
  deposit: "/images/faq/deposit.webp",
  withdrawal: "/images/faq/withdrawal.webp",
  games: "/images/faq/games.webp",
  promo: "/images/faq/promo.webp",
  partner: "/images/faq/partner.webp",
  care: "/images/faq/care.webp",
  help: "/images/faq/help.webp",
} as const;

export const HELP_IMAGES = {
  agentHero: "/images/help/agent-hero.webp",
  agentSteps: "/images/help/agent-steps.webp",
  contactHero: "/images/help/contact-hero.webp",
} as const;

export const SHAREHOLDER_IMAGES = {
  hero: "/images/shareholder/hero.webp",
  meeting: "/images/shareholder/meeting.webp",
  process: "/images/shareholder/process.webp",
  prepare: "/images/shareholder/prepare.webp",
  agreement: "/images/shareholder/agreement.webp",
  reporting: "/images/shareholder/reporting.webp",
  agent: "/images/shareholder/agent.webp",
  contact: "/images/shareholder/contact.webp",
  terms: "/images/shareholder/terms.webp",
} as const;

export const PRIVACY_IMAGES = {
  hero: "/images/contact/security.webp",
  data: "/images/contact/account.webp",
  security: "/images/cashier/security.webp",
  cookies: "/images/about/about-technology.webp",
  retention: "/images/contact/form.webp",
  rights: "/images/contact/channels.webp",
} as const;

export const RESPONSIBLE_IMAGES = {
  hero: "/images/about/about-responsible.webp",
  budget: "/images/blog/cashier-checklist.webp",
  time: "/images/blog/keeping-play.webp",
  balance: "/images/faq/care.webp",
  warning: "/images/cashier/trouble.webp",
  break: "/images/about/about-community.webp",
  family: "/images/contact/channels.webp",
  support: "/images/about/about-support.webp",
  selfcheck: "/images/contact/form.webp",
  help: "/images/faq/help.webp",
  relateFaq: "/images/faq/hero.webp",
  relateContact: "/images/contact/hero.webp",
  relateAbout: "/images/about/about-hero.webp",
  relatePay: "/images/about/about-payments.webp",
  cta: "/images/contact/cta.webp",
} as const;

export const PAYMENT_IMAGES = {
  hero: "/images/cashier/hero.webp",
  ewallet: "/images/contact/payments.webp",
  banking: "/images/cashier/methods.webp",
  tng: "/images/faq/deposit.webp",
  fpx: "/images/cashier/topup.webp",
  grabpay: "/images/contact/deposit.webp",
  duitnow: "/images/faq/withdrawal.webp",
  deposit: "/images/contact/cashier.webp",
  withdrawal: "/images/cashier/withdraw.webp",
  security: "/images/cashier/security.webp",
  trouble: "/images/cashier/trouble.webp",
  checklist: "/images/blog/cashier-checklist.webp",
  guide: "/images/about/about-guides.webp",
  answers: "/images/faq/hero.webp",
  desk: "/images/cashier/contact.webp",
  pause: "/images/faq/care.webp",
  cta: "/images/about/about-payments.webp",
} as const;

export const PAYMENT_LOGOS = [
  { name: "Touch 'n Go", src: "/images/payment/touch-n-go.webp", width: 500, height: 500 },
  { name: "FPX", src: "/images/payment/fpx.webp", width: 500, height: 500 },
  { name: "GrabPay", src: "/images/payment/grabpay.png", width: 93, height: 92 },
  { name: "DuitNow", src: "/images/payment/duitnow.png", width: 103, height: 92 },
] as const;

export const POST_IMAGES: Record<string, string> = {
  "getting-started": "/images/blog/getting-started.webp",
  "reading-the-lobby": "/images/blog/reading-the-lobby.webp",
  "cashier-checklist": "/images/blog/cashier-checklist.webp",
  "keeping-play-in-proportion": "/images/blog/keeping-play.webp",
};

export const BLOG_SCENES = {
  fishing: "/images/blog/fishing.webp",
  arcade: "/images/blog/arcade.webp",
  live: "/images/blog/live-table.webp",
} as const;

export const POST_CATEGORY: Record<string, BlogCategoryId> = {
  "getting-started": "start",
  "reading-the-lobby": "guides",
  "cashier-checklist": "payments",
  "keeping-play-in-proportion": "responsible",
};

export const ABOUT_IMAGES = {
  hero: "/images/about/about-hero.webp",
  platform: "/images/about/about-platform.webp",
  games: "/images/about/about-games.webp",
  guides: "/images/about/about-guides.webp",
  promotions: "/images/about/about-promotions.webp",
  payments: "/images/about/about-payments.webp",
  technology: "/images/about/about-technology.webp",
  support: "/images/about/about-support.webp",
  responsible: "/images/about/about-responsible.webp",
  community: "/images/about/about-community.webp",
  live: "/images/about/about-live.webp",
  fishing: "/images/about/about-fishing.webp",
  cta: "/images/about/about-cta.webp",
} as const;

export const PAGE_IMAGES = {
  login: { src: "/images/hero/rollex-slot-casino.webp", alt: "Rollex Slot and Casino artwork" },
  register: { src: "/images/promotions/daily-rebate.webp", alt: "Daily rebate campaign artwork" },
  shareholder: { src: "/images/providers/evolution.webp", alt: "Evolution lobby artwork" },
  agent: { src: "/images/providers/jili.webp", alt: "Jili lobby artwork" },
  contact: { src: "/images/providers/playtech-live.webp", alt: "Playtech Live artwork" },
  about: { src: "/images/about/about-hero.webp", alt: "A dark hall with a brass chandelier" },
} as const;

export const PHONE_SCREENS = [
  "/images/games/fortune-tiger.webp",
  "/images/games/zeus.webp",
  "/images/games/ways-of-the-qilin.webp",
] as const;
