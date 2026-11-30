// From the Investigator's Brochure to the company core data sheet (CCDS). Reads an IB file from the
// Protocol Builder (format protocol-builder/ib), pools its adverse drug reaction tables, and sets
// each IB reaction against the CCDS: listed in the undesirable effects, worded differently, only in
// the warnings, or missing. It also lists the CCDS reactions the IB's tables do not support.
// Keep in step with protocol-builder/src/domain/ibconnect.ts (ibFile, schema 1).
import { startDraft } from './ccds.js';

export const IB_FORMAT = 'protocol-builder/ib';

export function parseIbFile(text) {
  let d;
  try { d = typeof text === 'string' ? JSON.parse(text) : text; } catch { throw new Error('This file is not valid JSON.'); }
  if (d?.format !== IB_FORMAT) throw new Error("This is not an Investigator's Brochure file from the Protocol Builder (Brochure, Output tab, “IB file”).");
  if (d.schema > 1) throw new Error('This IB file was made by a newer version of the Protocol Builder.');
  if (!Array.isArray(d.adr) || !d.adr.length) throw new Error('This IB file has no adverse reaction tables. Export it again from a newer Protocol Builder.');
  return d;
}

const isControl = (g) => /placebo|vehicle|control/i.test(g);

// CIOMS frequency categories, as in SmPC section 4.8.
export function cioms(pct) {
  return pct >= 10 ? 'Very common' : pct >= 1 ? 'Common' : pct >= 0.1 ? 'Uncommon' : pct >= 0.01 ? 'Rare' : 'Very rare';
}
export const CIOMS_ORDER = ['Very common', 'Common', 'Uncommon', 'Rare', 'Very rare'];

// Pools every table: active arms against control arms. A table without a row for a term adds its
// participants to the denominator with no cases.
export function pooled(ib) {
  let N = 0, C = 0;
  const by = new Map();
  for (const t of ib.adr) {
    const act = t.groups.map((g, i) => (isControl(g.name) ? -1 : i)).filter((i) => i >= 0);
    const ctl = t.groups.map((g, i) => (isControl(g.name) ? i : -1)).filter((i) => i >= 0);
    N += act.reduce((s, i) => s + t.groups[i].N, 0);
    C += ctl.reduce((s, i) => s + t.groups[i].N, 0);
    for (const r of t.rows) {
      const e = by.get(r.pt) ?? { pt: r.pt, soc: r.soc, n: 0, c: 0, studies: [] };
      e.n += act.reduce((s, i) => s + (r.n[i] ?? 0), 0);
      e.c += ctl.reduce((s, i) => s + (r.n[i] ?? 0), 0);
      e.studies.push(t.study);
      by.set(r.pt, e);
    }
  }
  const rsi = new Set((ib.rsi ?? []).map((t) => t.term.toLowerCase()));
  return { N, C, rows: [...by.values()].map((e) => {
    const pct = N ? (100 * e.n) / N : 0, cpct = C ? (100 * e.c) / C : null;
    return { ...e, N, C, pct, cpct, category: cioms(pct), inRsi: rsi.has(e.pt.toLowerCase()), notAbovePlacebo: cpct != null && e.n > 0 && cpct >= pct };
  }).sort((a, b) => b.pct - a.pct) };
}

