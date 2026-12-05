// puzzles.js: every Lowest Common Denominator puzzle lives here.
//
// TO ADD A PUZZLE: copy the TEMPLATE at the bottom of this file, paste it
// above the closing `];`, fill it in, then run:
//     node tools/check-puzzles.mjs
// The checker catches typos, missing fields and answer rules that don't
// behave the way your examples say they should.
//
// Puzzles go live on their `date` (the player's local date). The landing page
// shows the newest puzzle whose date has arrived; older ones go in the archive.
// Add #preview to the URL to see future puzzles while testing.

window.PUZZLES = [

{
  id: 1,
  date: '2026-12-03',
  groupA: [
    { name: 'Banana',        why: 'The black specks in the middle are tiny seeds, eaten with the flesh.' },
    { name: 'Fig',           why: 'That crunch is hundreds of tiny seeds.' },
    { name: 'Strawberry',    why: 'Around 200 seeds sit on the outside, and you eat every one.' },
    { name: 'Passion fruit', why: 'The pulp clings to crunchy black seeds you eat whole.' },
  ],
  groupB: [
    { name: 'Papaya',    odd: true,  why: 'The black seeds are scooped out and thrown away.' },
    { name: 'Mango',     odd: true,  why: 'One big, hard stone you cut around.' },
    { name: 'Blueberry', odd: false, why: 'Tiny soft seeds you swallow without noticing.' },
    { name: 'Kiwi',      odd: false, why: 'The ring of black seeds is eaten with the flesh.' },
  ],
  answer: {
    lead: 'Group A all have',
    label: 'Edible seeds',
    accept: [
      ['seed', 'pip'],
      ['edible', 'eat', 'consum', 'swallow', 'chew', 'crunch'],
    ],
    near: ['seed', 'pip'],
    nearMessage: 'Close. Every fruit here has seeds, so be more specific.',
    reject: ['inedible', 'not edible', "can't eat", 'cant eat', "don't eat", 'dont eat', 'not eat', 'no seed', 'seedless', 'uneaten'],
    examples: {
      ok:   ['edible seeds', 'you eat the seeds', 'seeds that you can eat', 'Edible pips'],
      near: ['seeds', 'they have seeds', 'small seeds'],
      no:   ['yellow', 'inedible seeds', 'seedless', 'grow on trees'],
    },
  },
  hints: [
    'Forget the skin and colour. Think about what happens when you take a bite.',
    'Blueberry has the trait, so it is ruled out of group B.',
    'Two words: E _ _ _ _ _ _   S _ _ _ _',
  ],
  hint2RulesOut: 'Blueberry',
  trivia: 'Botanically, each “seed” on a strawberry is a separate tiny fruit with its own seed inside.',
  sampleStats: { solved: 74, cleanSweep: 35, found: { Papaya: 41, Mango: 68 } },
},

{
  id: 2,
  date: '2026-12-04',
  groupA: [
    { name: 'Broccoli',    why: 'Each head is a cluster of unopened flower buds. Leave it too long and it blooms yellow.' },
    { name: 'Cauliflower', why: 'The white curd is a dense mass of flower buds that never developed.' },
    { name: 'Artichoke',   why: 'An unopened thistle flower. Left on the plant, it blooms purple.' },
    { name: 'Capers',      why: 'The pickled flower buds of a Mediterranean shrub.' },
  ],
  groupB: [
    { name: 'Asparagus',        odd: true,  why: 'A young shoot, cut before it grows into a feathery fern.' },
    { name: 'Cloves',           odd: false, why: 'Dried flower buds from an evergreen tree.' },
    { name: 'Brussels sprouts', odd: true,  why: 'Buds, but leaf buds: each one is a tiny cabbage.' },
    { name: 'Leek',             odd: true,  why: 'Tightly wrapped layers of leaf bases.' },
  ],
  answer: {
    lead: 'Group A are all',
    label: 'Flower buds',
    accept: [
      ['flower', 'blossom', 'bloom', 'inflorescence', 'floret', 'petal'],
    ],
    near: ['bud'],
    nearMessage: 'Close. Be more specific about what kind.',
    reject: ['not flower', 'not a flower', 'not the flower', 'no flower', 'non flower'],
    examples: {
      ok:   ['flower buds', 'they are flowers', 'unopened blossoms', 'we eat the flower'],
      near: ['buds', 'they are all buds'],
      no:   ['green vegetables', 'not flowers', 'leaves'],
    },
  },
  hints: [
    'Think botany. Which part of the plant ends up on your plate?',
    'Cloves have the trait, so they are ruled out of group B.',
    'Two words: F _ _ _ _ _   B _ _ _',
  ],
  hint2RulesOut: 'Cloves',
  trivia: '“Clove” comes from the Latin clavus, meaning nail, because of the bud’s shape.',
  sampleStats: { solved: 58, cleanSweep: 19, found: { Asparagus: 49, 'Brussels sprouts': 27, Leek: 52 } },
},

{
  id: 3,
  date: '2026-12-05',
  groupA: [
    { name: 'Pigeon',      why: '<u>Pig</u>eon' },
    { name: 'Beagle',      why: 'B<u>eagle</u>' },
    { name: 'Antelope',    why: '<u>Ant</u>elope' },
    { name: 'Caterpillar', why: '<u>Cat</u>erpillar' },
  ],
  groupB: [
    { name: 'Elephant',  odd: false, why: 'Eleph<u>ant</u>' },
    { name: 'Chameleon', odd: true,  why: 'Looks like it hides a camel, but the letters don’t line up.' },
    { name: 'Wombat',    odd: false, why: 'Wom<u>bat</u>' },
    { name: 'Hamster',   odd: true,  why: 'Hides ham, and ham isn’t an animal.' },
  ],
  answer: {
    lead: 'Group A all have',
    label: 'A hidden animal',
    accept: [
      ['animal', 'creature', 'beast', 'critter'],
      ['hidden', 'hide', 'hiding', 'inside', 'contain', 'within', 'in the name', 'in their name', 'in its name',
       'in the word', 'spell', 'letters', 'another', 'smaller'],
    ],
    near: ['hidden', 'word', 'letters', 'spell'],
    nearMessage: 'Close. What exactly is hiding in there?',
    reject: [],
    examples: {
      ok:   ['hidden animal', 'contains another animal', 'an animal is hiding in the name', 'animal inside the word'],
      near: ['hidden words', 'a word inside the word'],
      no:   ['they are all animals', 'mammals', 'animal names'],
    },
  },
  hints: [
    'This one isn’t about biology.',
    'Wombat has the trait, so it is ruled out of group B.',
    'Two words: H _ _ _ _ _   A _ _ _ _ _',
  ],
  hint2RulesOut: 'Wombat',
  trivia: '“Chameleon” comes from the Greek for “ground lion”, so there is an animal in there after all, just not in English.',
  sampleStats: { solved: 61, cleanSweep: 33, found: { Chameleon: 55, Hamster: 39 } },
},

];

