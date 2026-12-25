export type Accent = "amber" | "cyan" | "emerald" | "violet";

const THEME_KEY = "theme";
const ACCENT_KEY = "accent";

/** Runs before first paint: saved choice first, then the system setting, otherwise dark. */
export const THEME_SCRIPT = `(function(){var r=document.documentElement,t,a;try{t=localStorage.getItem("${THEME_KEY}");a=localStorage.getItem("${ACCENT_KEY}")}catch(e){}if(t!=="light"&&t!=="dark")t=matchMedia("(prefers-color-scheme: light)").matches?"light":"dark";r.dataset.theme=t;if(a)r.dataset.accent=a})()`;

function save(key: string, value: string) {
  try {
    localStorage.setItem(key, value);
  } catch {
    // Private browsing can block storage; the choice still applies to this visit.
  }
}

function applyWithTransition(update: () => void) {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduceMotion || !document.startViewTransition) update();
  else document.startViewTransition(update);
}

export function toggleTheme() {
  const root = document.documentElement;
  const next = root.dataset.theme === "light" ? "dark" : "light";
  save(THEME_KEY, next);
  applyWithTransition(() => {
    root.dataset.theme = next;
  });
}

export function setAccent(accent: Accent) {
  save(ACCENT_KEY, accent);
  applyWithTransition(() => {
    document.documentElement.dataset.accent = accent;
  });
}
