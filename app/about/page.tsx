import type { Metadata } from "next";
import type { ReactNode } from "react";
import { PageHeader } from "@/app/components/shared/PageHeader";
import { Container } from "@/app/components/shared/SectionHeader";
import { Reveal } from "@/app/components/shared/Reveal";
import { ArrowLink } from "@/app/components/shared/ArrowLink";
import { JsonLd, PageBreadcrumb } from "@/app/components/shared/JsonLd";
import { ContactSection } from "@/app/components/contact/ContactSection";
import { Footer } from "@/app/components/footer/Footer";
import { getProjectHref, getProjectsByCategory } from "@/app/data/projects";
import { buildPageMetadata } from "@/app/lib/metadata";
import { FOUNDER, SCHEMA_IDS, SITE } from "@/app/lib/site";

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
            happens as a pair: one thing oxidises while the other reduces, and neither half
            happens alone. We wanted the studio to work the same way, with design and
            engineering done together by the same people instead of passed between two
            departments.
          </p>
          <p>
            Our first commit is dated March 2022. The studio then sat quiet for four years and
            restarted in 2026. We would rather tell you that than pretend it has been running
            nonstop.
          </p>
        </Block>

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

        <Block title="Our own products">
          <p>
            We build and run our own software, so the advice we give clients comes from products
            we look after ourselves.
          </p>
          <ul className="flex flex-col">
            {products.map((product) => (
              <li
                key={product.slug}
                className="flex flex-col gap-1 border-t border-edge-subtle py-4"
              >
                <ArrowLink href={getProjectHref(product)} label={product.title}>
                  {product.title}
                </ArrowLink>
                <p>{product.subtitle}</p>
              </li>
            ))}
          </ul>
        </Block>

        <Block title="The team">
          <p>
            Ridox Studio was founded by{" "}
            <a
              href={FOUNDER.url}
              target="_blank"
              rel="noreferrer noopener"
              className="font-semibold text-content-primary underline decoration-amber-400 underline-offset-4 transition-colors hover:text-amber-400"
            >
              {FOUNDER.name}
            </a>
            . We are small on purpose: the people who scope your project are the same people who
            write the code and answer when something breaks.
          </p>
          <p>
            We are not going to list headcounts or job titles we do not have. If you want to know
            exactly who you would be working with, ask us.
          </p>
          <ArrowLink href="/process" label="How we work">
            See how we work
          </ArrowLink>
        </Block>
      </Container>

      <ContactSection />
      <Footer />
    </main>
  );
}
