// Tiny SVG chart toolkit shared by every model. No dependencies.

export const NS = 'http://www.w3.org/2000/svg';
export const reduceMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

type Attrs = Record<string, string | number | undefined | null>;
export function el<K extends keyof SVGElementTagNameMap>(tag: K, attrs: Attrs = {}, parent?: Element): SVGElementTagNameMap[K] {
  const n = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(attrs)) if (v !== undefined && v !== null) n.setAttribute(k, String(v));
  if (parent) parent.appendChild(n);
  return n;
}

export function svgRoot(container: Element, w: number, h: number, label: string) {
  container.querySelector('svg')?.remove();
  const s = el('svg', { viewBox: `0 0 ${w} ${h}`, width: '100%', role: 'img', 'aria-label': label, preserveAspectRatio: 'xMidYMid meet' });
  container.prepend(s);
  return s;
}

export const scale = (d0: number, d1: number, r0: number, r1: number) => (v: number) =>
  d1 === d0 ? r0 : r0 + ((v - d0) / (d1 - d0)) * (r1 - r0);

export function niceMax(v: number) {
  if (v <= 0) return 1;
  const p = Math.pow(10, Math.floor(Math.log10(v)));
  const m = v / p;
  const n = m <= 1 ? 1 : m <= 2 ? 2 : m <= 2.5 ? 2.5 : m <= 5 ? 5 : 10;
  return n * p;
}

export const usd = (v: number, digits = 0) =>
  'US$' + v.toLocaleString('en-US', { maximumFractionDigits: digits, minimumFractionDigits: digits });
export const usdShort = (v: number) => {
  const a = Math.abs(v);
  const s = a >= 1e6 ? (a / 1e6).toFixed(a >= 1e7 ? 0 : 1) + 'M' : a >= 1e3 ? (a / 1e3).toFixed(a >= 1e5 ? 0 : 1).replace(/\.0$/, '') + 'k' : Math.round(a).toString();
  return (v < 0 ? '−' : '') + '$' + s;
};
export const pct = (v: number, digits = 0) => (v * 100).toFixed(digits) + '%';
export const int = (v: number) => Math.round(v).toLocaleString('en-US');

/** Deterministic PRNG so sample data is identical on every visit. */
export function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
export const pick = <T,>(r: () => number, items: T[], weights: number[]) => {
  const total = weights.reduce((a, b) => a + b, 0);
  let x = r() * total;
  for (let i = 0; i < items.length; i++) { x -= weights[i]; if (x <= 0) return items[i]; }
  return items[items.length - 1];
};

/** Hover/focus tooltip positioned inside a .viz container. */
export function tooltip(container: HTMLElement) {
  let tip = container.querySelector<HTMLDivElement>(':scope > .viz-tip');
  if (!tip) {
    tip = document.createElement('div');
    tip.className = 'viz-tip';
    tip.setAttribute('role', 'status');
    container.appendChild(tip);
  }
  const t = tip;
  return {
    show(html: string, evt: { clientX: number; clientY: number } | Element) {
      t.innerHTML = html;
      t.classList.add('on');
      const box = container.getBoundingClientRect();
      let x: number, y: number;
      if (evt instanceof Element) {
        const r = evt.getBoundingClientRect();
        x = r.left + r.width / 2 - box.left;
        y = r.top - box.top;
      } else {
        x = evt.clientX - box.left;
        y = evt.clientY - box.top;
      }
      const w = t.offsetWidth, h = t.offsetHeight;
      t.style.left = Math.max(4, Math.min(box.width - w - 4, x - w / 2)) + 'px';
      t.style.top = Math.max(-h, y - h - 12) + 'px';
    },
    hide() { t.classList.remove('on'); },
  };
}

/** Wire hover, focus and tap on a mark to a tooltip. */
export function bindTip(mark: SVGElement, tip: ReturnType<typeof tooltip>, html: () => string, label?: string) {
  mark.setAttribute('tabindex', '0');
  if (label) { if (!mark.hasAttribute('role')) mark.setAttribute('role', 'img'); mark.setAttribute('aria-label', label); }
  mark.addEventListener('pointermove', (e) => tip.show(html(), e));
  mark.addEventListener('pointerleave', () => tip.hide());
  mark.addEventListener('focus', () => tip.show(html(), mark));
  mark.addEventListener('blur', () => tip.hide());
}

/** Fill a <details> data table. */
export function fillTable(details: Element | null, head: string[], rows: (string | number)[][]) {
  if (!details) return;
  const table = details.querySelector('table') ?? details.appendChild(document.createElement('table'));
  table.innerHTML =
    '<thead><tr>' + head.map((h) => `<th scope="col">${h}</th>`).join('') + '</tr></thead><tbody>' +
    rows.map((r) => '<tr>' + r.map((c, i) => (i === 0 ? `<th scope="row">${c}</th>` : `<td>${c}</td>`)).join('') + '</tr>').join('') +
    '</tbody>';
}

/** Run once when the element first scrolls near the viewport. */
export function whenVisible(node: Element, cb: () => void, rootMargin = '300px') {
  if (!('IntersectionObserver' in window)) return cb();
  const io = new IntersectionObserver((entries) => {
    if (entries.some((e) => e.isIntersecting)) { io.disconnect(); cb(); }
  }, { rootMargin });
  io.observe(node);
}

/** Tween a number over `ms`, calling `step` each frame; instant under reduced motion. */
export function tween(from: number, to: number, ms: number, step: (v: number) => void) {
  if (reduceMotion() || ms <= 0) return step(to);
  const t0 = performance.now();
  const f = (now: number) => {
    const p = Math.min(1, (now - t0) / ms);
    step(from + (to - from) * (1 - Math.pow(1 - p, 3)));
    if (p < 1) requestAnimationFrame(f);
  };
  requestAnimationFrame(f);
}

/** Redraw on resize (debounced) and on theme change. */
export function onRedraw(cb: () => void) {
  let t = 0;
  const run = () => { clearTimeout(t); t = window.setTimeout(cb, 120); };
  window.addEventListener('resize', run);
  window.addEventListener('themechange', run);
}

/** Round axis: a nice step (1, 2, 2.5, 5 × 10^k) and a max that is a whole number of steps. */
export function niceTicks(dataMax: number, target = 4) {
  const raw = Math.max(dataMax, 1e-9) / target;
  const p = Math.pow(10, Math.floor(Math.log10(raw)));
  const m = raw / p;
  const step = (m <= 1 ? 1 : m <= 2 ? 2 : m <= 2.5 ? 2.5 : m <= 5 ? 5 : 10) * p;
  const max = Math.max(step, Math.ceil(dataMax / step) * step);
  const ticks: number[] = [];
  for (let v = 0; v <= max + step / 2; v += step) ticks.push(v);
  return { max, step, ticks };
}
