export interface Project {
  slug: string;
  /**
   * `client`     — commissioned build.
   * `consulting` — advisory: architecture, integration, direction. No build.
   * `studio`     — our own product.
   */
  category: "client" | "consulting" | "studio";
  title: string;
  subtitle: string; // one-line result or product tagline
  description: string; // 2-3 sentences
  /**
   * Meta description override, 155 chars max. Only needed when `description`
   * runs past the limit and its first sentence alone is too thin a snippet.
   */
  metaDescription?: string;
  /**
   * Path to the screenshot/visual. Rendered with `object-cover` into panes
   * whose aspect ratio varies with the viewport, so the crop is not
   * predictable — keep anything that must stay legible near the centre.
   */
  coverImage: string;
  techStack: string[];
  status?: "live" | "beta" | "in-development" | "open-source" | "archived";
  externalUrl?: string;
  year: number;
  /** Shown on the deep-dive page only. Facts we can stand behind, not metrics. */
  highlights?: { label: string; value: string }[];
  /** Anyone who worked on this besides us. Credit is cheap; taking it is not. */
  credits?: string;
  /**
   * What the thing actually does, specifically. With no metrics to point at,
   * specificity is the proof — "AI rescheduling" is a claim anyone can type;
   * describing the exact behaviour is something only the builder can write.
   * Every entry here must be true of the shipped code.
   */
  features?: { title: string; detail: string }[];
  featured?: boolean;
}

/**
 * Order matters: every list on the site (homepage, /studio, /work, /about)
 * shows projects in this order, strongest first. Live products lead.
 */
