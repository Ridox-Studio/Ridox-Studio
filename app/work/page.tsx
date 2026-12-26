import type { Metadata } from "next";
import { PageHeader } from "@/app/components/shared/PageHeader";
import { Container } from "@/app/components/shared/SectionHeader";
import { ProjectGallery } from "@/app/components/projects/ProjectGallery";
import { ContactSection } from "@/app/components/contact/ContactSection";
import { PageBreadcrumb } from "@/app/components/shared/JsonLd";
import { Footer } from "@/app/components/footer/Footer";
import { getWorkProjects } from "@/app/data/projects";
import { buildPageMetadata } from "@/app/lib/metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "Our Client Work",
  description:
    "Client projects from Ridox Studio: an AI video platform and a four-sided delivery marketplace, both built from an empty repository. See what we built.",
  path: "/work",
});

export default function WorkPage() {
  const projects = getWorkProjects();

  return (
    <main data-zone="indigo" className="flex w-full flex-col">
      <PageBreadcrumb name="Work" path="/work" />
      <PageHeader
        overline="Client work"
        accent="indigo"
        title="Our client work"
        lede="Software we built for clients, from the first commit to a working product."
      />
      <Container className="pb-24">
        <ProjectGallery projects={projects} />
      </Container>
      <ContactSection />
      <Footer />
    </main>
  );
}
