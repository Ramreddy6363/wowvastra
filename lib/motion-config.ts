/**
 * Single switch for the motion items marked "(addition)" in the motion brief
 * (they are not on the reference site). Set to false to remove them all; no other code changes needed.
 */
export const MOTION_ADDITIONS = true;

export const motion = {
  scrollReveal: MOTION_ADDITIONS,
  /** Off: React <ViewTransition> also animates Suspense reveals, which blanked the hero on first load. */
  routeTransitions: false,
  stickyHeaderCollapse: MOTION_ADDITIONS,
  wishlistPulse: MOTION_ADDITIONS,
  addToBagSuccess: MOTION_ADDITIONS,
  imageFade: MOTION_ADDITIONS,
  skeletonPulse: MOTION_ADDITIONS,
  searchPanelDrop: MOTION_ADDITIONS,
} as const;
