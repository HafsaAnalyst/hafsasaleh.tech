import { el, svgRoot, scale, niceTicks, usd, usdShort, pct, tooltip, bindTip, fillTable, onRedraw, reduceMotion } from '../viz';
import { trackModel } from '../track';
import { makeRecords, waterfall, type Rec } from './reconciliation-data';

export function mount(root: HTMLElement) {
  const recs = makeRecords();
  const wf = waterfall(recs);
  const q = <T extends Element>(s: string) => root.querySelector(s) as T;
  let selected = 'double';

  q('.rc-check').textContent =
    `${usd(wf.platform / 100)} − ${usd(-wf.steps[1].delta / 100)} − ${usd(-wf.steps[2].delta / 100)} − ${usd(-wf.steps[3].delta / 100)} + ${usd(wf.steps[4].delta / 100)} = ${usd(wf.banked / 100)}` +
    (wf.check ? '  ✓ adds up exactly' : '  ✗ does not add up');

  function drawWaterfall() {
    const box = q<HTMLElement>('[data-chart="waterfall"]');
    const W = Math.max(320, box.clientWidth), H = 320, m = { l: 48, r: 8, t: 26, b: 46 };
    const svg = svgRoot(box, W, H, 'Waterfall from platform-reported revenue to banked revenue');
    const tip = tooltip(box);
    const nt = niceTicks(wf.platform / 100);
    const y = scale(0, nt.max, H - m.b, m.t);
    const bw = (W - m.l - m.r) / wf.steps.length;
    const grid = el('g', { class: 'grid' }, svg);
    nt.ticks.forEach((v) => {
      el('line', { x1: m.l, x2: W - m.r, y1: y(v), y2: y(v) }, grid);
      el('text', { x: m.l - 6, y: y(v) + 4, 'text-anchor': 'end' }, svg).textContent = usdShort(v);
    });
    let running = 0;
    wf.steps.forEach((s, i) => {
      const v = s.delta / 100;
      let lo: number, hi: number;
      if (s.total) { lo = 0; hi = v; running = v; }
      else { const next = running + v; lo = Math.min(running, next); hi = Math.max(running, next); running = next; }
      const x0 = m.l + i * bw + bw * 0.14, w = bw * 0.72;
      const cls = s.total ? 'f-accent' : v < 0 ? 'f-bad' : 'f-good';
      const r = el('rect', { x: x0, y: y(hi), width: w, height: Math.max(1, y(lo) - y(hi)), rx: 4, class: cls + ' wf-bar', role: 'button', 'data-key': s.key, 'aria-pressed': String(s.key === selected) }, svg);
      if (!reduceMotion()) { r.style.transformOrigin = `${x0}px ${y(lo)}px`; r.style.animation = `wf-grow .45s ease ${i * 70}ms both`; }
      bindTip(r, tip, () => `<b>${s.label}</b><br>${s.total ? '' : v < 0 ? '−' : '+'}${usd(Math.abs(v))}<br>Click to list the records`, `${s.label}: ${s.total ? '' : v < 0 ? 'minus ' : 'plus '}${usd(Math.abs(v))}. Press Enter to list records.`);
      r.addEventListener('click', () => select(s.key));
      r.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); select(s.key); } });
      el('text', { x: x0 + w / 2, y: y(hi) - 7, 'text-anchor': 'middle', class: 'lbl' }, svg).textContent = (s.total ? '' : v < 0 ? '−' : '+') + usdShort(Math.abs(v));
      const t = el('text', { x: x0 + w / 2, y: H - m.b + 16, 'text-anchor': 'middle' }, svg);
      s.short.forEach((line, k) => { const ts = el('tspan', { x: x0 + w / 2, dy: k ? 14 : 0 }, t); ts.textContent = line; });
      if (i < wf.steps.length - 1) {
        el('line', { x1: x0 + w, x2: x0 + bw, y1: y(running), y2: y(running), style: 'stroke:var(--axis)', 'stroke-dasharray': '3 3' }, svg);
      }
    });
    q('[data-summary="waterfall"]').textContent =
      `Platforms report ${usd(wf.platform / 100)}. Removing double-counted conversions, unpaid invoices and refunds, then adding sales with no source, leaves ${usd(wf.banked / 100)} in the bank.`;
    fillTable(q('[data-table="waterfall"]'), ['Step', 'Amount'], wf.steps.map((s) => [s.label, (s.total ? '' : s.delta < 0 ? '−' : '+') + usd(Math.abs(s.delta) / 100)]));
  }

  function select(key: string) {
    selected = key;
    trackModel('reconciliation', 'bar', key);
    root.querySelectorAll('.wf-bar').forEach((b) => b.setAttribute('aria-pressed', String(b.getAttribute('data-key') === key)));
    const step = wf.steps.find((s) => s.key === key)!;
    let rows: Rec[];
    if (key === 'platform') rows = recs.filter((x) => x.kind !== 'missing');
    else if (key === 'banked') rows = recs.filter((x) => x.kind === 'matched' || x.kind === 'missing');
    else rows = recs.filter((x) => x.kind === key);
    const total = rows.reduce((a, x) => a + x.cents, 0);
    const shown = rows.slice(0, 12);
    q('.rc-records').innerHTML =
      `<p class="viz-title">${step.label}: ${rows.length} record${rows.length === 1 ? '' : 's'}, ${usd(total / 100)}</p>` +
      `<div class="rank-wrap" tabindex="0" role="region" aria-label="Sample records, scrolls sideways on small screens"><table class="rec-table"><thead><tr><th scope="col">Reference</th><th scope="col">Date</th><th scope="col">Claimed by</th><th scope="col" class="r">Amount</th><th scope="col">Why it’s here</th></tr></thead><tbody>` +
      shown.map((x) => `<tr><td class="num">${x.ref}</td><td class="num">${x.date}</td><td>${x.source}</td><td class="num r">${usd(x.cents / 100)}</td><td>${x.note}</td></tr>`).join('') +
      `</tbody></table></div>` + (rows.length > shown.length ? `<p class="small muted">Showing ${shown.length} of ${rows.length}.</p>` : '');
  }

  function drawGauge() {
    const box = q<HTMLElement>('[data-chart="gauge"]');
    const W = 260, H = 150, cx = W / 2, cy = 130, R = 100;
    const svg = svgRoot(box, W, H, `Match rate ${pct(wf.matchRate)}`);
    const arc = (a0: number, a1: number) => {
      const p = (a: number) => [cx + R * Math.cos(Math.PI * (1 - a)), cy - R * Math.sin(Math.PI * (1 - a))];
      const [x0, y0] = p(a0), [x1, y1] = p(a1);
      return `M${x0},${y0} A${R},${R} 0 0 1 ${x1},${y1}`;
    };
    el('path', { d: arc(0, 1), fill: 'none', style: 'stroke:var(--line)', 'stroke-width': 18, 'stroke-linecap': 'round' }, svg);
    const fg = el('path', { d: arc(0, wf.matchRate), fill: 'none', class: 's-accent', 'stroke-width': 18, 'stroke-linecap': 'round' }, svg);
    if (!reduceMotion()) { const len = (fg as SVGPathElement).getTotalLength(); fg.style.strokeDasharray = `${len}`; fg.style.strokeDashoffset = `${len}`; fg.getBoundingClientRect(); fg.style.transition = 'stroke-dashoffset .6s ease'; fg.style.strokeDashoffset = '0'; }
    el('text', { x: cx, y: cy - 18, 'text-anchor': 'middle', class: 'gauge-num' }, svg).textContent = pct(wf.matchRate);
    el('text', { x: cx, y: cy + 2, 'text-anchor': 'middle' }, svg).textContent = 'match rate';
    const matched = recs.filter((x) => x.kind === 'matched').length;
    q('[data-summary="gauge"]').textContent = `${matched} of ${wf.platformRecs} platform-reported conversions match a payment in the bank (${pct(wf.matchRate)}).`;
    fillTable(q('[data-table="gauge"]'), ['Record type', 'Count'], [['Matched', matched], ['Double-counted', recs.filter((x) => x.kind === 'double').length], ['Unpaid', recs.filter((x) => x.kind === 'unpaid').length], ['Refunded', recs.filter((x) => x.kind === 'refund').length], ['Missing source (bank only)', recs.filter((x) => x.kind === 'missing').length]]);
  }

  onRedraw(() => { drawWaterfall(); drawGauge(); });
  drawWaterfall();
  drawGauge();
  select(selected);
}