// How each IB term may be worded in a CCDS: the same concept, a related or grouped term, and the
// words for patient texts. App-made, in the style of MedDRA; not MedDRA.
export const CONCEPTS = [
  { pt: 'Upper respiratory tract infection', same: 'upper respiratory tract infection|URTI', related: 'nasopharyngitis|common cold|sinusitis|pharyngitis', label: 'upper respiratory tract infection', lay: 'nose and throat infection|common cold' },
  { pt: 'Alanine aminotransferase increased', same: 'alanine aminotransferase increased|ALT increased|increased ALT', related: 'liver enzyme|transaminase|hepatic enzyme', label: 'alanine aminotransferase increased', lay: 'liver test|liver enzyme' },
  { pt: 'Herpes zoster', same: 'herpes zoster|shingles', related: 'herpes|varicella', label: 'herpes zoster', lay: 'shingles' },
  { pt: 'Deep vein thrombosis', same: 'deep vein thrombosis|deep venous thrombosis|DVT', related: 'thrombo|blood clot|embolism', label: 'deep vein thrombosis', lay: 'blood clot' },
  { pt: 'Headache', same: 'headache', related: 'migraine', label: 'headache', lay: 'headache' },
  { pt: 'Nausea', same: 'nausea', related: 'vomiting|feeling sick', label: 'nausea', lay: 'feeling sick|nausea' },
  { pt: 'Acne', same: 'acne', related: 'folliculitis|dermatitis acneiform', label: 'acne', lay: 'acne|spots' },
  { pt: 'Nasopharyngitis', same: 'nasopharyngitis|common cold', related: 'upper respiratory tract infection|URTI', label: 'nasopharyngitis', lay: 'common cold' },
  { pt: 'Hypoglycaemia', same: 'hypoglycaemia|hypoglycemia', related: 'low blood sugar|low blood glucose', label: 'hypoglycaemia', lay: 'low blood sugar' },
  { pt: 'Dizziness', same: 'dizziness', related: 'vertigo|syncope', label: 'dizziness', lay: 'dizziness|feeling dizzy' },
];
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
export const conceptOf = (pt) => CONCEPTS.find((c) => c.pt.toLowerCase() === pt.toLowerCase()) ?? { pt, same: esc(pt), related: null, label: pt.toLowerCase(), lay: esc(pt.toLowerCase()) };

export const isArStatement = (st) => /undesirable|adverse reaction/i.test(st.heading ?? '');

// Sets each IB reaction against a CCDS version.
export function ibAgainstCcds(ib, version) {
  const P = pooled(ib), sts = version?.statements ?? [];
  const ar = sts.filter(isArStatement), other = sts.filter((s) => !isArStatement(s));
  const hit = (list, re) => list.filter((s) => new RegExp(re, 'i').test(s.text));
  const rows = P.rows.map((r) => {
    const c = conceptOf(r.pt);
    const exact = hit(ar, `\\b(?:${c.same})`), near = c.related ? hit(ar, `\\b(?:${c.related})`) : [];
    const warn = hit(other, `\\b(?:${c.same})`).concat(c.related ? hit(other, `\\b(?:${c.related})`) : []);
    const freq = `${r.category} (${r.n} of ${r.N}, ${r.pct.toFixed(1)}%${r.cpct != null ? `; control ${r.c} of ${r.C}, ${r.cpct.toFixed(1)}%` : ''})`;
    let status, advice;
    if (exact.length) { status = 'listed'; advice = `In the undesirable effects (${exact.map((s) => s.key).join(', ')}). Check the frequency there is ${r.category.toLowerCase()}.`; }
    else if (near.length) {
      const word = (near[0].text.match(new RegExp(`\\b(?:${c.related})\\w*`, 'i')) ?? [''])[0];
      status = 'worded'; advice = `The CCDS says “${word}”; the IB says “${r.pt.toLowerCase()}”. Agree one term, or group them (for example “${c.label} (including ${word.toLowerCase()})”), so the IB, the CCDS and the label count the same cases.`;
    } else if (warn.length) { status = 'warning-only'; advice = `Only in ${[...new Set(warn.map((s) => s.heading))].join(', ').toLowerCase()} (${[...new Set(warn.map((s) => s.key))].join(', ')}). A warning does not list the reaction: add it to the undesirable effects with its frequency, ${r.category.toLowerCase()}. The warning stays.`; }
    else { status = 'missing'; advice = `Not in the CCDS. Add it to the undesirable effects as ${r.category.toLowerCase()}${/thrombo|embol|hepat|zoster|infection/i.test(r.pt) ? ', and ask the labelling committee whether it also needs a warning' : ''}.`; }
    const rsiNote = r.inRsi ? 'In the RSI: expected for SUSAR reporting in trials.' : 'Not in the RSI: the RSI lists only the reactions expected to be serious; the CCDS lists every reaction, serious or not.';
    return { ...r, freq, status, advice, rsiNote, placeboNote: r.notAbovePlacebo ? 'Not more frequent than in the control arms: the IB’s judgement that it is a reaction needs another reason (dose response, mechanism, timing or rechallenge).' : '' };
  });
  // CCDS reactions the IB's tables do not support
  const ibConcepts = rows.map((r) => conceptOf(r.pt));
  const words = [...new Set(ar.flatMap((s) => (s.terms?.smpc ?? s.terms?.pi ?? []).map((t) => t.split('|')[0])))];
  const ccdsOnly = words.filter((w) => !ibConcepts.some((c) => new RegExp(`^(?:${c.same})$`, 'i').test(w) || (c.related && new RegExp(`^(?:${c.related})$`, 'i').test(w))))
    .map((w) => ({ term: w, advice: `In the CCDS, but no IB table lists “${w}” as a reaction. Find the source (pooled phase 3 data, post-marketing reports, the class) and keep it only with evidence; if the evidence holds, the next IB edition should list it too.` }));
  return { rows, ccdsOnly, N: P.N, C: P.C, counts: Object.fromEntries(['listed', 'worded', 'warning-only', 'missing'].map((k) => [k, rows.filter((r) => r.status === k).length])) };
}

