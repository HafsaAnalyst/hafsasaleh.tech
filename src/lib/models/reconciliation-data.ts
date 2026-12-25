// Model 4 sample records. Platform-reported revenue = matched + double-counted
// + unpaid + refunded. Banked revenue = matched + missing-source. So the
// waterfall platform − double − unpaid − refund + missing = banked, exactly.
import { rng, pick } from '../viz';

export type Kind = 'matched' | 'double' | 'unpaid' | 'refund' | 'missing';
export type Rec = { ref: string; date: string; source: string; cents: number; kind: Kind; note: string };

const NOTES: Record<Kind, string> = {
  matched: 'Platform conversion, invoice paid, in bank',
  double: 'Same sale claimed by a second platform',
  unpaid: 'Invoice raised, not paid yet',
  refund: 'Paid, then refunded',
  missing: 'In the bank, no platform or source record',
};

export function makeRecords(seed = 777) {
  const r = rng(seed);
  const recs: Rec[] = [];
  const counts: [Kind, number][] = [['matched', 64], ['double', 9], ['unpaid', 7], ['refund', 4], ['missing', 6]];
  let n = 1001;
  const matched: Rec[] = [];
  for (const [kind, count] of counts) {
    for (let i = 0; i < count; i++) {
      const day = 1 + Math.floor(r() * 30);
      let cents = Math.round((900 + r() * 3600) / 50) * 50 * 100;
      let source = kind === 'missing' ? 'None' : pick(r, ['Meta', 'Google'], [55, 45]);
      if (kind === 'double' && matched.length) {
        const orig = matched[Math.floor(r() * matched.length)];
        cents = orig.cents;
        source = orig.source === 'Meta' ? 'Google' : 'Meta';
        recs.push({ ref: orig.ref, date: orig.date, source, cents, kind, note: `${NOTES.double} (${orig.source} also claims it)` });
        continue;
      }
      const rec: Rec = { ref: `PAY-${n++}`, date: `2026-11-${String(day).padStart(2, '0')}`, source, cents, kind, note: NOTES[kind] };
      recs.push(rec);
      if (kind === 'matched') matched.push(rec);
    }
  }
  return recs;
}

export function waterfall(recs: Rec[]) {
  const sum = (k: Kind) => recs.filter((x) => x.kind === k).reduce((a, x) => a + x.cents, 0);
  const matched = sum('matched'), dbl = sum('double'), unpaid = sum('unpaid'), refund = sum('refund'), missing = sum('missing');
  const platform = matched + dbl + unpaid + refund;
  const banked = matched + missing;
  const steps = [
    { key: 'platform', label: 'Platform-reported revenue', short: ['Platform', 'reported'], delta: platform, total: true },
    { key: 'double', label: 'Double-counted conversions', short: ['Double-', 'counted'], delta: -dbl },
    { key: 'unpaid', label: 'Unpaid invoices', short: ['Unpaid', 'invoices'], delta: -unpaid },
    { key: 'refund', label: 'Refunds', short: ['Refunds'], delta: -refund },
    { key: 'missing', label: 'Missing-source sales', short: ['Missing-', 'source'], delta: missing },
    { key: 'banked', label: 'Banked revenue', short: ['Banked'], delta: banked, total: true },
  ];
  const check = platform - dbl - unpaid - refund + missing === banked;
  const platformRecs = recs.filter((x) => x.kind !== 'missing').length;
  const matchRate = recs.filter((x) => x.kind === 'matched').length / platformRecs;
  return { steps, check, platform, banked, matchRate, platformRecs };
}
