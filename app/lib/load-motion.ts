let ready = false;

/** Loads the animation code (see motion-features.ts). Safe to call twice. */
export async function loadMotionFeatures() {
  const { default: features } = await import("@/app/lib/motion-features");
  ready = true;
  return features;
}

/**
 * False until the animation code has arrived. Until then an `m.*` element
 * never animates and never reports that it finished, so nothing the reader
 * is waiting for may depend on one.
 */
export function isMotionReady(): boolean {
  return ready;
}
