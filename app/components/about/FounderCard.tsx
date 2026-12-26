import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Logo } from "@/app/components/shared/Logo";
import { FOUNDER, FOUNDER_PORTRAIT, SITE } from "@/app/lib/site";

const LINKS = [
  { label: "LinkedIn", href: FOUNDER.sameAs[1] },
  { label: "GitHub", href: FOUNDER.sameAs[0] },
];

/** Only numbers a reader can check: awadoc.com and crates.io/crates/fli. */
const FACTS = [
  { figure: "6+ years", text: "building software for companies and startups" },
  // An employer, not a client: the wording must never read as studio work.
  {
    figure: "Founding engineer",
    text: "at AwaDoc, an AI health startup with 100,000+ users. A personal role, separate from Ridox Studio",
  },
  { figure: "13,000+", text: "downloads of FLI, an open-source tool for Rust developers" },
];

/**
 * The founder's studio ID card. The portrait stands in front of the logo's own
 * two blocks; the source photo is cut out and composed offline, so this is
 * one ordinary image.
 */
export function FounderCard() {
  return (
    <article className="grid w-full overflow-hidden rounded-2xl border border-edge-visible bg-surface-card md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
      <div className="group relative aspect-[4/5] w-full md:h-full">
        <Image
          src={FOUNDER_PORTRAIT}
          alt={`${FOUNDER.name}, founder and engineer at ${SITE.name}`}
          fill
          sizes="(min-width: 1280px) 500px, (min-width: 768px) 42vw, 100vw"
          className="object-cover"
        />
        {/* 90% dark at the bottom, clearing upwards. Hovering the photo eases the
            whole fade by the same share: 90% becomes 45%. */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-linear-to-t from-surface-void/90 via-surface-void/65 via-45% to-surface-void/10 transition-opacity duration-500 group-hover:opacity-50 motion-reduce:transition-none"
        />
      </div>

      <div className="flex flex-col justify-between gap-10 p-6 md:p-10">
        <div className="flex items-center gap-2 font-body text-sm font-semibold text-content-primary">
          <Logo size={28} />
          {SITE.name}
        </div>

        <div className="flex flex-col gap-4">
          <h3 className="type-section font-display text-content-primary">{FOUNDER.name}</h3>
          <p className="font-body text-base font-semibold text-amber-400">{FOUNDER.jobTitle}</p>
          <p className="type-body max-w-prose text-content-secondary">
            Chibueze builds our own products, RISMS and Cilbup, and client platforms like
            Bolblar. When you write to us, this is who you will be talking to, from the first
            call to the handover.
          </p>
        </div>

        <ul className="grid gap-6 lg:grid-cols-3">
          {FACTS.map((fact) => (
            <li key={fact.figure} className="flex flex-col gap-1 border-t border-edge-visible pt-4">
              <strong className="font-display text-xl font-bold text-content-primary">
                {fact.figure}
              </strong>
              <span className="font-body text-sm leading-relaxed text-content-secondary">
                {fact.text}
              </span>
            </li>
          ))}
        </ul>

        <ul className="flex flex-wrap gap-x-6 border-t border-edge-subtle pt-4">
          {LINKS.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex min-h-11 items-center gap-1.5 font-body text-sm font-semibold text-content-primary transition-colors hover:text-amber-400"
              >
                {link.label}
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
