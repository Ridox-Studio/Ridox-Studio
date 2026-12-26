import type { Metadata } from "next";
import { PageHeader } from "@/app/components/shared/PageHeader";
import { Container } from "@/app/components/shared/SectionHeader";
import { ProjectGallery } from "@/app/components/projects/ProjectGallery";
import { ContactSection } from "@/app/components/contact/ContactSection";
import { PageBreadcrumb } from "@/app/components/shared/JsonLd";
import { Footer } from "@/app/components/footer/Footer";
import { getProjectsByCategory } from "@/app/data/projects";
import { buildPageMetadata } from "@/app/lib/metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "Our Products",
  description:
    "Software built by Ridox Studio: RISMS for Nigerian schools, Cilbup for creators who want messages and tips, and Resurgee for Google Tasks and Calendar.",
  path: "/studio",
});

export default function StudioPage() {
  const projects = getProjectsByCategory("studio");

  return (
    <main data-zone="amber" className="flex w-full flex-col">
      <PageBreadcrumb name="Products" path="/studio" />
      <PageHeader
        overline="Products"
        accent="amber"
        title="Our products"
        lede="We build and run our own software. It is how we test our process before we sell it to anyone: the same architecture, the same standards, our own money."
      />
      <Container className="pb-24">
        <ProjectGallery projects={projects} />
      </Container>
      <ContactSection />
      <Footer />
    </main>
  );
}
