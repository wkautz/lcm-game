// judge.js: decides whether a typed guess names a puzzle's trait.
// Used by the game (index.html) and by tools/check-puzzles.mjs, so both
// always agree. You should not need to edit this file to add a puzzle.
//
// How a guess is judged, using the puzzle's `answer` rules:
//   1. If the guess contains any `reject` phrase       -> "no"
//   2. If every `accept` group has a match in the guess -> "ok"
//   3. If the guess contains any `near` word             -> "near" (no mistake charged)
//   4. Otherwise                                         -> "no"
//
// Matching is case-insensitive and matches the START of words, so "seed"
// matches "seeds" and "seeded", and "eat" matches "eats" and "eaten", but
// "edible" does not match "inedible". Multi-word phrases ("not edible") work too.
(function (root) {
  function normalise(text) {
    return ' ' + String(text).toLowerCase()
      .replace(/[‘’]/g, "'")
      .replace(/[^a-z0-9' ]+/g, ' ')
      .replace(/\s+/g, ' ')
      .trim() + ' ';
  }

  function contains(normalisedGuess, phrase) {
    const p = normalise(phrase).trim();
    return p.length > 0 && normalisedGuess.includes(' ' + p);
  }

  function judge(guess, rules) {
    const g = normalise(guess);
    if ((rules.reject || []).some(p => contains(g, p))) return 'no';
    const accept = rules.accept || [];
    if (accept.length && accept.every(group => group.some(p => contains(g, p)))) return 'ok';
    if ((rules.near || []).some(p => contains(g, p))) return 'near';
    return 'no';
  }

  const api = { judge, normalise };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.LCDJudge = api;
})(typeof window !== 'undefined' ? window : globalThis);
