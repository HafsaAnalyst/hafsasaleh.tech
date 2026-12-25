import { el, svgRoot, scale, pct, int, tooltip, bindTip, fillTable, onRedraw, reduceMotion } from '../viz';
import { trackModel } from '../track';
import { makeLeads, gains, bands, type Lead } from './lead-scoring-data';

const SRC: Record<Lead['source'], string> = { meta: 'Meta', google: 'Google', organic: 'Organic', referral: 'Referral' };

export function mount(root: HTMLElement) {
  const leads = makeLeads();
  const honest = gains(leads, 'score');
  const leaky = gains(leads, 'leakyScore');
  const bandRows = bands(leads);
  const q = <T extends Element>(s: string) => root.querySelector(s) as T;
  const slider = q<HTMLInputElement>('[name="capacity"]');
  const avg = honest.total / leads.length;

  const render = () => {
    const n = +slider.value;
    const showLeak = q<HTMLInputElement>('[name="leak"]').checked;
    q<HTMLOutputElement>('[data-out="capacity"]').value = `${n} leads`;
    const reached = Math.round(honest.curve[n] * honest.total);
    const random = (n / leads.length) * honest.total;
    q('.ls-readout').innerHTML =
      `<p class="insight">Calling the top ${n} by score reaches <b>${reached}</b> of ${honest.total} paying clients (${pct(honest.curve[n])}). Calling ${n} at random reaches about <b>${random.toFixed(0)}</b>.</p>` +
      (showLeak ? `<p class="leak-warn">The leaky score looks almost perfect: ${pct(leaky.curve[n])} of buyers in the top ${n}. It only works on leads that have already converted, so it would fail on Monday’s new leads.</p>` : '');
    drawGains(n, showLeak);
  };

  function drawGains(n: number, showLeak: boolean) {
    const box = q<HTMLElement>('[data-chart="gains"]');
    const W = Math.max(300, box.clientWidth), H = 300, m = { l: 44, r: W < 500 ? 12 : 90, t: 12, b: 40 };
    const svg = svgRoot(box, W, H, 'Cumulative gains: share of paying clients reached against share of leads called');
    const tip = tooltip(box);
    const N = leads.length;
    const x = scale(0, N, m.l, W - m.r), y = scale(0, 1, H - m.b, m.t);
    const grid = el('g', { class: 'grid' }, svg);
    [0, 0.25, 0.5, 0.75, 1].forEach((v) => {
      el('line', { x1: m.l, x2: W - m.r, y1: y(v), y2: y(v) }, grid);
      el('text', { x: m.l - 6, y: y(v) + 4, 'text-anchor': 'end' }, svg).textContent = pct(v);
      el('text', { x: x(v * N), y: H - m.b + 18, 'text-anchor': 'middle' }, svg).textContent = pct(v);
    });
    el('text', { x: (m.l + W - m.r) / 2, y: H - 4, 'text-anchor': 'middle' }, svg).textContent = 'Share of leads called, highest score first';
    const path = (curve: number[], cls: string, dash?: string) => {
      const d = curve.map((v, i) => (i % 5 === 0 || i === curve.length - 1 ? `${i ? 'L' : 'M'}${x(i).toFixed(1)},${y(v).toFixed(1)}` : '')).join('');
      const p = el('path', { d, fill: 'none', class: cls, 'stroke-width': 2.5, 'stroke-dasharray': dash }, svg);
      return p;
    };
    path([0, 1].map((v) => v), 's-spend', '6 5').setAttribute('d', `M${x(0)},${y(0)} L${x(N)},${y(1)}`);
    if (showLeak) {
      const lp = path(leaky.curve, 'leak-line');
      el('text', { x: x(N * 0.22) + 6, y: y(leaky.curve[Math.round(N * 0.22)]) + 16, class: 'lbl halo' }, svg).textContent = 'Leaky score';
      if (!reduceMotion()) animateDraw(lp as SVGPathElement);
    }
    const hp = path(honest.curve, 's-accent');
    if (!reduceMotion()) animateDraw(hp as SVGPathElement);
    if (W >= 500) {
      el('text', { x: W - m.r + 6, y: y(1) + 4, class: 'lbl halo' }, svg).textContent = 'Model score';
      el('text', { x: W - m.r + 6, y: y(1) + 22, class: 'halo' }, svg).textContent = 'and random';
    } else {
      el('text', { x: x(N * 0.5), y: y(honest.curve[Math.round(N * 0.5)]) - 10, class: 'lbl halo', 'text-anchor': 'middle' }, svg).textContent = 'Model score';
    }
    el('text', { x: x(N * 0.62), y: y(0.62) + 18, class: 'halo' }, svg).textContent = 'Random calling';
    // marker at n
    el('line', { x1: x(n), x2: x(n), y1: m.t, y2: H - m.b, style: 'stroke:var(--ink)', 'stroke-dasharray': '2 3' }, svg);
    const dot = el('circle', { cx: x(n), cy: y(honest.curve[n]), r: 6, class: 'f-accent', stroke: 'white', 'stroke-width': 2 }, svg);
    bindTip(dot, tip, () => `<b>Top ${n} leads called</b><br>${pct(honest.curve[n])} of paying clients reached<br>Random: ${pct(n / N)}`, `Top ${n} leads reach ${pct(honest.curve[n])} of paying clients`);
    q('[data-summary="gains"]').textContent =
      `The model line rises faster than random calling: the top 20% of leads by score hold ${pct(honest.curve[100])} of all paying clients in this sample, against 20% if you called at random.`;
    fillTable(q('[data-table="gains"]'), ['Leads called', 'Model score', 'Random', ...(showLeak ? ['Leaky score'] : [])],
      [50, 100, 150, 200, 250, 300, 400, 500].map((k) => [`${k} (${pct(k / N)})`, pct(honest.curve[k]), pct(k / N), ...(showLeak ? [pct(leaky.curve[k])] : [])]));
  }

  function animateDraw(p: SVGPathElement) {
    const len = p.getTotalLength();
    p.style.strokeDasharray = `${len}`; p.style.strokeDashoffset = `${len}`;
    p.getBoundingClientRect();
    p.style.transition = 'stroke-dashoffset .6s ease'; p.style.strokeDashoffset = '0';
  }

  function drawBands() {
    const box = q<HTMLElement>('[data-chart="bands"]');
    const W = Math.max(300, box.clientWidth), rowH = 40, H = bandRows.length * rowH;
    const svg = svgRoot(box, W, H, 'Conversion rate by score band');
    const tip = tooltip(box);
    const labelW = 96, valW = 60;
    const x = scale(0, 1, 0, W - labelW - valW);
    bandRows.forEach((b, i) => {
      el('text', { x: 0, y: i * rowH + rowH / 2 + 4, class: 'lbl' }, svg).textContent = b.label;
      const r = el('rect', { x: labelW, y: i * rowH + 9, height: rowH - 18, rx: 4, width: Math.max(2, x(b.rate)), class: 'f-accent', 'fill-opacity': 1 - i * 0.15 }, svg);
      bindTip(r, tip, () => `<b>${b.label} of scores</b><br>${b.conv} of ${b.n} converted (${pct(b.rate)})`, `${b.label}: ${pct(b.rate)}`);
      el('text', { x: labelW + x(b.rate) + 8, y: i * rowH + rowH / 2 + 4, class: 'val' }, svg).textContent = pct(b.rate);
    });
    q('[data-summary="bands"]').textContent = `In this sample the top 20% by score convert at ${pct(bandRows[0].rate)}, against an average of ${pct(avg)}. The bottom 20% convert at ${pct(bandRows[4].rate)}.`;
    fillTable(q('[data-table="bands"]'), ['Score band', 'Leads', 'Converted', 'Rate'], bandRows.map((b) => [b.label, b.n, b.conv, pct(b.rate)]));
  }

  // Ranked table: 12 leads, reorders between arrival order and score with a FLIP animation.
  const sample = leads.slice(0, 12);
  function drawTable(by: 'arrival' | 'score') {
    const tbody = q<HTMLTableSectionElement>('.rank tbody');
    const before = new Map<string, number>();
    tbody.querySelectorAll('tr').forEach((tr) => before.set(tr.dataset.id!, tr.getBoundingClientRect().top));
    const rows = [...sample].sort((a, b) => (by === 'score' ? b.score - a.score : a.arrival - b.arrival));
    if (!tbody.children.length) {
      tbody.innerHTML = rows.map((l) => `<tr data-id="${l.id}"><td class="num">#${l.id}</td><td><i class="swatch ch-${l.source}"></i>${SRC[l.source]}</td><td class="num">${l.minutes < 60 ? l.minutes + ' min' : Math.round(l.minutes / 60) + ' h'}</td><td class="num">${l.pages}</td><td class="num"><span class="score" style="--s:${l.score}">${l.score}</span></td><td>${l.converted ? 'Became a client' : '—'}</td></tr>`).join('');
      return;
    }
    rows.forEach((l) => tbody.appendChild(tbody.querySelector(`tr[data-id="${l.id}"]`)!));
    if (reduceMotion()) return;
    tbody.querySelectorAll<HTMLTableRowElement>('tr').forEach((tr) => {
      const dy = (before.get(tr.dataset.id!) ?? 0) - tr.getBoundingClientRect().top;
      if (!dy) return;
      tr.style.transform = `translateY(${dy}px)`; tr.style.transition = 'none';
      requestAnimationFrame(() => { tr.style.transition = 'transform .5s ease'; tr.style.transform = ''; });
    });
  }

  root.addEventListener('input', (e) => { const t = e.target as HTMLInputElement; trackModel('lead-scoring', t.name); if (t.name === 'capacity') render(); });
  root.addEventListener('change', (e) => {
    const t = e.target as HTMLInputElement;
    trackModel('lead-scoring', t.name, t.value);
    if (t.name === 'leak') render();
    if (t.name === 'order') drawTable(t.value as 'arrival' | 'score');
  });
  onRedraw(() => { render(); drawBands(); });
  render();
  drawBands();
  drawTable('arrival');
}
