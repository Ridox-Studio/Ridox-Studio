import { OG_CONTENT_TYPE, OG_SIZE, renderOgImage } from "@/app/lib/og";

export const alt = "How we work | Ridox Studio";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  return renderOgImage({
    overline: "How we work",
    title: "How we work",
    subtitle: "Discovery, planning, build and handover.",
    cta: "See how we work",
  });
}
