import { el, svgRoot, scale, usd, int, pct, tooltip, bindTip, fillTable, onRedraw, reduceMotion } from '../viz';
import { trackModel } from '../track';

/** Recovered revenue = bookings × (target − current show rate) × close rate × client value. */
export function recovered(bookings: number, current: number, target: number, close: number, value: number) {
  return bookings * Math.max(0, target - current) * close * value;
}

// Sample data: show rate by days between booking and appointment, before and
// after the confirmation + reminder + same-day follow-up workflow.
export const GAP = [
  { label: 'Same day', before: 0.88, after: 0.91 },
  { label: '1–2 days', before: 0.79, after: 0.86 },
  { label: '3–5 days', before: 0.68, after: 0.81 },
  { label: '6–9 days', before: 0.57, after: 0.76 },
  { label: '10+ days', before: 0.46, after: 0.69 },
];

export function mount(root: HTMLElement) {
  const q = <T extends Element>(s: string) => root.querySelector(s) as T;
  const inputs = [...root.querySelectorAll<HTMLInputElement>('input[type="range"]')];
  const val = (n: string) => +(q<HTMLInputElement>(`[name="${n}"]`).value);

  const render = () => {
    const b = val('bookings'), cur = val('current') / 100, tgt = val('target') / 100, close = val('close') / 100, v = val('value');
    q<HTMLOutputElement>('[data-out="bookings"]').value = int(b);
    q<HTMLOutputElement>('[data-out="current"]').value = pct(cur);
    q<HTMLOutputElement>('[data-out="target"]').value = pct(tgt);
    q<HTMLOutputElement>('[data-out="close"]').value = pct(close);
    q<HTMLOutputElement>('[data-out="value"]').value = usd(v);
    const rec = recovered(b, cur, tgt, close, v);
    const extraShows = b * Math.max(0, tgt - cur);
    q('.sr-result').innerHTML = tgt <= cur
      ? `<p class="insight">Set the target show rate above the current one to see what closing the gap is worth.</p>`
      : `<p class="sr-big">${usd(rec)}<span>a month, estimated</span></p>
         <p class="sr-formula num">${int(b)} bookings × (${pct(tgt)} − ${pct(cur)}) × ${pct(close)} close rate × ${usd(v)} = <b>${usd(rec)}</b></p>
         <p class="muted small">That is about ${int(extraShows)} more attended consultations and ${(extraShows * close).toFixed(1)} more paying clients a month, from the same bookings and the same ad spend. An estimate, not a promise.</p>`;
    drawFunnel(b, cur, tgt, close);
  };

  function drawFunnel(b: number, cur: number, tgt: number, close: number) {
    const box = q<HTMLElement>('[data-chart="funnel"]');
    const W = Math.max(300, box.clientWidth), rowH = 30, groupH = rowH * 2 + 18, H = groupH * 3;
    let svg = box.querySelector('svg') as SVGSVGElement | null;
    if (!svg || svg.getAttribute('data-w') !== String(W)) { svg = svgRoot(box, W, H, 'Funnel before and after: booked, attended, paid'); svg.setAttribute('data-w', String(W)); }
    const tip = tooltip(box);
    const labelW = W < 420 ? 76 : 96, valW = 92;
    const x = scale(0, b, 0, W - labelW - valW);
    const stages = [
      { k: 'Booked', now: b, then: b },
      { k: 'Attended', now: b * cur, then: b * tgt },
      { k: 'Paid', now: b * cur * close, then: b * tgt * close },
    ];
    stages.forEach((s, i) => {
      let g = svg!.querySelector<SVGGElement>(`g[data-i="${i}"]`);
      if (!g) {
        g = el('g', { 'data-i': i, transform: `translate(0,${i * groupH})` }, svg!);
        el('text', { x: 0, y: rowH - 6, class: 'lbl' }, g).textContent = s.k;
        ['now', 'then'].forEach((k, j) => {
          const r = el('rect', { x: labelW, y: j * rowH + 4, height: rowH - 8, rx: 4, width: 0, class: (j ? 'f-accent' : 'f-spend') + ' bar-' + k }, g!);
          const gg = g!;
          bindTip(r, tip, () => gg.dataset['tip' + j] ?? '');
          el('text', { y: j * rowH + rowH / 2 + 4, class: 'val val-' + k }, g!);
        });
      }
      ['now', 'then'].forEach((k, j) => {
        const v = k === 'now' ? s.now : s.then;
        const r = g!.querySelector(`.bar-${k}`) as SVGRectElement;
        r.style.transition = reduceMotion() ? '' : 'width .5s ease';
        const w = Math.max(2, x(v));
        r.setAttribute('width', String(w));
        r.setAttribute('role', 'img');
        r.setAttribute('aria-label', `${s.k}, ${j ? 'target' : 'today'}: ${v.toFixed(1)}`);
        g!.dataset['tip' + j] = `<b>${s.k}, ${j ? 'at target show rate' : 'today'}</b><br>${v.toFixed(1)} a month`;
        const t = g!.querySelector(`.val-${k}`) as SVGTextElement;
        t.setAttribute('x', String(labelW + w + 8));
        t.textContent = `${v >= 100 ? int(v) : v.toFixed(1)} ${j ? 'target' : 'today'}`;
      });
    });
    q('[data-summary="funnel"]').textContent =
      `Today ${int(b * cur)} of ${int(b)} bookings attend and ${(b * cur * close).toFixed(1)} pay. At ${pct(tgt)} show rate, ${int(b * tgt)} attend and ${(b * tgt * close).toFixed(1)} pay.`;
    fillTable(q('[data-table="funnel"]'), ['Stage', 'Today', 'At target'], stages.map((s) => [s.k, s.now.toFixed(1), s.then.toFixed(1)]));
  }

  function drawGap() {
    const after = q<HTMLInputElement>('[name="gap-after"]').checked;
    const box = q<HTMLElement>('[data-chart="gap"]');
    const W = Math.max(300, box.clientWidth), narrow = W < 460, H = narrow ? 252 : 240, m = { l: 40, r: 8, t: 22, b: narrow ? 42 : 30 };
    let svg = box.querySelector('svg') as SVGSVGElement | null;
    const tip = tooltip(box);
    const bw = (W - m.l - m.r) / GAP.length;
    const y = scale(0, 1, H - m.b, m.t);
    if (!svg || svg.getAttribute('data-w') !== String(W)) {
      svg = svgRoot(box, W, H, 'Show rate by days between booking and appointment');
      svg.setAttribute('data-w', String(W));
      const grid = el('g', { class: 'grid' }, svg);
      [0, 0.25, 0.5, 0.75, 1].forEach((v) => {
        el('line', { x1: m.l, x2: W - m.r, y1: y(v), y2: y(v) }, grid);
        el('text', { x: m.l - 6, y: y(v) + 4, 'text-anchor': 'end' }, svg!).textContent = pct(v);
      });
      GAP.forEach((g, i) => {
        const r = el('rect', { x: m.l + i * bw + bw * 0.18, width: bw * 0.64, y: y(0), height: 0, rx: 4, class: 'f-accent', 'data-i': i }, svg!);
        bindTip(r, tip, () => r.dataset.tip ?? '');
        const lt = el('text', { x: m.l + i * bw + bw / 2, y: narrow ? H - 24 : H - 10, 'text-anchor': 'middle' }, svg!);
        if (narrow) {
          // Two lines on small screens so labels never collide: "1–2" / "days"
          const [w1, w2] = g.label.split(' ');
          el('tspan', { x: m.l + i * bw + bw / 2 }, lt).textContent = w1;
          el('tspan', { x: m.l + i * bw + bw / 2, dy: 15 }, lt).textContent = w2;
        } else lt.textContent = g.label;
        el('text', { x: m.l + i * bw + bw / 2, 'text-anchor': 'middle', class: 'lbl', 'data-v': i }, svg!);
      });
    }
    GAP.forEach((g, i) => {
      const v = after ? g.after : g.before;
      const r = svg!.querySelector(`rect[data-i="${i}"]`) as SVGRectElement;
      r.style.transition = reduceMotion() ? '' : 'y .5s ease, height .5s ease';
      r.setAttribute('y', String(y(v)));
      r.setAttribute('height', String(y(0) - y(v)));
      r.dataset.tip = `<b>${g.label}</b><br>${pct(v)} show rate ${after ? 'with follow-up' : 'before'}`;
      r.setAttribute('role', 'img');
      r.setAttribute('aria-label', `${g.label}: ${pct(v)}`);
      const t = svg!.querySelector(`text[data-v="${i}"]`) as SVGTextElement;
      t.setAttribute('y', String(y(v) - 6));
      t.textContent = pct(v);
    });
    q('[data-summary="gap"]').textContent = after
      ? 'With confirmation, reminder and same-day follow-up, the longest waits lose the fewest people: 10+ days rises from 46% to 69% in this sample.'
      : 'The longer the wait between booking and appointment, the fewer people show: 88% for same-day, 46% for 10+ days in this sample.';
    fillTable(q('[data-table="gap"]'), ['Days between booking and appointment', 'Before', 'With follow-up'], GAP.map((g) => [g.label, pct(g.before), pct(g.after)]));
  }

  root.addEventListener('input', (e) => {
    const t = e.target as HTMLInputElement;
    trackModel('show-rate', t.name);
    if (t.name === 'gap-after') drawGap(); else render();
  });
  root.addEventListener('change', (e) => { if ((e.target as HTMLInputElement).name === 'gap-after') drawGap(); });
  onRedraw(() => { render(); drawGap(); });
  inputs.forEach((i) => i.removeAttribute('disabled'));
  render();
  drawGap();
}
