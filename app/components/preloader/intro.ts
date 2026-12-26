import { MOTION_MODE_KEY } from "@/app/lib/motion-mode";

/** Session-scoped: the intro plays once per visit, not once per page load. */
export const INTRO_KEY = "ridox:intro-seen";

export function markIntroSeen() {
  try {
    window.sessionStorage.setItem(INTRO_KEY, "1");
  } catch {
    // Storage disabled: the intro simply plays again next time.
  }
}

export function hasSeenIntro(): boolean {
  try {
    return window.sessionStorage.getItem(INTRO_KEY) === "1";
  } catch {
    return false;
  }
}

/**
 * Runs in <head> before first paint, because the intro is CSS and starts with
 * it. Sets what globals.css reads: whether the intro has played, and the
 * reader's own motion choice (MotionModeSync keeps that one current).
 */
export const INTRO_SCRIPT = `try{var d=document.documentElement.dataset,m=localStorage.getItem("${MOTION_MODE_KEY}");if(m)d.motion=m;if(sessionStorage.getItem("${INTRO_KEY}")==="1")d.intro="seen"}catch(e){}`;
