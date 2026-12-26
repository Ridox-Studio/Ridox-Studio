"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { markIntroSeen } from "@/app/components/preloader/intro";

/**
 * Landing anywhere but the homepage counts as having seen the intro, so
 * clicking through to Home later plays the doors, not the opening again.
 */
export function IntroGate() {
  const pathname = usePathname();

  useEffect(() => {
    if (pathname !== "/") markIntroSeen();
  }, [pathname]);

  return null;
}
