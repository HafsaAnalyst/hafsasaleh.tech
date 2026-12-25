// GA4 event helper. GA4 is not installed on the site yet, so this is a no-op
// until a gtag.js snippet (or GTM dataLayer) is added to BaseLayout.
type Params = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window { gtag?: (...args: unknown[]) => void; dataLayer?: unknown[] }
}

export function track(name: string, params: Params = {}) {
  try {
    if (typeof window.gtag === 'function') window.gtag('event', name, params);
    else if (Array.isArray(window.dataLayer)) window.dataLayer.push({ event: name, ...params });
  } catch {
    /* analytics must never break the page */
  }
}

/** Model interactions fire once per control per page view, so slider drags don't flood GA4. */
const seen = new Set<string>();
export function trackModel(model: string, control: string, value?: string | number) {
  const key = `${model}:${control}`;
  if (seen.has(key)) return;
  seen.add(key);
  track('model_interaction', { model, control, value });
}
