/**
 * The origin every absolute URL is built from — canonicals, JSON-LD, and the
 * og:image URLs crawlers fetch.
 *
 * This MUST match the origin actually serving the site. Hardcoding the final
 * domain before it resolves points social crawlers at nothing (blank previews)
 * and advertises canonicals on a dead host.
 *
 * Set NEXT_PUBLIC_SITE_URL to the production domain once it is live; the
 * Vercel fallbacks keep preview deployments self-consistent until then.
 */
function resolveSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return explicit.replace(/\/$/, "");

  // Set by Vercel to the project's stable production domain.
  const production = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (production) return `https://${production}`;

  // Per-deployment URL — correct for previews, changes every push.
  const deployment = process.env.VERCEL_URL;
  if (deployment) return `https://${deployment}`;

  return "http://localhost:3000";
}

export const SITE = {
  name: "Ridox Studio",
  url: resolveSiteUrl(),
  tagline: "Software systems engineered at the reaction point",
  /** Meta description — kept under 160 chars so search results do not truncate. */
  description:
    "A software engineering agency building world-class web, mobile, cloud and AI systems for teams worldwide, where design energy meets engineering depth.",
  /**
   * Primary search phrases the site is built to rank for. Ordered by intent:
   * the head term first, the service-qualified variants after. Used for the
   * <meta keywords> tag and, more importantly, the JSON-LD `knowsAbout`.
   */
  keywords: [
    "software development agency",
    "software engineering agency",
    "custom software development",
    "web application development",
    "mobile app development",
    "cloud infrastructure",
    "AI development agency",
    "product engineering studio",
    "Ridox Studio",
  ],
  /** The full positioning statement, for JSON-LD and anywhere length is free. */
  longDescription:
    "Ridox Studio is a software engineering agency specializing in high-performance web applications, mobile systems, cloud infrastructure, and AI-powered solutions. Named after redox, a reaction that only happens as a pair, because good software takes both the client and the studio.",
  /** Note the trailing underscore — @ridoxstudio was taken. */
  twitter: "@ridoxstudio_",
  /**
   * Only list profiles that actually exist. These feed the Organization
   * JSON-LD `sameAs`, which Google uses to link the site to its accounts —
   * pointing it at a profile that 404s is worse than omitting it. Add
   * LinkedIn here once the page is created.
   */
  social: {
    x: "https://x.com/ridoxstudio_",
    instagram: "https://instagram.com/ridoxstudio",
    linkedin: "https://www.linkedin.com/company/ridoxstudio",
    github: "https://github.com/Ridox-Studio",
  },
  /** Country-level: the studio works across Nigeria, not from one city. */
  location: "Nigeria",
  /**
   * Verifiable, not asserted: the first commit in this very repository is
   * dated 2022-03-11. The studio then went quiet for four years and was
   * relaunched in 2026 — the founding year stands, the receipts are public.
   */
  founded: 2022,
  email: "hello@ridoxstudio.com",
} as const;

/**
 * Stable JSON-LD node ids. Every schema block that mentions the studio, the
 * site or the founder references these instead of restating name/url, so
 * Google resolves them to one entity each. Fixed to the production host on
 * purpose — an @id is an identifier, not a link, and must not change between
 * preview deployments.
 */
export const SCHEMA_IDS = {
  organization: "https://www.ridoxstudio.com/#organization",
  website: "https://www.ridoxstudio.com/#website",
  founder: "https://codad5.me/#person",
} as const;

export const FOUNDER_PORTRAIT = "/team/chibueze-aniezeofor.jpg";

export const FOUNDER = {
  "@type": "Person",
  "@id": SCHEMA_IDS.founder,
  name: "Chibueze Aniezeofor",
  jobTitle: "Founder & Engineer",
  image: `https://www.ridoxstudio.com${FOUNDER_PORTRAIT}`,
  // codad5.me, the portfolio, has an expired registration. Point back to it
  // (and restore its link on FounderCard) once it is renewed.
  url: "https://www.ridoxstudio.com/about",
  sameAs: ["https://github.com/codad5", "https://www.linkedin.com/in/chibueze-aniezeofor"],
} as const;

/**
 * The main menu: the glass pill, the full-screen menu and the footer all read
 * from here. Home is the logo, so it is not listed.
 *
 * Six items is the ceiling: it is what the pill holds at 768px. Labels are
 * what a visitor would look for, not internal names, because Google also uses
 * them as sitelink candidates. "Products" lives at /studio for that reason:
 * the label got clearer, the URL kept its history.
 */
export const NAV_ITEMS = [
  { label: "Services", href: "/services" },
  { label: "Work", href: "/work" },
  { label: "Products", href: "/studio" },
  { label: "About", href: "/about" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
] as const;

/** Real pages that matter, but not enough for the main menu. */
export const FOOTER_ITEMS = [
  { label: "How we work", href: "/process" },
  { label: "Privacy", href: "/privacy" },
] as const;

export type NavItem = (typeof NAV_ITEMS)[number];
