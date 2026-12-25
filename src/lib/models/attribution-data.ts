// Model 1 sample data and attribution maths. Pure functions, no DOM, so the
// arithmetic can be checked in Node (scripts/check-models.mjs).
import { rng, pick } from '../viz';

export type Ch = 'meta' | 'google' | 'organic' | 'referral' | 'unknown';
export const NAMED: Ch[] = ['meta', 'google', 'organic', 'referral'];
export const ALL: Ch[] = ['meta', 'google', 'organic', 'referral', 'unknown'];
export const LABEL: Record<Ch, string> = { meta: 'Meta', google: 'Google', organic: 'Organic', referral: 'Referral', unknown: 'Source unknown' };
export const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
export type Stage = 0 | 1 | 2 | 3; // 0 lead only, 1 booked (no-show), 2 attended (not paid), 3 paid
export const STAGES = ['Lead only', 'Booked, no-show', 'Attended, not paid', 'Paid'];

export type Journey = { id: number; month: number; touches: Ch[]; stage: Stage; revenueCents: number };
export type Model = 'first' | 'last' | 'linear';

export function makeData(seed = 20261) {
  const r = rng(seed);
  const journeys: Journey[] = [];
  const spend: Record<'meta' | 'google', number[]> = { meta: [], google: [] };
  for (let m = 0; m < 12; m++) {
    spend.meta.push(Math.round((2400 + r() * 900 + m * 40) / 10) * 10);
    spend.google.push(Math.round((1900 + r() * 700 + m * 30) / 10) * 10);
  }
  for (let i = 0; i < 400; i++) {
    const month = Math.min(11, Math.floor((i / 400) * 12 + (r() - 0.5) * 0.6 + 0.3));
    let touches: Ch[];
    if (r() < 0.12) touches = ['unknown'];
    else {
      const n = pick(r, [1, 2, 3, 4], [40, 30, 20, 10]);
      touches = [pick(r, NAMED, [45, 25, 18, 12])];
      for (let k = 1; k < n; k++) touches.push(pick(r, NAMED, [15, 42, 30, 13]));
    }
    const has = (c: Ch) => touches.includes(c);
    let pBook = 0.5 + (has('referral') ? 0.2 : 0) + (has('google') ? 0.05 : 0) - (touches.length === 1 && touches[0] === 'meta' ? 0.12 : 0);
    let pAttend = 0.72 + (has('referral') ? 0.12 : 0);
    let pPaid = 0.42 + (has('referral') ? 0.22 : 0) + (has('google') ? 0.06 : 0) + (touches.length >= 3 ? 0.08 : 0);
    if (touches[0] === 'unknown') { pBook = 0.5; pAttend = 0.75; pPaid = 0.45; }
    let stage: Stage = 0;
    if (r() < pBook) { stage = 1; if (r() < pAttend) { stage = 2; if (r() < pPaid) stage = 3; } }
    const revenueCents = stage === 3 ? Math.round((1200 + r() * 3000) / 50) * 50 * 100 : 0;
    journeys.push({ id: 1001 + i, month, touches, stage, revenueCents });
  }
  return { journeys, spend };
}

/** Credit weights per touch for a model. Always sums to 1. */
export function weights(touches: Ch[], model: Model): number[] {
  const n = touches.length;
  if (model === 'first') return touches.map((_, i) => (i === 0 ? 1 : 0));
  if (model === 'last') return touches.map((_, i) => (i === n - 1 ? 1 : 0));
  return touches.map(() => 1 / n);
}

/** Split integer cents across touches exactly: floor each share, remainder to the last credited touch. */
export function splitCents(cents: number, w: number[]): number[] {
  const out = w.map((x) => Math.floor(cents * x));
  const rest = cents - out.reduce((a, b) => a + b, 0);
  let last = 0;
  w.forEach((x, i) => { if (x > 0) last = i; });
  out[last] += rest;
  return out;
}

export type Summary = {
  totalCents: number;
  byCh: Record<Ch, { leads: number; stages: number[]; paid: number; revenueCents: number; spend: number }>;
  monthly: { spend: number; revenueCents: number }[];
};

export function summarise(data: ReturnType<typeof makeData>, model: Model, from: number, to: number, selected: Ch[]): Summary {
  const byCh = Object.fromEntries(ALL.map((c) => [c, { leads: 0, stages: [0, 0, 0, 0], paid: 0, revenueCents: 0, spend: 0 }])) as Summary['byCh'];
  const monthly = MONTHS.map(() => ({ spend: 0, revenueCents: 0 }));
  let totalCents = 0;
  for (const j of data.journeys) {
    if (j.month < from || j.month > to) continue;
    totalCents += j.revenueCents;
    const w = weights(j.touches, model);
    const cents = splitCents(j.revenueCents, w);
    j.touches.forEach((c, i) => {
      if (w[i] === 0) return;
      const b = byCh[c];
      b.leads += w[i];
      b.stages[j.stage] += w[i];
      if (j.stage === 3) b.paid += w[i];
      b.revenueCents += cents[i];
      if (selected.includes(c)) monthly[j.month].revenueCents += cents[i];
    });
  }
  for (const c of ['meta', 'google'] as const) {
    for (let m = from; m <= to; m++) {
      byCh[c].spend += data.spend[c][m];
      if (selected.includes(c)) monthly[m].spend += data.spend[c][m];
    }
  }
  return { totalCents, byCh, monthly: monthly.map((v, i) => (i < from || i > to ? null : v)).filter(Boolean) as Summary['monthly'] };
}
