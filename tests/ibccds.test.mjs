// From the IB to the CCDS: Ostrevia IB edition 4 against CCDS 3.0.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { parseIbFile, pooled, ibAgainstCcds, draftFromIb, cioms } from '../src/engine/ibccds.js';
import { currentVersion, draftVersion, impactOf } from '../src/engine/ccds.js';

let n = 0;
const t = (name, fn) => { try { fn(); n++; } catch (e) { console.error('FAIL', name); throw e; } };
const text = readFileSync(new URL('../src/data/ib-ostrevia-ed4.json', import.meta.url), 'utf8');
const samples = JSON.parse(readFileSync(new URL('../src/packs/core/samples.json', import.meta.url), 'utf8'));
const ccds = () => JSON.parse(JSON.stringify(samples.find((s) => s.id === 'ostrevia-ccds').ccds));
const ib = parseIbFile(text);

t('reads an IB file and rejects others', () => {
  assert.equal(ib.edition, 4);
  assert.throws(() => parseIbFile('{"format":"protocol-builder/rsi","schema":1}'), /not an Investigator/);
  assert.throws(() => parseIbFile({ format: 'protocol-builder/ib', schema: 1, adr: [] }), /no adverse reaction tables/);
});

t('pools the four tables: 620 on lumiravostat, 170 on placebo', () => {
  const p = pooled(ib);
  assert.equal(p.N, 620); assert.equal(p.C, 170);
  const by = Object.fromEntries(p.rows.map((r) => [r.pt, r]));
  assert.equal(by['Upper respiratory tract infection'].category, 'Very common');
  assert.equal(by['Alanine aminotransferase increased'].n, 22);
  assert.equal(by['Deep vein thrombosis'].category, 'Uncommon');
  assert.equal(by['Herpes zoster'].inRsi, false);
  assert.equal(by['Deep vein thrombosis'].inRsi, true);
  assert.equal(cioms(10), 'Very common'); assert.equal(cioms(0.99), 'Uncommon');
});

t('sets each reaction against CCDS 3.0', () => {
  const r = ibAgainstCcds(ib, currentVersion(ccds()));
  const st = Object.fromEntries(r.rows.map((x) => [x.pt, x.status]));
  assert.deepEqual(st, { 'Upper respiratory tract infection': 'worded', 'Alanine aminotransferase increased': 'warning-only', 'Herpes zoster': 'warning-only', 'Deep vein thrombosis': 'warning-only' });
  assert.match(r.rows[0].advice, /nasopharyngitis/);
  assert.deepEqual(r.ccdsOnly.map((x) => x.term), ['headache', 'nausea', 'acne']);
  assert.equal(r.rows.find((x) => x.pt === 'Upper respiratory tract infection').notAbovePlacebo, false);
});

t('adds the missing reactions to a draft, grouped by frequency, and the impact shows it', () => {
  const c = ccds();
  const { draft, statement, added } = draftFromIb(c, ib);
  assert.equal(draft.v, '4.0'); assert.equal(draftVersion(c).v, '4.0');
  assert.equal(added.length, 3);
  assert.match(statement.text, /common: alanine aminotransferase increased, herpes zoster; uncommon: deep vein thrombosis/);
  assert.deepEqual(statement.terms.pl, ['liver test|liver enzyme', 'shingles', 'blood clot']);
  assert.match(draft.note, /IB edition 4/);
  const imp = impactOf(currentVersion(c), draft, []);
  assert.deepEqual(imp.map((x) => [x.change, x.st.key]), [['added', 'ar-ib4']]);
  // with the draft in place, the reactions now count as listed
  const after = ibAgainstCcds(ib, draft);
  assert.equal(after.counts['warning-only'], 0);
  assert.equal(after.counts.listed, 3);
  assert.throws(() => { c.versions.find((v) => v.v === '4.0').status = 'effective'; c.versions[0].status = 'superseded'; draftFromIb(c, ib); }, /already in the undesirable effects/);
});

console.log(`ibccds: ${n} passed`);
