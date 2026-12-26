import { OG_CONTENT_TYPE, OG_SIZE, renderOgImage } from "@/app/lib/og";

export const alt = "Services | Ridox Studio";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  return renderOgImage({
    overline: "Services",
    title: "Our services",
    subtitle: "Web, mobile, cloud and AI, plus consulting and coaching.",
    cta: "See what we do",
    accent: "indigo",
  });
}
