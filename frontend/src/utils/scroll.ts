const easeInOut = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);
const INTERRUPTS = ["wheel", "touchstart", "pointerdown", "keydown"] as const;

let stopCurrent = () => {};

/** Glides to an element, or to the top of the page. The visitor can take over at any moment. */
export function glideTo(target: HTMLElement | null) {
  stopCurrent();

  const getTop = () => {
    if (!target) return 0;
    const headerSpace = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
    const end = document.documentElement.scrollHeight - window.innerHeight;
    return Math.min(end, target.getBoundingClientRect().top + window.scrollY - headerSpace);
  };

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    window.scrollTo({ top: getTop(), behavior: "instant" });
    return;
  }

  const start = window.scrollY;
  const duration = Math.min(1300, 550 + Math.abs(getTop() - start) * 0.14);
  const startTime = performance.now();
  let frame = 0;

  const stop = () => {
    cancelAnimationFrame(frame);
    INTERRUPTS.forEach((name) => window.removeEventListener(name, stop));
  };
  const step = (now: number) => {
    const progress = Math.min(1, Math.max(0, (now - startTime) / duration));
    // The destination is measured on every frame, so late layout changes cannot cause a miss.
    window.scrollTo({ top: start + (getTop() - start) * easeInOut(progress), behavior: "instant" });
    if (progress < 1) frame = requestAnimationFrame(step);
    else stop();
  };

  stopCurrent = stop;
  INTERRUPTS.forEach((name) => window.addEventListener(name, stop, { passive: true }));
  frame = requestAnimationFrame(step);
}
