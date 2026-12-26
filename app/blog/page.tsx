import type { Metadata } from "next";
import { PageHeader } from "@/app/components/shared/PageHeader";
import { Container } from "@/app/components/shared/SectionHeader";
import { RevealGroup, RevealItem } from "@/app/components/shared/Reveal";
import { BlogCard } from "@/app/components/blog/BlogCard";
import { ContactSection } from "@/app/components/contact/ContactSection";
import { PageBreadcrumb } from "@/app/components/shared/JsonLd";
import { Footer } from "@/app/components/footer/Footer";
import { buildPageMetadata } from "@/app/lib/metadata";
import { getAllPosts } from "@/app/lib/blog";

export const metadata: Metadata = buildPageMetadata({
  title: "Ridox Studio Blog",
  description:
    "Decisions from inside the build. Why RISMS never holds a school's fees, what breaks when AI-built products meet production, and what we learn shipping.",
  path: "/blog",
});

// WordPress mode fetches over the network (see app/lib/blog) — the
// markdown mode only reads the filesystem, but this stays async either way
// so BLOG_SOURCE can switch without touching this page.
export const revalidate = 300;

export default async function BlogIndexPage() {
  const posts = await getAllPosts();

  return (
    <main data-zone="indigo" className="flex w-full flex-col">
      <PageBreadcrumb name="Blog" path="/blog" />
      <PageHeader
        overline="Blog"
        accent="indigo"
        title="Ridox Studio blog"
        lede="Decisions, not adjectives. What we found in the code, and the reasoning behind the calls we made, written down so the next person does not have to relearn it."
      />

      <Container className="gap-12 pb-24">
        {posts.length === 0 ? (
          <p className="type-body text-content-secondary">
            Nothing published yet — the first post is on its way.
          </p>
        ) : (
          <RevealGroup
            as="ul"
            className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
            stagger={0.08}
          >
            {posts.map((post, index) => (
              <RevealItem as="li" key={post.slug}>
                <BlogCard post={post} index={index} priority={index === 0} />
              </RevealItem>
            ))}
          </RevealGroup>
        )}
      </Container>

      <ContactSection />
      <Footer />
    </main>
  );
}
