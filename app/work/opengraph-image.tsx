import { OG_CONTENT_TYPE, OG_SIZE, renderOgImage } from "@/app/lib/og";

export const alt = "Client work | Ridox Studio";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  return renderOgImage({
    overline: "Client work",
    title: "Our client work",
    subtitle: "Projects we built, and teams we advised.",
    cta: "Read the case studies",
    accent: "indigo",
  });
}
