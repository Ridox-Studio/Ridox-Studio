import { Container } from "@/app/components/shared/SectionHeader";
import { Logo } from "@/app/components/shared/Logo";
import { MotionToggle } from "@/app/components/shared/MotionToggle";
import { FOOTER_ITEMS, NAV_ITEMS, SITE } from "@/app/lib/site";
import { TransitionLink } from "@/app/components/transitions/TransitionLink";

const SOCIAL_LABELS: Record<keyof typeof SITE.social, string> = {
  x: "X",
  instagram: "Instagram",
  linkedin: "LinkedIn",
  github: "GitHub",
};

const linkClass =
  "inline-flex min-h-11 items-center font-body text-sm text-content-secondary transition-colors";

export function Footer() {
  return (
    <footer className="w-full border-t border-edge-subtle py-12">
      <Container className="gap-8">
        <div className="flex flex-col gap-8 md:flex-row md:justify-between">
          <div className="flex h-11 items-center gap-3">
            <Logo size={28} title={`${SITE.name} logo`} />
            <span className="font-display text-sm font-bold tracking-tight text-content-primary">
              {SITE.name}
            </span>
          </div>

          <div className="flex flex-col gap-2 md:items-end">
            <nav aria-label="Footer navigation">
              <ul className="flex flex-wrap gap-x-6 md:justify-end">
                {[...NAV_ITEMS, ...FOOTER_ITEMS].map((item) => (
                  <li key={item.href}>
                    <TransitionLink
                      href={item.href}
                      label={item.label}
                      className={`${linkClass} hover:text-amber-400`}
                    >
                      {item.label}
                    </TransitionLink>
                  </li>
                ))}
              </ul>
            </nav>

            <ul className="flex flex-wrap gap-x-6 md:justify-end">
              {Object.entries(SITE.social).map(([name, url]) => (
                <li key={name}>
                  <a
                    href={url}
                    target="_blank"
                    rel="noreferrer noopener"
                    className={`${linkClass} hover:text-indigo-200`}
                  >
                    {SOCIAL_LABELS[name as keyof typeof SITE.social]}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-6 border-t border-edge-subtle pt-6 md:flex-row md:items-end md:justify-between">
          <p className="font-body text-xs text-content-tertiary">
            © {new Date().getFullYear()} {SITE.name}. {SITE.tagline}.
          </p>
          <MotionToggle />
        </div>
      </Container>
    </footer>
  );
}
