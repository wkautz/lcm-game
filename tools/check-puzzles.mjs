// Checks puzzles.js for mistakes before you publish.
// Run from the repository folder:   node tools/check-puzzles.mjs
// Needs Node.js 18 or newer. Exits with an error if anything must be fixed.
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import vm from 'node:vm';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const sandbox = { window: {}, globalThis: {} };
sandbox.globalThis = sandbox;
vm.createContext(sandbox);
vm.runInContext(readFileSync(join(root, 'judge.js'), 'utf8'), sandbox, { filename: 'judge.js' });
vm.runInContext(readFileSync(join(root, 'puzzles.js'), 'utf8'), sandbox, { filename: 'puzzles.js' });
const { judge } = sandbox.window.LCDJudge;
const puzzles = sandbox.window.PUZZLES;

let errors = 0, warnings = 0;
const err = (p, msg) => { errors++; console.log(`  ✗ ${p}: ${msg}`); };
const warn = (p, msg) => { warnings++; console.log(`  ! ${p}: ${msg}`); };
const filled = v => typeof v === 'string' && v.trim().length > 0;

if (!Array.isArray(puzzles)) { console.log('puzzles.js must set window.PUZZLES to a list.'); process.exit(1); }

const ids = new Set(), dates = new Set();
for (const [n, p] of puzzles.entries()) {
  const tag = `Puzzle ${p.id ?? `#${n + 1} in the file`}`;
  console.log(`${tag} (${p.date ?? 'no date'})`);

  if (!Number.isInteger(p.id)) err(tag, 'id must be a whole number');
  else if (ids.has(p.id)) err(tag, `id ${p.id} is used twice`);
  ids.add(p.id);

  if (!/^\d{4}-\d{2}-\d{2}$/.test(p.date || '')) err(tag, "date must look like '2026-12-06'");
  else if (dates.has(p.date)) err(tag, `two puzzles share the date ${p.date}`);
  dates.add(p.date);

  const A = p.groupA || [], B = p.groupB || [];
  if (A.length !== 4) err(tag, `groupA needs exactly 4 items (has ${A.length})`);
  if (B.length !== 4) warn(tag, `groupB usually has 4 items (has ${B.length})`);
  for (const x of [...A, ...B]) {
    if (!filled(x.name)) err(tag, 'every item needs a name');
    if (!filled(x.why)) warn(tag, `"${x.name}" has no "why" text for the reveal`);
  }
  for (const x of B) if (typeof x.odd !== 'boolean') err(tag, `"${x.name}" in groupB needs odd: true or odd: false`);
  const names = [...A, ...B].map(x => (x.name || '').toLowerCase());
  const dup = names.find((x, i) => names.indexOf(x) !== i);
  if (dup) err(tag, `"${dup}" appears twice`);

  const odd = B.filter(x => x.odd);
  if (odd.length === 0) err(tag, 'groupB needs at least one odd one out (odd: true)');
  else if (odd.length === 1) warn(tag, 'only one odd one out, so "Solved" and "Clean sweep" mean the same thing');

  if (!Array.isArray(p.hints) || p.hints.length !== 3 || !p.hints.every(filled)) err(tag, 'hints must be a list of 3 non-empty hints');
  if (p.hint2RulesOut) {
    const r = B.find(x => x.name === p.hint2RulesOut);
    if (!r) err(tag, `hint2RulesOut "${p.hint2RulesOut}" doesn't match a groupB name exactly`);
    else if (r.odd) err(tag, `hint2RulesOut "${p.hint2RulesOut}" is an odd one out; it must be a decoy (odd: false)`);
  } else if (B.some(x => !x.odd)) warn(tag, 'no hint2RulesOut, so hint 2 rules nothing out');

  const a = p.answer || {};
  if (!filled(a.label)) err(tag, 'answer.label is missing');
  if (!Array.isArray(a.accept) || !a.accept.length || !a.accept.every(g => Array.isArray(g) && g.some(filled)))
    err(tag, "answer.accept must be a list of word groups, like [['seed'], ['edible', 'eat']]");
  else {
    const ex = a.examples || {};
    if (!ex.ok?.length) warn(tag, 'add answer.examples.ok so the checker can test your answer rules');
    for (const want of ['ok', 'near', 'no'])
      for (const guess of ex[want] || []) {
        const got = judge(guess, a);
        if (got !== want) err(tag, `the guess "${guess}" is judged "${got}" but the examples say "${want}"`);
      }
    const leaks = [...A, ...B].map(x => x.name).filter(nm => judge(nm, a) === 'ok');
    if (leaks.length) warn(tag, `typing an item name (${leaks.join(', ')}) counts as the right answer`);
  }

  if (p.sampleStats) for (const nm of Object.keys(p.sampleStats.found || {}))
    if (!odd.some(x => x.name === nm)) warn(tag, `sampleStats.found has "${nm}", which isn't an odd one out`);
}

// ---------- Release schedule ----------
const pad = n => String(n).padStart(2, '0');
const toIso = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const addDays = (iso, n) => { const [y, m, d] = iso.split('-').map(Number); return toIso(new Date(y, m - 1, d + n)); };
const today = toIso(new Date());
const dated = puzzles.filter(p => /^\d{4}-\d{2}-\d{2}$/.test(p.date || '')).slice().sort((a, b) => a.date < b.date ? -1 : 1);
console.log('\nRelease schedule');
for (const p of dated) {
  const when = p.date < today ? 'released' : p.date === today ? 'TODAY' : 'queued';
  console.log(`  ${p.date}  no. ${String(p.id).padEnd(3)} ${when.padEnd(9)} ${p.answer?.label ?? ''}`);
}
for (let i = 1; i < dated.length; i++) {
  const a = dated[i - 1], b = dated[i];
  if (b.id <= a.id) warn(`Puzzle ${b.id}`, `comes out after puzzle ${a.id} but has a lower number`);
  const expected = addDays(a.date, 1);
  if (b.date > expected && b.date > today) warn(`Puzzle ${b.id}`, `no new puzzle between ${a.date} and ${b.date}: players will see puzzle ${a.id} again on ${expected}`);
}
if (dated.length) {
  const last = dated[dated.length - 1];
  if (!dated.some(p => p.date === today)) warn('Schedule', `nothing is released today (${today}); players see the most recent earlier puzzle`);
  const [ly, lm, ld] = last.date.split('-').map(Number), [ty, tm, td] = today.split('-').map(Number);
  const daysLeft = Math.round((new Date(ly, lm - 1, ld) - new Date(ty, tm - 1, td)) / 864e5);
  const nextId = Math.max(...puzzles.map(p => p.id).filter(Number.isInteger)) + 1;
  const nextDate = last.date < today ? addDays(today, 1) : addDays(last.date, 1);
  console.log(`\n${daysLeft > 0 ? `Queued until ${last.date} (${daysLeft} day${daysLeft === 1 ? '' : 's'} after today).` : 'Nothing is queued after today.'}`);
  console.log(`Next free date: ${nextDate}, puzzle no. ${nextId}.`);
  if (daysLeft < 3) warn('Schedule', `only ${Math.max(daysLeft, 0)} day${daysLeft === 1 ? '' : 's'} of puzzles queued after today`);
}

console.log(`\n${puzzles.length} puzzles checked: ${errors} error${errors === 1 ? '' : 's'}, ${warnings} warning${warnings === 1 ? '' : 's'}.`);
if (errors) { console.log('Fix the errors (✗) before publishing.'); process.exit(1); }
