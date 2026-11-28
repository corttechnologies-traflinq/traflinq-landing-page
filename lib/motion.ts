/**
 * The site's motion language (Traflinq design system).
 *
 * - One signature moment: the hero (night map + rotating line). Everything else stays quiet.
 * - Sections reveal once, quickly, from an already-visible state: never invisible at rest.
 * - Motion that explains something (bars growing, routes drawing) may take a little longer.
 * - One easing curve everywhere. Reduced motion is honoured globally (MotionConfig reducedMotion="user").
 */

/** Quick-settling ease-out used for every transition on the site. */
export const EASE = [0.22, 1, 0.36, 1] as const

/** Section entrance: starts readable (40% opacity, 14px low) and settles in 600ms, once. */
export const reveal = {
  /** Lets the reduced-motion rule in globals.css show these at full strength immediately. */
  "data-reveal": true,
  initial: { opacity: 0.4, y: 14 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.6, ease: EASE },
} as const

/** Explanatory motion (charts, route lines): 0.6s, optional short delay. */
export const explain = (delay = 0) => ({ duration: 0.6, ease: EASE, delay })

/** Content under a heading: the same reveal, 150ms behind, so the heading always lands first. */
export const revealAfterHeading = {
  ...reveal,
  transition: { ...reveal.transition, delay: 0.15 },
} as const
