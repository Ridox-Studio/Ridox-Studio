import { OG_CONTENT_TYPE, OG_SIZE, renderOgImage } from "@/app/lib/og";

export const alt = "Products | Ridox Studio";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  return renderOgImage({
    overline: "Products",
    title: "Our products",
    subtitle: "RISMS, Cilbup and Resurgee. Built in-house.",
    cta: "Explore the tools",
  });
}
