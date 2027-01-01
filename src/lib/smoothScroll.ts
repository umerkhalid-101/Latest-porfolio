// The browser scrolls natively: nothing sits between the visitor's hand and the page.
// Same-page links glide through `scroll-behavior: smooth` in index.css.

/** Jump to a position without easing. */
export function scrollToImmediate(target: number | HTMLElement) {
  if (typeof target === 'number') window.scrollTo({ top: target, behavior: 'instant' });
  else target.scrollIntoView({ behavior: 'instant' });
}

/** Wait for an element to mount (e.g. after a route transition), then jump to it. */
export function scrollToIdWhenReady(id: string, timeout = 3000) {
  const start = performance.now();
  const tick = () => {
    const el = document.getElementById(id);
    if (el && el.getBoundingClientRect().height > 0) {
      requestAnimationFrame(() => scrollToImmediate(el));
    } else if (performance.now() - start < timeout) {
      setTimeout(tick, 50);
    }
  };
  tick();
}

/** Glide to a position (used by in-page controls like the timeline scrubber). */
export function scrollToSmooth(top: number) {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.scrollTo({ top, behavior: reduce ? 'instant' : 'smooth' });
}
