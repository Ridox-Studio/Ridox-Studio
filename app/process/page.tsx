import type { Metadata } from "next";
import { PageHeader } from "@/app/components/shared/PageHeader";
import { Container } from "@/app/components/shared/SectionHeader";
import { ProcessTimeline } from "@/app/components/process/ProcessTimeline";
import { ArrowLink } from "@/app/components/shared/ArrowLink";
import { SectionHeader } from "@/app/components/shared/SectionHeader";
import { Reveal } from "@/app/components/shared/Reveal";
import { ContactSection } from "@/app/components/contact/ContactSection";
import { PageBreadcrumb } from "@/app/components/shared/JsonLd";
import { Footer } from "@/app/components/footer/Footer";
import { PROCESS_STEPS } from "@/app/data/content";
import { buildPageMetadata } from "@/app/lib/metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "How We Work",
  description:
    "How a project with Ridox Studio runs: discovery, planning, build and handover. The same four steps for a live product or just an idea.",
  path: "/process",
});

export default function ProcessPage() {
  return (
    <main className="flex w-full flex-col">
      <PageBreadcrumb name="How we work" path="/process" />
      <PageHeader
        overline="How we work"
        accent="amber"
        title="How we work"
        lede="No engagement starts with a proposal. It starts with understanding where you are — a live product, a prototype, or an idea — and telling you in writing what we found and what we would do, whether or not you hire us."
      />

      <section data-zone="amber" className="flex w-full flex-col pb-24">
        <Container>
          <ProcessTimeline steps={PROCESS_STEPS} />
        </Container>
      </section>

      <section
        data-zone="indigo"
        className="flex w-full flex-col border-t border-edge-subtle py-14 md:py-20"
      >
        <Container>
          <Reveal>
            <SectionHeader
              overline="Services"
              accent="indigo"
              title="What we can build with you"
              lede="The same four steps apply whether we are building an app, setting up your infrastructure or reviewing what you already have."
              action={
                <ArrowLink href="/services" label="Services" accent="indigo">
                  See our services
                </ArrowLink>
              }
            />
          </Reveal>
        </Container>
      </section>

      <ContactSection />
      <Footer />
    </main>
  );
}
