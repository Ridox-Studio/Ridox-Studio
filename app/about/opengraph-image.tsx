import { OG_CONTENT_TYPE, OG_SIZE, renderOgImage } from "@/app/lib/og";

export const alt = "About | Ridox Studio";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  return renderOgImage({
    overline: "About us",
    title: "About Ridox Studio",
    subtitle: "A small software studio in Nigeria, building for clients and for ourselves.",
    cta: "Meet the studio",
    accent: "amber",
  });
}
