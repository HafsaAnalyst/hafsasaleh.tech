import { el, svgRoot, scale, niceMax, niceTicks, usd, usdShort, pct, int, tooltip, bindTip, fillTable, onRedraw, reduceMotion } from '../viz';
import { trackModel } from '../track';
import { makeData, summarise, ALL, NAMED, LABEL, MONTHS, STAGES, type Ch, type Model, type Summary } from './attribution-data';

const MODEL_NAME: Record<Model, string> = { first: 'first touch', last: 'last touch', linear: 'linear' };

export function mount(root: HTMLElement) {
  const data = makeData();
  const q = <T extends Element>(s: string) => root.querySelector(s) as T;
  const fromSel = q<HTMLSelectElement>('[name="from"]');
  const toSel = q<HTMLSelectElement>('[name="to"]');
  MONTHS.forEach((m, i) => {
    fromSel.add(new Option(`${m} 2026`, String(i), i === 0, i === 0));
    toSel.add(new Option(`${m} 2026`, String(i), i === 11, i === 11));
  });

  const state = () => {
    const model = (root.querySelector('[name="attr-model"]:checked') as HTMLInputElement).value as Model;
    const selected = [...root.querySelectorAll<HTMLInputElement>('[name="attr-ch"]:checked')].map((i) => i.value as Ch);
    let from = +fromSel.value, to = +toSel.value;
    if (from > to) [from, to] = [to, from];
    return { model, selected: [...selected, 'unknown' as Ch], from, to };
  };

  const render = () => {
    const s = state();
    const sum = summarise(data, s.model, s.from, s.to, s.selected);
    const checks = (['first', 'last', 'linear'] as Model[]).map((m) => summarise(data, m, s.from, s.to, s.selected).totalCents);
    drawTotals(sum, checks, s);
    drawInsight(sum, s);
    drawSankey(sum, s.selected);
    drawRevenueBars(sum, s.selected);
    drawCostBars(sum, s.selected);
    drawMonthly(sum, s);
  };

  // ---------- totals + insight ----------
  function drawTotals(sum: Summary, checks: number[], s: ReturnType<typeof state>) {
    const shown = s.selected.reduce((a, c) => a + sum.byCh[c].revenueCents, 0);
    q('.totals').innerHTML =
      `<div><span>Total revenue, ${MONTHS[s.from]}–${MONTHS[s.to]}</span><b>${usd(sum.totalCents / 100)}</b></div>` +
      `<div><span>Shown for selected channels</span><b>${usd(shown / 100)}</b></div>` +
      `<div><span>Source unknown (always shown)</span><b>${usd(sum.byCh.unknown.revenueCents / 100)}</b></div>` +
      `<p class="check">Same total under every model: first touch ${usd(checks[0] / 100)} · last touch ${usd(checks[1] / 100)} · linear ${usd(checks[2] / 100)}${checks.every((c) => c === checks[0]) ? ' ✓' : ' ✗'}</p>`;
  }

  function drawInsight(sum: Summary, s: ReturnType<typeof state>) {
    const paid = (['meta', 'google'] as Ch[]).filter((c) => s.selected.includes(c));
    const totalSpend = paid.reduce((a, c) => a + sum.byCh[c].spend, 0);
    const unk = sum.byCh.unknown.revenueCents;
    const unkTxt = `${usd(unk / 100)} (${pct(unk / Math.max(1, sum.totalCents))}) has no source, so no channel can be credited with it.`;
    let txt: string;
    if (paid.length && totalSpend > 0) {
      const best = paid
        .map((c) => ({ c, roas: sum.byCh[c].revenueCents / 100 / Math.max(1, sum.byCh[c].spend) }))
        .sort((a, b) => b.roas - a.roas)[0];
      const b = sum.byCh[best.c];
      txt = `Under ${MODEL_NAME[s.model]}, ${LABEL[best.c]} returns US$${best.roas.toFixed(2)} in revenue for every US$1 of ad spend, the best of the paid channels selected, at ${usd(b.spend / Math.max(0.01, b.paid))} per paid client. ${unkTxt}`;
    } else {
      txt = `No paid channel is selected, so cost per client can't be compared. ${unkTxt}`;
    }
    q('.insight').textContent = txt;
  }

  // ---------- Sankey: channel → furthest stage ----------
  function drawSankey(sum: Summary, selected: Ch[]) {
    const box = q<HTMLElement>('[data-chart="sankey"]');
    const W = Math.max(320, box.clientWidth), H = W < 560 ? 340 : 380;
    const svg = svgRoot(box, W, H, 'Lead flow from channel to outcome');
    const tip = tooltip(box);
    const chans = ALL.filter((c) => selected.includes(c) && sum.byCh[c].leads > 0);
    const total = chans.reduce((a, c) => a + sum.byCh[c].leads, 0) || 1;
    const nodeW = 12, gap = 10, top = 8, avail = H - top * 2;
    const k = (avail - gap * (Math.max(chans.length, 4) - 1)) / total;
    // left nodes
    let y = top;
    const left = chans.map((c) => { const h = sum.byCh[c].leads * k; const n = { c, y, h }; y += h + gap; return n; });
    // right nodes (paid on top)
    const order = [3, 2, 1, 0];
    const stageTot = order.map((st) => chans.reduce((a, c) => a + sum.byCh[c].stages[st], 0));
    y = top;
    const right = order.map((st, i) => { const h = stageTot[i] * k; const n = { st, y, h }; y += h + gap; return n; });
    const xL = W < 560 ? 0 : 92, xR = W - nodeW - (W < 560 ? 0 : 160);
    const lOff = left.map(() => 0), rOff = right.map(() => 0);
    const g = el('g', {}, svg);
    left.forEach((ln, li) => {
      right.forEach((rn, ri) => {
        const v = sum.byCh[ln.c].stages[rn.st];
        if (v <= 0) return;
        const h = v * k;
        const y0 = ln.y + lOff[li] + h / 2, y1 = rn.y + rOff[ri] + h / 2;
        lOff[li] += h; rOff[ri] += h;
        const x0 = xL + nodeW, x1 = xR, mx = (x0 + x1) / 2;
        const p = el('path', { d: `M${x0},${y0} C${mx},${y0} ${mx},${y1} ${x1},${y1}`, class: `s-${ln.c}`, fill: 'none', 'stroke-width': Math.max(1, h), 'stroke-opacity': rn.st === 3 ? 0.55 : 0.22 }, g);
        bindTip(p, tip, () => `<b>${LABEL[ln.c]} → ${STAGES[rn.st]}</b><br>${v.toFixed(1)} leads credited`, `${LABEL[ln.c]} to ${STAGES[rn.st]}: ${v.toFixed(1)} leads`);
      });
    });
    left.forEach((ln) => {
      const r = el('rect', { x: xL, y: ln.y, width: nodeW, height: Math.max(1, ln.h), rx: 3, class: `f-${ln.c}` }, svg);
      bindTip(r, tip, () => `<b>${LABEL[ln.c]}</b><br>${sum.byCh[ln.c].leads.toFixed(1)} leads · ${sum.byCh[ln.c].paid.toFixed(1)} paid<br>${usd(sum.byCh[ln.c].revenueCents / 100)} revenue`);
      const t = el('text', { x: W < 560 ? xL + nodeW + 6 : xL - 8, y: ln.y + ln.h / 2 + 4, 'text-anchor': W < 560 ? 'start' : 'end', class: 'lbl halo' }, svg);
      t.textContent = W < 560 ? `${LABEL[ln.c]}` : `${LABEL[ln.c]} ${Math.round(sum.byCh[ln.c].leads)}`;
    });
    right.forEach((rn, i) => {
      const r = el('rect', { x: xR, y: rn.y, width: nodeW, height: Math.max(1, rn.h), rx: 3, class: rn.st === 3 ? 'f-accent' : 'f-muted' }, svg);
      const rev = chans.reduce((a, c) => a + (rn.st === 3 ? sum.byCh[c].revenueCents : 0), 0);
      bindTip(r, tip, () => `<b>${STAGES[rn.st]}</b><br>${Math.round(stageTot[i])} leads${rn.st === 3 ? `<br>${usd(rev / 100)} revenue` : ''}`);
      const t = el('text', { x: W < 560 ? xR - 6 : xR + nodeW + 8, y: rn.y + rn.h / 2 + 4, 'text-anchor': W < 560 ? 'end' : 'start', class: 'lbl halo' }, svg);
      t.textContent = rn.st === 3 ? `Paid ${Math.round(stageTot[i])} · ${usdShort(rev / 100)}` : `${STAGES[rn.st]} ${Math.round(stageTot[i])}`;
    });
    const paidTot = stageTot[0];
    q('[data-summary="sankey"]').textContent =
      `${Math.round(total)} leads in this range. ${Math.round(paidTot)} became paying clients (${pct(paidTot / total)}). ` +
      `Thicker ribbons into Paid mean a channel converts more of its leads.`;
    fillTable(q('[data-table="sankey"]'), ['Channel', 'Leads', ...STAGES.slice().reverse()],
      chans.map((c) => [LABEL[c], sum.byCh[c].leads.toFixed(1), ...[3, 2, 1, 0].map((st) => sum.byCh[c].stages[st].toFixed(1))]));
  }

  // ---------- horizontal bars (re-sort with animation) ----------
  function bars(key: string, rows: { c: Ch; v: number | null; text: string }[], fmt: (v: number) => string, label: string) {
    const box = q<HTMLElement>(`[data-chart="${key}"]`);
    const W = Math.max(300, box.clientWidth), rowH = 40, H = rows.length * rowH + 4;
    const labelW = W < 420 ? 96 : 120, valW = W < 420 ? 84 : 100;
    let svg = box.querySelector('svg') as SVGSVGElement | null;
    const fresh = !svg || svg.getAttribute('data-w') !== String(W) || svg.getAttribute('data-n') !== String(rows.length);
    if (fresh) { svg = svgRoot(box, W, H, label); svg.setAttribute('data-w', String(W)); svg.setAttribute('data-n', String(rows.length)); }
    const tip = tooltip(box);
    const max = niceMax(Math.max(1, ...rows.map((r) => r.v ?? 0)));
    const x = scale(0, max, 0, W - labelW - valW);
    const sorted = [...rows].sort((a, b) => (b.v ?? -1) - (a.v ?? -1));
    sorted.forEach((r, i) => {
      let g = svg!.querySelector<SVGGElement>(`g[data-c="${r.c}"]`);
      if (!g) {
        g = el('g', { 'data-c': r.c, transform: `translate(0,${i * rowH})` }, svg!);
        el('text', { x: 0, y: rowH / 2 + 2, class: 'lbl' }, g).textContent = LABEL[r.c];
        el('rect', { x: labelW, y: 9, height: rowH - 20, rx: 4, width: 0, class: `f-${r.c} bar` }, g);
        el('text', { y: rowH / 2 + 2, class: 'val' }, g);
        const gg = g;
        bindTip(gg.querySelector('.bar') as SVGRectElement, tip, () => gg.dataset.tip ?? '');
      }
      g.style.transition = reduceMotion() ? '' : 'transform .45s ease';
      g.setAttribute('transform', `translate(0,${i * rowH})`);
      const bar = g.querySelector('.bar') as SVGRectElement;
      bar.style.transition = reduceMotion() ? '' : 'width .45s ease';
      const w = r.v == null ? 0 : Math.max(2, x(r.v));
      bar.setAttribute('width', String(w));
      const val = g.querySelector('.val') as SVGTextElement;
      val.setAttribute('x', String(labelW + w + 8));
      val.textContent = r.v == null ? r.text : fmt(r.v);
      g.dataset.tip = `<b>${LABEL[r.c]}</b><br>${r.v == null ? r.text : fmt(r.v)}`;
      bar.setAttribute('role', 'img');
      bar.setAttribute('aria-label', `${LABEL[r.c]}: ${r.v == null ? r.text : fmt(r.v)}`);
    });
    svg!.querySelectorAll('g[data-c]').forEach((g) => { if (!rows.some((r) => r.c === g.getAttribute('data-c'))) g.remove(); });
    return sorted;
  }

  function drawRevenueBars(sum: Summary, selected: Ch[]) {
    const rows = ALL.filter((c) => selected.includes(c)).map((c) => ({ c, v: sum.byCh[c].revenueCents / 100, text: '' }));
    const sorted = bars('revenue', rows, (v) => usdShort(v), 'Attributed revenue by channel');
    const top = sorted[0];
    q('[data-summary="revenue"]').textContent = `${LABEL[top.c]} is credited with the most revenue, ${usd(top.v ?? 0)}. Bars re-sort when you change the model.`;
    fillTable(q('[data-table="revenue"]'), ['Channel', 'Revenue', 'Paid clients'], rows.map((r) => [LABEL[r.c], usd(r.v ?? 0), sum.byCh[r.c].paid.toFixed(1)]));
  }

  function drawCostBars(sum: Summary, selected: Ch[]) {
    const rows = ALL.filter((c) => selected.includes(c)).map((c) => {
      const b = sum.byCh[c];
      if (c === 'organic' || c === 'referral') return { c, v: null, text: 'No ad spend' };
      if (c === 'unknown') return { c, v: null, text: 'Can’t be costed' };
      return { c, v: b.paid > 0 ? b.spend / b.paid : null, text: 'No paid clients' };
    });
    bars('cost', rows, (v) => usd(v), 'Cost per paid client by channel');
    const paid = rows.filter((r) => r.v != null);
    q('[data-summary="cost"]').textContent = paid.length
      ? paid.map((r) => `${LABEL[r.c]} ${usd(r.v!)} per paid client`).join('; ') + '. Organic and referral have no ad spend; unknown-source clients can’t be costed.'
      : 'No paid channel selected.';
    fillTable(q('[data-table="cost"]'), ['Channel', 'Ad spend', 'Paid clients', 'Cost per paid client'],
      rows.map((r) => [LABEL[r.c], r.c === 'meta' || r.c === 'google' ? usd(sum.byCh[r.c].spend) : '—', sum.byCh[r.c].paid.toFixed(1), r.v == null ? r.text : usd(r.v)]));
  }

  // ---------- monthly spend vs revenue (one US$ axis) ----------
  function drawMonthly(sum: Summary, s: ReturnType<typeof state>) {
    const box = q<HTMLElement>('[data-chart="monthly"]');
    const W = Math.max(320, box.clientWidth), H = 260, m = { l: 52, r: W < 500 ? 64 : 84, t: 12, b: 28 };
    const svg = svgRoot(box, W, H, 'Monthly ad spend and attributed revenue');
    const tip = tooltip(box);
    const pts = sum.monthly.map((v, i) => ({ m: MONTHS[s.from + i], spend: v.spend, rev: v.revenueCents / 100 }));
    const nt = niceTicks(Math.max(1, ...pts.map((p) => Math.max(p.spend, p.rev))));
    const max = nt.max;
    const x = scale(0, Math.max(1, pts.length - 1), m.l, W - m.r), y = scale(0, max, H - m.b, m.t);
    const grid = el('g', { class: 'grid' }, svg);
    for (const v of nt.ticks) {
      el('line', { x1: m.l, x2: W - m.r, y1: y(v), y2: y(v) }, grid);
      el('text', { x: m.l - 8, y: y(v) + 4, 'text-anchor': 'end' }, svg).textContent = usdShort(v);
    }
    const step = pts.length > 8 && W < 500 ? 2 : 1;
    pts.forEach((p, i) => { if (i % step === 0) el('text', { x: x(i), y: H - 8, 'text-anchor': 'middle' }, svg).textContent = p.m; });
    const line = (k: 'spend' | 'rev', cls: string) => {
      const d = pts.map((p, i) => `${i ? 'L' : 'M'}${x(i)},${y(p[k])}`).join('');
      const path = el('path', { d, fill: 'none', class: cls, 'stroke-width': 2.5, 'stroke-linejoin': 'round', 'stroke-dasharray': k === 'spend' ? '6 4' : undefined }, svg);
      if (!reduceMotion() && k === 'rev') {
        const len = (path as SVGPathElement).getTotalLength();
        path.style.strokeDasharray = `${len}`; path.style.strokeDashoffset = `${len}`;
        path.getBoundingClientRect();
        path.style.transition = 'stroke-dashoffset .6s ease'; path.style.strokeDashoffset = '0';
      }
      const last = pts[pts.length - 1];
      if (last) el('text', { x: x(pts.length - 1) + 8, y: y(last[k]) + 4, class: 'lbl halo' }, svg).textContent = k === 'spend' ? 'Ad spend' : 'Revenue';
    };
    line('spend', 's-spend');
    line('rev', 's-accent');
    // crosshair
    const cross = el('line', { y1: m.t, y2: H - m.b, style: 'stroke:var(--axis)', opacity: 0 }, svg);
    const hit = el('rect', { x: m.l, y: m.t, width: W - m.l - m.r, height: H - m.t - m.b, fill: 'transparent', tabindex: 0, 'aria-label': 'Monthly values; use arrow keys' }, svg);
    let idx = pts.length - 1;
    const show = (i: number, evt?: PointerEvent) => {
      idx = Math.max(0, Math.min(pts.length - 1, i));
      const p = pts[idx];
      cross.setAttribute('x1', String(x(idx))); cross.setAttribute('x2', String(x(idx))); cross.setAttribute('opacity', '1');
      tip.show(`<b>${p.m} 2026</b><br>Ad spend ${usd(p.spend)}<br>Revenue ${usd(p.rev)}`, evt ?? { clientX: box.getBoundingClientRect().left + x(idx), clientY: box.getBoundingClientRect().top + y(Math.max(p.spend, p.rev)) });
    };
    hit.addEventListener('pointermove', (e) => { const r = svg.getBoundingClientRect(); show(Math.round(((e.clientX - r.left) * (W / r.width) - m.l) / ((W - m.l - m.r) / Math.max(1, pts.length - 1))), e); });
    hit.addEventListener('pointerleave', () => { tip.hide(); cross.setAttribute('opacity', '0'); });
    hit.addEventListener('focus', () => show(idx));
    hit.addEventListener('blur', () => { tip.hide(); cross.setAttribute('opacity', '0'); });
    hit.addEventListener('keydown', (e) => { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); show(idx + (e.key === 'ArrowRight' ? 1 : -1)); } });
    const tS = pts.reduce((a, p) => a + p.spend, 0), tR = pts.reduce((a, p) => a + p.rev, 0);
    q('[data-summary="monthly"]').textContent = `Over ${pts.length} month${pts.length > 1 ? 's' : ''}, ${usd(tS)} of selected ad spend and ${usd(tR)} of revenue credited to the selected channels (including source unknown).`;
    fillTable(q('[data-table="monthly"]'), ['Month', 'Ad spend', 'Revenue'], pts.map((p) => [p.m, usd(p.spend), usd(p.rev)]));
  }

  root.addEventListener('change', (e) => {
    const t = e.target as HTMLInputElement;
    trackModel('attribution', t.name, t.value);
    render();
  });
  onRedraw(render);
  render();
}
