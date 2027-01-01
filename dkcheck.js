// Diktat check: compares what the child wrote with the dictation's sentences, word by word.
// Pure functions (no DOM, no state) so they can be tested in node.
//
// checkDiktat(sentences, written) → { ops, counts, words, right, paraphrase }
//   sentences: the dictation's sentences (from the task's FACIT)
//   written:   what the child wrote – either "1. …\n2. …" (one line per sentence, from the
//              app's diktat) or free text (then the whole text is lined up against the whole dictation)
//   ops: one entry per token, in order: { kind, right?, wrote?, s, cat? }
//     kind: 'ok' | 'case' (right word, wrong capital) | 'sub' (misspelt) | 'miss' (left out) | 'extra' (not in the dictation)
//     s:    the sentence it belongs to (0-based)
//     cat:  the error type: 'nutids-r' | 'stavning' | 'stort' | 'komma' | 'punktum' | 'mangler' | 'ekstra'

const TOKEN = /[\p{L}\p{N}'’-]+|[.,!?;:]/gu;
const isPunct = (t) => /^[.,!?;:]$/.test(t);
const tokens = (text) => text.match(TOKEN) || [];

function lev(a, b) {
  if (a === b) return 0;
  const m = a.length, n = b.length;
  let prev = Array.from({ length: n + 1 }, (_, j) => j);
  for (let i = 1; i <= m; i++) {
    const cur = [i];
    for (let j = 1; j <= n; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    prev = cur;
  }
  return prev[n];
}
// Close enough to be the same word misspelt: same first letter, and few letters off
// (short words only one letter, so "De" is not taken for "I")
const similar = (a, b) => {
  const x = a.toLowerCase(), y = b.toLowerCase();
  if (x[0] !== y[0]) return false;
  const len = Math.max(x.length, y.length);
  return lev(x, y) <= (len <= 5 ? 1 : Math.floor(len * 0.34));
};

// What kind of spelling mistake: a missing or extra present-tense -r, or anything else
function catOf(right, wrote) {
  const r = right.toLowerCase(), w = wrote.toLowerCase();
  if ((r.endsWith('r') && r.slice(0, -1) === w) || (w.endsWith('r') && w.slice(0, -1) === r)) return 'nutids-r';
  return 'stavning';
}

// Longest common subsequence on words (case-insensitive) and punctuation
function align(A, B) {
  const key = (t) => (isPunct(t) ? t : t.toLowerCase());
  const m = A.length, n = B.length;
  const L = Array.from({ length: m + 1 }, () => new Uint16Array(n + 1));
  for (let i = m - 1; i >= 0; i--) for (let j = n - 1; j >= 0; j--)
    L[i][j] = key(A[i].t) === key(B[j]) ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
  const raw = [];
  let i = 0, j = 0;
  while (i < m || j < n) {
    if (i < m && j < n && key(A[i].t) === key(B[j])) { raw.push({ a: A[i], b: B[j] }); i++; j++; }
    else if (j < n && (i >= m || L[i][j + 1] >= L[i + 1][j])) { raw.push({ b: B[j] }); j++; }
    else { raw.push({ a: A[i] }); i++; }
  }
  // between two matches: pair up left-out and extra words that look alike → a misspelling
  const ops = [];
  let k = 0;
  while (k < raw.length) {
    if (raw[k].a && raw[k].b) {
      const { a, b } = raw[k];
      ops.push(a.t === b ? { kind: 'ok', right: a.t, s: a.s } : { kind: 'case', right: a.t, wrote: b, s: a.s, cat: 'stort' });
      k++; continue;
    }
    const miss = [], extra = [];
    while (k < raw.length && !(raw[k].a && raw[k].b)) { if (raw[k].a) miss.push(raw[k].a); else extra.push(raw[k].b); k++; }
    const used = new Set();
    for (const a of miss) {
      const at = isPunct(a.t) ? -1 : extra.findIndex((b, x) => !used.has(x) && !isPunct(b) && similar(a.t, b));
      if (at >= 0) {
        used.add(at);
        const b = extra[at];
        ops.push(b.toLowerCase() === a.t.toLowerCase() ? { kind: 'case', right: a.t, wrote: b, s: a.s, cat: 'stort' }
          : { kind: 'sub', right: a.t, wrote: b, s: a.s, cat: catOf(a.t, b) });
      } else ops.push({ kind: 'miss', right: a.t, s: a.s, cat: a.t === ',' ? 'komma' : isPunct(a.t) ? 'punktum' : 'mangler' });
    }
    const s = miss[0]?.s ?? raw[k]?.a?.s ?? ops.at(-1)?.s ?? 0;
    extra.forEach((b, x) => { if (!used.has(x)) ops.push({ kind: 'extra', wrote: b, s, cat: b === ',' ? 'komma' : isPunct(b) ? 'punktum' : 'ekstra' }); });
  }
  return ops;
}

const START = new Set(['at', 'som', 'hvad', 'hvem', 'hvor', 'hvilken', 'hvilket', 'hvilke', 'hvis', 'hvorfor', 'hvordan', 'hvornår',
  'om', 'når', 'fordi', 'da', 'mens', 'selvom', 'før', 'indtil']);

export function checkDiktat(sentences, written) {
  const lines = (written || '').split('\n').map((l) => l.match(/^\s*(\d+)[.)]\s*(.*)$/)).filter(Boolean);
  let ops;
  if (lines.length && lines.length === sentences.length) {
    // one line per sentence: line up each sentence on its own
    ops = sentences.flatMap((sent, s) => align(tokens(sent).map((t) => ({ t, s })), tokens(lines[s][2])));
  } else {
    const clean = (written || '').replace(/^\s*\d+[.)]\s*/gm, '');
    ops = align(sentences.flatMap((sent, s) => tokens(sent).map((t) => ({ t, s }))), tokens(clean));
  }
  // The comma in front of a subordinate clause (startkomma: ", at …", ", hvis …") is optional
  // in Danish, so leaving it out – or putting it in – is not a mistake
  const word = (o) => (o.right ?? o.wrote ?? '').toLowerCase();
  ops = ops.filter((o, k) => {
    if (!((o.kind === 'miss' && o.right === ',') || (o.kind === 'extra' && o.wrote === ','))) return true;
    const next = ops.slice(k + 1).find((x) => !isPunct(x.right ?? x.wrote ?? ''));
    return !(next && START.has(word(next)));
  });
  const counts = {};
  ops.forEach((o) => { if (o.cat) counts[o.cat] = (counts[o.cat] || 0) + 1; });
  const wordsOps = ops.filter((o) => o.kind !== 'extra' && !isPunct(o.right));
  const right = wordsOps.filter((o) => o.kind === 'ok' || o.kind === 'case').length;
  return { ops, counts, words: wordsOps.length, right, paraphrase: wordsOps.length > 0 && right / wordsOps.length < 0.6 };
}

export { isPunct };
