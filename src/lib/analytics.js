/**
 * Privacy-friendly analytics (spec item 17).
 *
 * Plausible is loaded deferred from `index.html`, and only when
 * VITE_PLAUSIBLE_DOMAIN is set, so the site ships zero tracking by default and
 * no build change is needed to switch it on. Every call here is a no-op until
 * then, which keeps the call sites free of conditionals.
 *
 * Because this is a single page, the interactions that matter are events
 * rather than page views.
 */
export function track(event, props) {
  if (typeof window === "undefined") return;
  try {
    window.plausible?.(event, props ? { props } : undefined);
    window.dataLayer?.push({ event, ...props });
  } catch {
    // Analytics must never break an interaction.
  }
}

export const events = {
  bookCall: "Book Call",
  resume: "Resume Download",
  introVideo: "Intro Video Open",
  caseStudy: "Case Study Open",
  contactSubmit: "Contact Form Submit",
};
