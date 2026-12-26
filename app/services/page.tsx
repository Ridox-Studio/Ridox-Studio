import type { Metadata } from "next";
import clsx from "clsx";
import { PageHeader } from "@/app/components/shared/PageHeader";
import { Container, SectionHeader } from "@/app/components/shared/SectionHeader";
import { Reveal } from "@/app/components/shared/Reveal";
import { ArrowLink } from "@/app/components/shared/ArrowLink";
import { JsonLd, PageBreadcrumb } from "@/app/components/shared/JsonLd";
import { ContactSection } from "@/app/components/contact/ContactSection";
import { Footer } from "@/app/components/footer/Footer";
import { PROCESS_STEPS, SERVICES, type Service } from "@/app/data/content";
import { getProjectBySlug, getProjectHref } from "@/app/data/projects";
import { buildPageMetadata } from "@/app/lib/metadata";
import { SCHEMA_IDS, SITE } from "@/app/lib/site";

export const metadata: Metadata = buildPageMetadata({
  title: "Software Development Services",
  description:
    "Web apps, mobile apps, cloud infrastructure, AI features and technical consulting from Ridox Studio. See what each service covers and when it fits.",
  path: "/services",
});

const servicesSchema = {
  "@context": "https://schema.org",
  "@graph": SERVICES.map((service) => ({
    "@type": "Service",
    "@id": `${SITE.url}/services#${service.id}`,
    name: service.title,
    description: service.summary,
    url: `${SITE.url}/services#${service.id}`,
    provider: { "@id": SCHEMA_IDS.organization },
    areaServed: "Worldwide",
  })),
};

function ServiceRow({ service }: { service: Service }) {
  const amber = service.accent === "amber";
  const related = service.relatedSlugs.flatMap((slug) => getProjectBySlug(slug) ?? []);

  return (
    <section
      id={service.id}
      data-zone={service.accent}
      aria-labelledby={`${service.id}-title`}
      className="flex w-full flex-col border-t border-edge-subtle py-14 md:py-20"
    >
      <Container>
        <Reveal className="flex flex-col gap-10 lg:flex-row lg:gap-20">
          <div className="flex flex-1 flex-col gap-5">
            <span
              aria-hidden="true"
              className={clsx(
                "font-mono text-4xl font-medium",
                amber ? "text-amber-400/50" : "text-indigo-200/50",
              )}
            >
              {service.index}
            </span>
            <h2
              id={`${service.id}-title`}
              className="type-section font-display text-content-primary"
            >
              {service.title}
            </h2>
            <p className="type-body max-w-prose text-content-secondary">{service.summary}</p>
          </div>

          <div className="flex flex-1 flex-col gap-8">
            <div className="flex flex-col gap-2">
              <h3 className="font-body text-sm font-semibold text-content-tertiary">
                A good fit when
              </h3>
              <p className="type-body max-w-prose text-content-primary">{service.goodFit}</p>
            </div>

            <div className="flex flex-col gap-3">
              <h3 className="font-body text-sm font-semibold text-content-tertiary">
                What it covers
              </h3>
              <ul className="flex flex-col gap-3">
                {service.capabilities.map((capability) => (
                  <li key={capability} className="flex items-baseline gap-3">
                    <span
                      aria-hidden="true"
                      className={clsx(
                        "size-1.5 shrink-0 translate-y-[-0.15em] rounded-full",
                        amber ? "bg-amber-400" : "bg-indigo-300",
                      )}
                    />
                    <span className="type-body text-content-primary">{capability}</span>
                  </li>
                ))}
              </ul>
            </div>

            {related.length > 0 && (
              <div className="flex flex-col gap-1">
                <h3 className="font-body text-sm font-semibold text-content-tertiary">
                  Where we have done it
                </h3>
                <ul className="flex flex-wrap gap-x-6">
                  {related.map((project) => (
                    <li key={project.slug}>
                      <ArrowLink
                        href={getProjectHref(project)}
                        label={project.title}
                        accent={service.accent}
                      >
                        {project.title}
                      </ArrowLink>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

export default function ServicesPage() {
  return (
    <main className="flex w-full flex-col">
      <JsonLd data={servicesSchema} />
      <PageBreadcrumb name="Services" path="/services" />

      <PageHeader
        overline="Services"
        accent="indigo"
        title="Our services"
        lede="We design, build and run software: web apps, mobile apps, cloud infrastructure and AI features. If you already have a product, we can also review it, fix what is breaking, or help your team take it further."
      />

      {SERVICES.map((service) => (
        <ServiceRow key={service.id} service={service} />
      ))}

      <section
        data-zone="amber"
        className="flex w-full flex-col border-t border-edge-subtle py-14 md:py-20"
      >
        <Container className="gap-10">
          <Reveal>
            <SectionHeader
              overline="How we work"
              accent="amber"
              title="Every service runs the same way"
              lede="Four steps, and you keep what we write down at each one."
              action={
                <ArrowLink href="/process" label="How we work">
                  See how we work
                </ArrowLink>
              }
            />
          </Reveal>
          <Reveal>
            <ol className="grid grid-cols-1 gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
              {PROCESS_STEPS.map((step) => (
                <li
                  key={step.index}
                  className="flex flex-col gap-3 border-t border-edge-visible pt-5"
                >
                  <h3 className="type-card font-display text-content-primary">{step.title}</h3>
                  <p className="type-body text-content-secondary">{step.summary}</p>
                </li>
              ))}
            </ol>
          </Reveal>
        </Container>
      </section>

      <ContactSection />
      <Footer />
    </main>
  );
}
