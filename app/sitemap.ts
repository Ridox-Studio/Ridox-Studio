import type { MetadataRoute } from "next";
import { getAllProjects, getProjectHref } from "@/app/data/projects";
import { getAllPosts } from "@/app/lib/blog";
import { SITE } from "@/app/lib/site";

/**
 * When each page's content last really changed. Update the date when you edit
 * the page. Google stops trusting <lastmod> on a site where every page claims
 * to have changed at every deploy, which is what `new Date()` did here.
 */
const PAGES: { path: string; updated: string }[] = [
  { path: "", updated: "2026-12-26" },
  { path: "/services", updated: "2026-12-26" },
  { path: "/work", updated: "2026-12-26" },
  { path: "/studio", updated: "2026-12-26" },
  { path: "/about", updated: "2026-12-26" },
  { path: "/process", updated: "2026-12-26" },
  { path: "/contact", updated: "2026-12-26" },
  { path: "/privacy", updated: "2026-09-02" },
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getAllPosts();
  const postDate = (post: (typeof posts)[number]) => post.updated ?? post.date;
  const latestPost = posts.map(postDate).sort().at(-1);

  return [
    ...PAGES.map(({ path, updated }) => ({
      url: `${SITE.url}${path}`,
      lastModified: updated,
    })),
    { url: `${SITE.url}/blog`, ...(latestPost && { lastModified: latestPost }) },
    // Projects carry no edit date, and no date is better than a made-up one.
    ...getAllProjects().map((project) => ({
      url: `${SITE.url}${getProjectHref(project)}`,
    })),
    ...posts.map((post) => ({
      url: `${SITE.url}/blog/${post.slug}`,
      lastModified: postDate(post),
    })),
  ];
}