/* ---------------------------------------------------------------------------
TEMPLATE: copy everything between the lines, paste above the `];` above.

{
  id: 4,                      // next number up; shown to players as "Puzzle no. 4"
  date: '2026-12-06',         // goes live on this date (YYYY-MM-DD)
  groupA: [                   // exactly 4 items that all share the trait
    { name: '', why: '' },    // `why` is shown on the back of the tile in the reveal
    { name: '', why: '' },
    { name: '', why: '' },
    { name: '', why: '' },
  ],
  groupB: [                   // 4 items. odd: true = lacks the trait (an odd one out)
    { name: '', odd: true,  why: '' },   // at least 2 odd ones out, or "clean sweep" means nothing
    { name: '', odd: true,  why: '' },
    { name: '', odd: false, why: '' },   // odd: false = a decoy that has the trait too
    { name: '', odd: false, why: '' },
  ],
  answer: {
    lead: 'Group A all have',  // small text above the answer in the reveal
    label: '',                 // the answer as shown in the reveal
    accept: [                  // a guess is right if it matches one word from EVERY group
      ['', ''],
    ],
    near: [''],                // words that earn "close" (no mistake charged)
    nearMessage: 'Close. Be more specific.',
    reject: [''],              // phrases that always make a guess wrong ("not edible")
    examples: {                // the checker makes sure these are judged as labelled
      ok:   [''],
      near: [''],
      no:   [''],
    },
  },
  hints: [
    '',                        // hint 1: what kind of trait it is
    '',                        // hint 2: shown when the decoy below is ruled out
    '',                        // hint 3: the strongest nudge, like the word pattern
  ],
  hint2RulesOut: '',           // name of a group B decoy (odd: false)
  trivia: '',                  // one dry "pub fact" for the reveal
  // sampleStats: { solved: 60, cleanSweep: 30, found: { Name: 50 } },  // optional, prototype only
},
--------------------------------------------------------------------------- */
