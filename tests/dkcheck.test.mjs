// The diktat check (dkcheck.js): words lined up against the dictation, mistakes by kind.
// Run: node --test tests/dkcheck.test.mjs
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { checkDiktat } from '../dkcheck.js';

const S = ['Da vi vågnede, lå der stadig konfetti på gulvet.', 'Hvis det bliver koldt i morgen, tager jeg huen på.'];

test('a perfect dictation has no mistakes', () => {
  const r = checkDiktat(S, '1. Da vi vågnede, lå der stadig konfetti på gulvet.\n2. Hvis det bliver koldt i morgen, tager jeg huen på.');
  assert.deepEqual(r.counts, {});
  assert.equal(r.right, r.words);
});

test('nutids-r, spelling, capitals, commas and full stops are told apart', () => {
  const r = checkDiktat(S, '1. da vi vågnede lå der stadig konfeti på gulvet\n2. Hvis det bliver koldt i morgen, tage jeg huen på.');
  assert.deepEqual(r.counts, { stort: 1, komma: 1, stavning: 1, punktum: 1, 'nutids-r': 1 });
  const sub = r.ops.find((o) => o.cat === 'nutids-r');
  assert.equal(sub.wrote, 'tage'); assert.equal(sub.right, 'tager'); assert.equal(sub.s, 1);
});

test('free text is lined up against the whole dictation, and own words are flagged', () => {
  const r = checkDiktat(S, 'Der var konfetti fra i går. Hvis det er koldt tager hun hue på');
  assert.equal(r.paraphrase, true);
  const ok = checkDiktat(S, 'Da vi vågnede lå der stadig konfetti på gulvet. Hvis det bliver koldt i morgen tager jeg huen på.');
  assert.equal(ok.paraphrase, false);
  assert.equal(ok.counts.komma, 2);
});

test('the optional comma before at/hvis/… is not a mistake either way', () => {
  const F = ['Far siger, at vi skal huske tøj.'];
  assert.deepEqual(checkDiktat(F, '1. Far siger at vi skal huske tøj.').counts, {});
  assert.deepEqual(checkDiktat(['Jeg ved at han kommer.'], '1. Jeg ved, at han kommer.').counts, {});
  assert.deepEqual(checkDiktat(['Vi spiste, og bagefter gik vi.'], '1. Vi spiste og bagefter gik vi.').counts, { komma: 1 });
});
