import type { Metadata } from "next";
import type { ReactNode } from "react";
import clsx from "clsx";
import { PageHeader } from "@/app/components/shared/PageHeader";
import { Container } from "@/app/components/shared/SectionHeader";
import { Reveal } from "@/app/components/shared/Reveal";
import { ArrowLink } from "@/app/components/shared/ArrowLink";
import { JsonLd, PageBreadcrumb } from "@/app/components/shared/JsonLd";
import { FounderCard } from "@/app/components/about/FounderCard";
import { ContactSection } from "@/app/components/contact/ContactSection";
import { Footer } from "@/app/components/footer/Footer";
import { getProjectHref, getProjectsByCategory } from "@/app/data/projects";
import { buildPageMetadata } from "@/app/lib/metadata";
import { SCHEMA_IDS, SITE } from "@/app/lib/site";

export const metadata: Metadata = buildPageMetadata({
  title: "About Ridox Studio",
  description:
    "Ridox Studio is a small software studio in Nigeria. We build web, mobile, cloud and AI software for clients, and products of our own like RISMS.",
  path: "/about",
});

const aboutSchema = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  url: `${SITE.url}/about`,
  name: "About Ridox Studio",
  mainEntity: { "@id": SCHEMA_IDS.organization },
  isPartOf: { "@id": SCHEMA_IDS.website },
};

/** What the pairing means day to day. Every line is a promise /process makes. */
const PARTNERSHIP = [
  {
    title: "We agree the plan together",
    text: "You approve what gets built, and in what order, before any code is written.",
  },
  {
    title: "You see it early",
    text: "You get a working preview from the first week, not a surprise at the end.",
  },
  {
    title: "Your feedback steers it",
    text: "We show you progress every two weeks, and what you tell us shapes what comes next.",
  },
  {
    title: "It ends up in your hands",
    text: "We stay until your team is comfortable running it without us.",
  },
];

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <Reveal
      as="section"
      className="flex flex-col gap-5 border-t border-edge-subtle py-12 md:flex-row md:gap-16 md:py-16"
    >
      <h2 className="type-section font-display text-content-primary md:w-2/5 md:shrink-0">
        {title}
      </h2>
      <div className="type-body flex max-w-prose flex-1 flex-col gap-5 text-content-secondary">
        {children}
      </div>
    </Reveal>
  );
}

export default function AboutPage() {
  const products = getProjectsByCategory("studio");

  return (
    <main data-zone="amber" className="flex w-full flex-col">
      <JsonLd data={aboutSchema} />
      <PageBreadcrumb name="About" path="/about" />

      <PageHeader
        overline="About us"
        accent="amber"
        title="About Ridox Studio"
        lede="We are a small software engineering studio based in Nigeria. We build web apps, mobile apps, cloud infrastructure and AI features for clients, and we build products of our own."
      />

      <Container className="pb-12">
        <Block title="Where the name comes from">
          <p>
            Ridox is a play on <em>redox</em>, the chemistry term for a reaction that only
            happens as a pair: one side gives, the other receives, and neither half happens
            alone.
          </p>
          <p>
            That is how we see working with a client. You know your customers, your business and
            what has already been tried. We know how to build software that lasts. Take either
            side away and nothing useful gets made.
          </p>
          <p>The studio began in March 2022 and relaunched in 2026.</p>
        </Block>

        <Reveal as="section" className="flex flex-col gap-8 pb-12 md:pb-16">
          <h3 className="type-card font-display text-content-primary">
            So we work as a pair, from the first call to the handover
          </h3>
          <ul className="grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
            {PARTNERSHIP.map((item, index) => (
              <li
                key={item.title}
                className={clsx(
                  "type-body flex flex-col gap-2 border-t-2 pt-5 text-content-secondary",
                  index % 2 === 0 ? "border-amber-400" : "border-indigo-300",
                )}
              >
                <strong className="font-semibold text-content-primary">{item.title}</strong>
                <span>{item.text}</span>
              </li>
            ))}
          </ul>
          <ArrowLink href="/process" label="How we work">
            See how we work
          </ArrowLink>
        </Reveal>

        <Reveal
          as="section"
          className="flex flex-col gap-8 border-t border-edge-subtle py-12 md:py-16"
        >
          <div className="flex flex-col gap-4">
            <h2 className="type-section font-display text-content-primary">
              Who you will work with
            </h2>
            <p className="type-body max-w-prose text-content-secondary">
              We are small on purpose. The people who scope your project are the same people who
              write the code and answer when something breaks.
            </p>
          </div>
          <FounderCard />
        </Reveal>

        <Block title="What we work on">
          <p>
            We like problems we can point at. Our own products all started because something
            people needed either did not exist or did not hold up once people used it every day.
          </p>
          <p>
            In client work we look for the same thing: the assumption a team stopped
            questioning. The payment flow that works until a refund comes in, or the admin tool
            that was built for a demo and then had to survive a full school term.
          </p>
          <div className="flex flex-wrap gap-x-6">
            <ArrowLink href="/services" label="Services">
              See our services
            </ArrowLink>
            <ArrowLink href="/work" label="Work">
              See client work
            </ArrowLink>
          </div>
        </Block>

        <Reveal
          as="section"
          className="flex flex-col gap-8 border-t border-edge-subtle py-12 md:py-16"
        >
          <div className="flex flex-col gap-4">
            <h2 className="type-section font-display text-content-primary">Our own products</h2>
            <p className="type-body max-w-prose text-content-secondary">
              We build and run our own software, so the advice we give clients comes from
              products we look after ourselves.
            </p>
          </div>
          <ul className="grid gap-8 md:grid-cols-3">
            {products.map((product) => (
              <li
                key={product.slug}
                className="type-body flex flex-col gap-1 border-t border-edge-visible pt-3 text-content-secondary"
              >
                <ArrowLink href={getProjectHref(product)} label={product.title}>
                  {product.title}
                </ArrowLink>
                <p>{product.subtitle}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </Container>

      <ContactSection />
      <Footer />
    </main>
  );
}
