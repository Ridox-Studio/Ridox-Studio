import clsx from "clsx";
import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import { TransitionLink } from "@/app/components/transitions/TransitionLink";

/** The standard "go deeper" text link. Set in Inter so it reads at a glance. */
export function ArrowLink({
  href,
  label,
  accent = "amber",
  className,
  children,
}: {
  href: string;
  /** Door label shown during the page transition. */
  label: string;
  accent?: "amber" | "indigo";
  className?: string;
  children: ReactNode;
}) {
  return (
    <TransitionLink
      href={href}
      label={label}
      className={clsx(
        "inline-flex min-h-11 w-fit items-center gap-1.5 font-body text-sm font-semibold transition-colors",
        accent === "amber"
          ? "text-amber-400 hover:text-amber-300"
          : "text-indigo-200 hover:text-indigo-100",
        className,
      )}
    >
      {children}
      <ArrowUpRight size={16} aria-hidden="true" />
    </TransitionLink>
  );
}