// Adds the IB's reactions that the CCDS lacks to a draft version, as one undesirable-effects
// statement grouped by frequency. Statements worded differently are left to the writer.
export function draftFromIb(ccds, ib) {
  const cur = (ccds.versions ?? []).filter((v) => v.status === 'effective').at(-1) ?? null;
  const res = ibAgainstCcds(ib, cur);
  const add = res.rows.filter((r) => r.status === 'missing' || r.status === 'warning-only');
  if (!add.length) throw new Error('Every reaction in the IB is already in the undesirable effects of the CCDS.');
  const d = startDraft(ccds);
  const model = d.statements.find(isArStatement);
  const byCat = CIOMS_ORDER.map((cat) => [cat, add.filter((r) => r.category === cat)]).filter(([, l]) => l.length);
  const text = `Further adverse reactions from the clinical trials (IB edition ${ib.edition}, ${res.N} participants on ${ib.product?.name ?? 'the product'}): ${byCat.map(([cat, l]) => `${cat.toLowerCase()}: ${l.map((r) => conceptOf(r.pt).label).join(', ')}`).join('; ')}.`;
  const st = {
    key: `ar-ib${ib.edition}`, heading: model?.heading ?? 'Undesirable effects', text, ccsi: true,
    targets: model?.targets ?? { pi: ['6.1'], mg: [], smpc: ['4.8'], pl: ['pl4'] },
    terms: Object.fromEntries(['pi', 'smpc', 'mg', 'pl'].map((k) => [k, add.map((r) => { const c = conceptOf(r.pt); return k === 'mg' || k === 'pl' ? c.lay : c.same.split('|')[0]; })])),
    source: { ib: ib.edition, product: ib.product?.name ?? '' },
  };
  d.statements = d.statements.filter((s) => s.key !== st.key);
  const at = d.statements.findIndex(isArStatement);
  d.statements.splice(at >= 0 ? at + 1 : d.statements.length, 0, st);
  const line = `Adverse reactions added from IB edition ${ib.edition} (${ib.releaseDate ?? ''}): ${add.map((r) => `${conceptOf(r.pt).label} (${r.category.toLowerCase()})`).join(', ')}.`;
  d.note = d.note?.trim() ? `${d.note.trim()} ${line}` : line;
  return { draft: d, statement: st, added: add.map((r) => r.pt) };
}
