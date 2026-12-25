// Model 3 sample data: 500 leads with a score and a known (later) outcome.
import { rng, pick } from '../viz';

export type Lead = { id: number; source: 'meta' | 'google' | 'organic' | 'referral'; minutes: number; pages: number; score: number; leakyScore: number; converted: boolean; arrival: number };

export function makeLeads(seed = 3141) {
  const r = rng(seed);
  const gauss = () => { let u = 0, v = 0; while (!u) u = r(); while (!v) v = r(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); };
  const leads: Lead[] = [];
  for (let i = 0; i < 500; i++) {
    const source = pick(r, ['meta', 'google', 'organic', 'referral'] as const, [40, 28, 20, 12]);
    const minutes = Math.round(Math.exp(1 + r() * 5)); // 3 min to ~1 day
    const pages = 1 + Math.floor(r() * 8);
    const srcW = 1.6 * { meta: -0.6, google: 0.1, organic: 0.3, referral: 1.1 }[source];
    // True propensity: what the model is trying to learn
    const base = -2.6 + srcW + 0.45 * pages - 0.4 * Math.log(minutes);
    const z = base + 0.5 * gauss();
    const p = 1 / (1 + Math.exp(-z));
    const converted = r() < p;
    // The honest score sees the same fields at scoring time, plus noise
    const zs = base + 0.45 * gauss();
    const score = Math.round(100 / (1 + Math.exp(-zs)));
    // A leaky score uses a field written after conversion (pipeline stage)
    const leakyScore = converted ? 90 + Math.round(r() * 10) : Math.round(r() * 40);
    leads.push({ id: 5001 + i, source, minutes, pages, score, leakyScore, converted, arrival: i });
  }
  return leads;
}

/** Share of all converting leads reached by calling the first k of an ordering. */
export function gains(leads: Lead[], key: 'score' | 'leakyScore') {
  const sorted = [...leads].sort((a, b) => b[key] - a[key] || a.arrival - b.arrival);
  const total = leads.filter((l) => l.converted).length;
  const curve = [0];
  let hit = 0;
  sorted.forEach((l) => { if (l.converted) hit++; curve.push(hit / total); });
  return { sorted, curve, total };
}

/** Conversion rate in five equal score bands, top first. */
export function bands(leads: Lead[]) {
  const sorted = [...leads].sort((a, b) => b.score - a.score || a.arrival - b.arrival);
  const size = sorted.length / 5;
  return [0, 1, 2, 3, 4].map((i) => {
    const part = sorted.slice(Math.round(i * size), Math.round((i + 1) * size));
    const conv = part.filter((l) => l.converted).length;
    return { label: i === 0 ? 'Top 20%' : i === 4 ? 'Bottom 20%' : `${i * 20}–${(i + 1) * 20}%`, n: part.length, conv, rate: conv / part.length };
  });
}
