import { OG_CONTENT_TYPE, OG_SIZE, renderOgImage } from "@/app/lib/og";

export const alt = "Blog | Ridox Studio";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  return renderOgImage({
    overline: "Blog",
    title: "Ridox Studio blog",
    subtitle: "Ridox Studio blog",
    cta: "Read the posts",
    accent: "indigo",
  });
}
