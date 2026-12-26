import type { Metadata } from "next";
import { Preloader } from "@/app/components/preloader/Preloader";
import { OpeningCanvas } from "@/app/components/opening/OpeningCanvas";
import { VelocityMarquee } from "@/app/components/marquee/VelocityMarquee";
import { ProjectDeck } from "@/app/components/projects/ProjectDeck";
import { HorizontalScroll } from "@/app/components/services/HorizontalScroll";
import { ProcessTimeline } from "@/app/components/process/ProcessTimeline";
import { ContactSection } from "@/app/components/contact/ContactSection";
import { Footer } from "@/app/components/footer/Footer";
import { Container, SectionHeader } from "@/app/components/shared/SectionHeader";
import { RevealGroup, RevealItem } from "@/app/components/shared/Reveal";
import { BlogCard } from "@/app/components/blog/BlogCard";
import { SectionRail } from "@/app/components/shared/SectionRail";
import { Reveal } from "@/app/components/shared/Reveal";
import { ArrowLink } from "@/app/components/shared/ArrowLink";
import { MARQUEE_LINES, PROCESS_STEPS, SERVICES } from "@/app/data/content";
import { getFeatured, getProjectsByCategory, getWorkProjects } from "@/app/data/projects";
import { getAllPosts } from "@/app/lib/blog";
import { buildPageMetadata } from "@/app/lib/metadata";
import { SITE } from "@/app/lib/site";

// The homepage sets its own full title rather than taking the "%s | Ridox
// Studio" template, which would repeat the name. It leads with the phrase
// people actually search for; the brand stays first for branded queries.
export const metadata: Metadata = {
  ...buildPageMetadata({
    title: "Software Development & Engineering Agency",
    description: SITE.description,
    path: "/",
    socialTitle: `${SITE.name} | Software Development & Engineering Agency`,
    socialDescription:
      "A software engineering agency building world-class web, mobile, cloud and AI systems for teams worldwide.",
  }),
  title: { absolute: `${SITE.name} | Software Development & Engineering Agency` },
};

export default async function HomePage() {
  const clientWork = getFeatured(getWorkProjects(), 3);
  const studioWork = getFeatured(getProjectsByCategory("studio"), 3);
  const latestPosts = (await getAllPosts()).slice(0, 3);

  return (
    <main className="flex w-full flex-col">
      <Preloader />
      <OpeningCanvas />

      <VelocityMarquee top={MARQUEE_LINES.first} bottom={MARQUEE_LINES.second} />

      <section data-zone="indigo" className="flex w-full flex-col gap-8 py-8">
        <Container>
          <Reveal>
            <SectionHeader
              overline="Client work"
              accent="indigo"
              title="Our recent client work"
              lede="Fewer projects than a big agency lists, and we can talk you through every one of them line by line."
              action={
                <ArrowLink href="/work" label="Work" accent="indigo">
                  View all work
                </ArrowLink>
              }
            />
          </Reveal>
        </Container>
        <SectionRail
          overline="Client work"
          accent="indigo"
          title="Our recent client work"
          action={
            <ArrowLink href="/work" label="Work" accent="indigo" className="shrink-0">
              All work
            </ArrowLink>
          }
        />
        <Container>
          <ProjectDeck projects={clientWork} />
        </Container>
      </section>

      <VelocityMarquee top={MARQUEE_LINES.second} bottom={MARQUEE_LINES.first} />

      <section data-zone="amber" className="flex w-full flex-col gap-8 py-8">
        <Container>
          <Reveal>
            <SectionHeader
              overline="Our products"
              accent="amber"
              title="Products we build and run ourselves"
              lede="These are ours. Building and running them is how we know what we are selling."
              action={
                <ArrowLink href="/studio" label="Studio">
                  See our products
                </ArrowLink>
              }
            />
          </Reveal>
        </Container>
        <SectionRail
          overline="Our products"
          title="Products we build and run ourselves"
          action={
            <ArrowLink href="/studio" label="Studio" className="shrink-0">
              All products
            </ArrowLink>
          }
        />
        <Container>
          <ProjectDeck projects={studioWork} />
        </Container>
      </section>

      <section data-zone="indigo" className="flex w-full flex-col gap-8 py-14">
        <Container>
          <Reveal>
            <SectionHeader
              overline="Services"
              accent="indigo"
              title="What we can build for you"
              lede="Web, mobile, cloud and AI, plus hands-on help for teams who already have a product."
              action={
                <ArrowLink href="/services" label="Services" accent="indigo">
                  See all services
                </ArrowLink>
              }
            />
          </Reveal>
        </Container>
        <SectionRail
          overline="Services"
          accent="indigo"
          title="What we can build for you"
          action={
            <ArrowLink href="/services" label="Services" accent="indigo" className="shrink-0">
              All services
            </ArrowLink>
          }
        />
        <HorizontalScroll services={SERVICES} />
      </section>

      <section data-zone="amber" className="flex w-full flex-col gap-8 py-14">
        <Container className="gap-8">
          <Reveal>
            <SectionHeader
              overline="How we work"
              accent="amber"
              title="How a project runs"
              lede="Four steps. You keep what we write down at each one, whether or not we continue."
              action={
                <ArrowLink href="/process" label="How we work">
                  See how we work
                </ArrowLink>
              }
            />
          </Reveal>
          <ProcessTimeline steps={PROCESS_STEPS} />
        </Container>
      </section>

      {latestPosts.length > 0 && (
        <section data-zone="indigo" className="flex w-full flex-col gap-8 py-14">
          <Container>
            <Reveal>
              <SectionHeader
                overline="Blog"
                accent="indigo"
                title="From the blog"
                lede="Decisions, not adjectives: what we found in the code, and why we made the calls we did."
                action={
                  <ArrowLink href="/blog" label="Blog" accent="indigo">
                    Read all posts
                  </ArrowLink>
                }
              />
            </Reveal>
          </Container>
          <Container>
            <RevealGroup
              as="ul"
              className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
              stagger={0.08}
            >
              {latestPosts.map((post, index) => (
                <RevealItem as="li" key={post.slug}>
                  <BlogCard post={post} index={index} />
                </RevealItem>
              ))}
            </RevealGroup>
          </Container>
        </section>
      )}

      <ContactSection />
      <Footer />
    </main>
  );
}