export const PROJECTS: Project[] = [
  // ---------------------------------------------------------------- studio
  {
    slug: "risms",
    category: "studio",
    title: "RISMS",
    subtitle: "School management where the school keeps its own money",
    description:
      "Academics, staff, students, timetabling and fees for African institutions, split across four persona surfaces so no screen serves two audiences at once. Fees are collected on each school's own payment credentials, so the platform records the money without ever holding it.",
    coverImage: "/projects/risms.png",
    techStack: ["Laravel 11", "PHP 8.3", "Vue 3", "Inertia v2", "Tailwind 4", "Paystack"],
    status: "live",
    externalUrl: "https://risms.school",
    year: 2026,
    featured: true,
    highlights: [
      { label: "Fees go", value: "Straight to the school" },
      { label: "Cash payments", value: "First-class" },
      { label: "Double-booking", value: "Refused at entry" },
    ],
    features: [
      {
        title: "School fees never touch us",
        detail:
          "Each institution plugs in its own payment credentials, so parents pay the school and the money lands in the school's account. We found a withdrawal path that could pay out money the platform never held — rather than patch it, we removed custody entirely.",
      },
      {
        title: "Cash is a real payment method, not a workaround",
        detail:
          "A parent walks into the bursary with notes and a staff member records it against the student. Cash is implemented as a payment gateway alongside the card processor, so it produces the same receipts, the same ledger entries and the same audit trail.",
      },
      {
        title: "Fees you can save toward",
        detail:
          "A student wallet lets a family put money aside a little at a time — including cash handed over the counter — until it covers the term. School fees rarely arrive as one payment on one day, and pretending otherwise is how families end up locked out.",
      },
      {
        title: "Nothing double-books, school-wide",
        detail:
          "Every timetable slot is checked against the teacher's schedule and the class's schedule before it is allowed to exist. Two subjects cannot land on one class, and no teacher can be in two rooms at once — the clash is refused at entry, not found later.",
      },
      {
        title: "Scores go in once",
        detail:
          "Teachers enter scores against the school's own assessment weighting. Totals, grades and end-of-session promotion follow from that — no spreadsheet reconciliation at the end of term.",
      },
      {
        title: "Infrastructure, not an intermediary",
        detail:
          "We run the system a school operates on. The school keeps its own payment account, its own banking relationship and its own relationship with parents. If we disappeared tomorrow, none of a school's money would be sitting anywhere it could not reach.",
      },
      {
        title: "Money is an append-only ledger",
        detail:
          "Wallet movements are recorded as entries that are never edited or deleted, and balances are derived from them. A fee dispute can be traced rather than argued.",
      },
      {
        title: "Four surfaces, four audiences",
        detail:
          "Platform admin, institution staff, student and guardian each get their own layout and navigation — and a guardian's single login covers wards across different schools. Every institution routes on its own slug behind its own branded login, so there is no generic dashboard to land on by accident.",
      },
    ],
  },
  {
    slug: "cilbup",
    category: "studio",
    title: "Cilbup",
    subtitle: "Anonymous messaging and tipping for creators",
    description:
      "Cilbup, \"public\" reversed, lets anyone send a creator an anonymous message, and attach a tip to get priority attention. Fans pay with crypto or fiat; creators earn in USD, on a platform that installs to a phone without an app store.",
    coverImage: "/projects/cilbup.png",
    techStack: ["Next.js", "React 19", "TypeScript", "PWA", "Prisma", "MongoDB", "Redis", "Chainrails"],
    status: "live",
    externalUrl: "https://www.cilbup.site",
    year: 2026,
    featured: true,
    highlights: [
      { label: "Settles in", value: "USD" },
      { label: "Fans pay with", value: "Crypto or fiat" },
      { label: "In development since", value: "2022" },
    ],
    credits: "Designed in collaboration with an external product designer.",
    features: [
      {
        title: "Anonymous by construction",
        detail:
          "Senders are never named. A creator sees a short reference like #21e5, so there is no identity to leak, subpoena or accidentally render.",
      },
      {
        title: "Tips buy attention, not access",
        detail:
          "Anyone can message for free. Attaching a tip moves a message up the creator's queue — the incentive is priority, not a paywall.",
      },
      {
        title: "Paid in whatever, earned in USD",
        detail:
          "A fan tips with crypto or fiat, whichever they have. It lands as USD, because a creator in a market with an unstable currency should not watch last month's tips lose value while they wait to withdraw.",
      },
      {
        title: "The processor is a detail, not a dependency",
        detail:
          "Providers sit behind one interface, so the default moved from Paystack to Chainrails without the tipping flow noticing. The next switch will be the same.",
      },
      {
        title: "Messages are shareable assets",
        detail:
          "Any message can be exported as a card to post elsewhere. The best messages become the creator's own marketing, which is where new senders come from.",
      },
      {
        title: "Mood, at a glance",
        detail:
          "The dashboard scores incoming messages positive, negative or neutral, so a creator can gauge the tone of an inbox before opening it.",
      },
      {
        title: "An app without an app store",
        detail:
          "It installs as a PWA and reaches creators over email, WhatsApp and browser push — built for phones on Nigerian data, not for a download funnel.",
      },
    ],
  },
  {
    slug: "resurgee",
    category: "studio",
    title: "Resurgee",
    metaDescription:
      "Resurgee augments Google Tasks and Calendar. It spots tasks about to slip, suggests better times, and plans your day across linked Google accounts.",
    subtitle: "An AI layer over the task manager you already use",
    description:
      "Resurgee augments Google Tasks and Calendar rather than replacing them. It watches for tasks about to slip, suggests rescheduling options when they do, and plans your day through a conversational assistant, across multiple linked Google accounts.",
    coverImage: "/projects/resurgee.png",
    techStack: ["Next.js", "FastAPI", "Python 3.12", "PostgreSQL", "Celery", "Redis", "Flutter"],
    status: "in-development",
    externalUrl: "https://www.resurgee.xyz",
    year: 2026,
    featured: true,
    highlights: [
      { label: "Surfaces", value: "Web · Mobile · API" },
      { label: "Integrations", value: "Google Tasks & Calendar" },
      { label: "Started", value: "2025" },
    ],
    features: [
      {
        title: "It asks before it nags",
        detail:
          "Ahead of a scheduled task it checks in — are you still doing this? A reminder fires into the void; this expects an answer.",
      },
      {
        title: "Rescheduling that knows your day",
        detail:
          "Say no and it proposes slots drawn from your real calendar, the patterns it has learned from you, and the weather where you are. Not the next free hour — a time that will actually work.",
      },
      {
        title: "It decides if you do not",
        detail:
          "One suggestion is pre-selected and applied on a countdown. Miss the prompt and the task still moves, because a missed task quietly staying missed is the failure mode this exists to fix.",
      },
      {
        title: "Every account in one place",
        detail:
          "Work, school and personal Google accounts link together, so planning happens across your whole life rather than one calendar at a time.",
      },
      {
        title: "Augments, never replaces",
        detail:
          "Everything writes back to Google Tasks. Stop using Resurgee tomorrow and your tasks are exactly where you left them.",
      },
    ],
  },

  // ---------------------------------------------------------------- client
  {
    slug: "bolblar",
    category: "client",
    title: "Bolblar",
    metaDescription:
      "An AI video platform for creators. We built the web app, the credit billing and the Rust service that renders the videos, then handed it to the client.",
    subtitle: "An AI video platform, built from the first commit and handed over",
    description:
      "Creators bring clips, a script or one long video and get finished vertical videos back. We built it from the first commit: the editors, teams, credit billing, and the separate Rust service that renders the video. The client runs it now and keeps adding to it.",
    coverImage: "/projects/bolblar.png",
    techStack: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Rust",
      "FFmpeg",
      "Remotion",
      "PostgreSQL",
      "Redis",
    ],
    status: "live",
    externalUrl: "https://bolblar.com",
    year: 2026,
    featured: true,
    highlights: [
      { label: "Engagement", value: "Built and handed over" },
      { label: "Services", value: "Web app · Rust render worker" },
      { label: "Pricing model", value: "Credits and plans" },
    ],
    credits: "We built and handed over the platform in November 2026. The client has added new tools on top of it since, so the live site shows more than the work described here.",
    features: [
      {
        title: "One long video in, several Shorts out",
        detail:
          "It listens to the whole video, picks and scores the strongest moments, and cuts each one with its own headline and captions.",
      },
      {
        title: "The preview is the video",
        detail:
          "Each format is saved as data, not as a one-off editor. The live preview and the final render read the same data, so what a creator sees while editing is what they download.",
      },
      {
        title: "Teams, roles and shared credits",
        detail:
          "Every project, file and credit belongs to a workspace, personal or team. Owners invite people by email, choose what each one can do, and can hand the whole workspace over.",
      },
      {
        title: "A failed job costs nothing",
        detail:
          "Credits are held when a job starts, spent only when it finishes, and handed back if it fails. The ledger behind them can only be added to, never edited.",
      },
      {
        title: "Video rendering has its own service",
        detail:
          "Rendering is slow, heavy work, so a Rust worker takes jobs from a queue and the web app stays quick. The worker holds no database access: each job arrives with everything it needs.",
      },
      {
        title: "Two languages, one definition",
        detail:
          "The shape of every video job is written once in TypeScript and the Rust types are generated from it, so the editor and the renderer cannot drift apart unnoticed.",
      },
    ],
  },
  {
    slug: "netcart",
    category: "client",
    title: "Netcart",
    subtitle: "One marketplace, four audiences, built end to end",
    description:
      "Customers ordering, stores selling, couriers delivering and admins running the whole thing, each with their own surface, over a single API. Built from an empty repository to a system that handles catalogue, orders, payments, earnings and payouts.",
    coverImage: "/projects/netcart.png",
    techStack: [
      "Flutter",
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Express 5",
      "Prisma",
      "MongoDB",
      "Paystack",
    ],
    status: "in-development",
    year: 2026,
    featured: true,
    highlights: [
      { label: "Audiences", value: "Customers · Stores · Couriers · Admin" },
      { label: "Provider adapters", value: "Email · Storage · Payments" },
      { label: "API contract", value: "OpenAPI" },
    ],
    features: [
      {
        title: "The home screen ships from the server",
        detail:
          "Banners, categories and featured stores are described by the backend and rendered by the app, so merchandising changes go live without an App Store review.",
      },
      {
        title: "Invoices and receipts generate themselves",
        detail:
          "The API renders them as both PDF and image, so the same document works as a download, an email attachment and a WhatsApp share.",
      },
      {
        title: "Nothing is load-bearing",
        detail:
          "Email, file storage and payments each sit behind adapters — switch Cloudinary for Firebase, or one processor for another, without touching business logic.",
      },
      {
        title: "A separate surface for the people delivering",
        detail:
          "Couriers get their own flow — available, claimed, active, history — with an online toggle and shift tracking, rather than a customer app with extra buttons bolted on.",
      },
      {
        title: "Stores are tenants, not rows in a table",
        detail:
          "Each store carries its own catalogue, promotions and earnings, and courier companies group riders under their own umbrella. Four groups of people use this system and none of them sees the others' screens.",
      },
      {
        title: "Operations, not just a dashboard",
        detail:
          "The portal covers fleet management, order escalations, fraud controls and analytics: what running the business needs, not just what looks good in a demo.",
      },
    ],
  },
];

export function getAllProjects(): Project[] {
  return PROJECTS;
}

export function getProjectsByCategory(category: Project["category"]): Project[] {
  return PROJECTS.filter((project) => project.category === category);
}

/** Everything shown under /work: commissioned builds, plus any advisory work we list. */
export function getWorkProjects(): Project[] {
  return PROJECTS.filter(
    (project) => project.category === "client" || project.category === "consulting",
  );
}

export function getFeatured(projects: Project[], limit: number): Project[] {
  return projects.filter((project) => project.featured).slice(0, limit);
}

export function getProjectBySlug(slug: string): Project | undefined {
  return PROJECTS.find((project) => project.slug === slug);
}

/** Which route a project's deep dive lives on. */
export function getProjectHref(project: Project): string {
  return project.category === "studio"
    ? `/studio/${project.slug}`
    : `/work/${project.slug}`;
}
