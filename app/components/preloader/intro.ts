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

/** Runs in <head> before first paint; globals.css hides the overlay on it. */
export const INTRO_SCRIPT = `try{if(sessionStorage.getItem("${INTRO_KEY}")==="1")document.documentElement.dataset.intro="seen"}catch(e){}`;
