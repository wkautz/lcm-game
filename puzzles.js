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
  date: '2026-11-26',
  groupA: [
    { name: 'TV remote',      why: 'Two AAs in the back.' },
    { name: 'Wall clock',     why: 'A single AA keeps most of them ticking for months.' },
    { name: 'Torch',          why: 'The batteries live in the handle.' },
    { name: 'Kitchen scales', why: 'Usually a coin cell or a couple of AAAs underneath.' },
  ],
  groupB: [
    { name: 'Microwave',      odd: true,  why: 'Mains only. A power cut stops it dead.' },
    { name: 'Robot vacuum',   odd: false, why: 'Runs on a rechargeable battery, and drives itself back to its dock to charge.' },
    { name: 'Cordless kettle', odd: true, why: '“Cordless” only means it lifts off its base. The base still plugs into the wall.' },
    { name: 'Cordless drill', odd: false, why: 'Runs on a clip-on rechargeable battery pack.' },
  ],
  answer: {
    lead: 'Group A are all',
    label: 'Battery powered',
    accept: [
      ['batter', 'aa', 'aaa', 'coin cell', 'rechargeable', 'no plug', 'not plugged', "don't plug", 'dont plug',
       'unplugged', 'without being plug', 'without plug', 'no need to plug', 'no cord', 'no wire', 'without a plug', 'not mains', 'no mains'],
    ],
    near: ['cordless', 'wireless', 'portable', 'electric', 'power', 'charg'],
    nearMessage: 'Close. What do they run on?',
    reject: ['no batter', 'not batter', 'without batter', 'batteryless'],
    examples: {
      ok:   ['batteries', 'battery powered', 'they run on batteries', 'they work without being plugged in', 'no plug', 'AA batteries'],
      near: ['cordless', 'electrical', 'they need power', 'wireless'],
      no:   ['things in a kitchen', 'no batteries', 'they tell the time'],
    },
  },
  hints: [
    'Think about what happens in a power cut.',
    'Robot vacuum has the trait, so it is ruled out of group B.',
    'Two words: B _ _ _ _ _ _   P _ _ _ _ _ _',
  ],
  hint2RulesOut: 'Robot vacuum',
  trivia: 'The AA battery size dates back to 1907, decades before the TV remote it now lives in.',
},

{
  id: 2,
  date: '2026-11-27',
  groupA: [
    { name: 'Ramen',          why: 'Instant noodles: a block of fried noodles and a flavour sachet.' },
    { name: 'Coffee',         why: 'Freeze-dried granules that dissolve in hot water.' },
    { name: 'Mac and cheese', why: 'Microwave pots: just add water and stir.' },
    { name: 'Mashed potato',  why: 'Dried potato flakes that turn into mash with boiling water.' },
  ],
  groupB: [
    { name: 'Croissant', odd: true,  why: 'Hours of folding butter into dough. Nothing instant about it.' },
    { name: 'Porridge',  odd: false, why: 'Instant oat sachets: add hot water or milk.' },
    { name: 'Steak',     odd: true,  why: 'No powder, no sachet. You just have to cook it.' },
    { name: 'Gravy',     odd: false, why: 'Gravy granules: stir into boiling water.' },
  ],
  answer: {
    lead: 'Group A all have',
    label: 'An instant version',
    accept: [
      ['instant', 'just add water', 'add water', 'add hot water', 'add boiling water', 'freeze dried', 'dehydrated', 'granule', 'sachet'],
    ],
    near: ['quick', 'fast', 'powder', 'processed', 'convenien', 'ready', 'microwave', 'packet', 'hot water'],
    nearMessage: 'Close. What do you call the quickest possible version of each one?',
    reject: ['not instant', 'no instant'],
    examples: {
      ok:   ['instant', 'they come in instant versions', 'you can just add water', 'you can buy them freeze dried', 'instant food'],
      near: ['convenience food', 'quick to make', 'powdered', 'they come in packets'],
      no:   ['comfort food', 'carbs', 'hot food', 'no instant version'],
    },
  },
  hints: [
    'Think about the fastest way to make each one.',
    'Gravy has the trait, so it is ruled out of group B.',
    'One word: I _ _ _ _ _ _',
  ],
  hint2RulesOut: 'Gravy',
  trivia: 'Instant noodles were invented in Japan in 1958 by Momofuku Ando, the founder of Nissin.',
},

{
  id: 3,
  date: '2026-11-28',
  groupA: [
    { name: 'Theme park', why: 'Roller coasters.' },
    { name: 'Pub',        why: 'Beer mats, also known as coasters.' },
    { name: 'Office',     why: 'Coasters under the mugs, and that colleague who coasts.' },
    { name: 'Harbour',    why: 'Coasters are small cargo ships that sail between ports along the coast.' },
  ],
  groupB: [
    { name: 'Ski resort', odd: false, why: 'Many have an alpine coaster: a toboggan on rails that runs down the mountain.' },
    { name: 'Beach',      odd: true,  why: 'All coast, no coaster.' },
    { name: 'Cinema',     odd: true,  why: 'Cup holders, not coasters.' },
    { name: 'Bike shop',  odd: false, why: 'Sells bikes with coaster brakes: pedal backwards to stop.' },
  ],
  answer: {
    lead: 'Group A all have',
    label: 'Coasters',
    accept: [
      ['coaster'],
    ],
    near: ['coast', 'roller', 'ride', 'mat', 'drink', 'ship', 'boat'],
    nearMessage: 'Close. Find the one word that fits every place.',
    reject: ['no coaster', 'not coaster', 'without coaster'],
    examples: {
      ok:   ['coasters', 'they all have coasters', 'a coaster', 'Coasters!', 'roller coasters'],
      near: ['they are on the coast', 'drinks mats', 'boats'],
      no:   ['places you go for fun', 'no coasters', 'buildings'],
    },
  },
  hints: [
    'It’s one word with several meanings.',
    'Ski resort has the trait, so it is ruled out of group B.',
    'One word: C _ _ _ _ _ _ _',
  ],
  hint2RulesOut: 'Ski resort',
  trivia: 'Roller coasters grew out of 17th-century Russian ice slides, which is why French and Spanish still call them “Russian mountains”.',
},

{
  id: 4,
  date: '2026-11-29',
  groupA: [
    { name: 'Magnolia',       why: 'Tom Cruise plays motivational speaker Frank Mackey, a role that earned him an Oscar nomination.' },
    { name: 'The Outsiders',  why: 'An early small role as Steve Randle, alongside Patrick Swayze and Rob Lowe.' },
    { name: 'Tropic Thunder', why: 'Tom Cruise, unrecognisable under a bald cap as studio boss Les Grossman.' },
    { name: 'Legend',         why: 'Ridley Scott’s 1985 fantasy, with Tom Cruise as the hero, Jack.' },
  ],
  groupB: [
    { name: 'The Bourne Identity',          odd: true,  why: 'A spy thriller starring Matt Damon. No Tom Cruise.' },
    { name: 'Austin Powers in Goldmember',  odd: false, why: 'A cameo from Tom Cruise as himself, playing Austin Powers in the film-within-a-film.' },
    { name: 'Interview with the Vampire',   odd: false, why: 'Tom Cruise plays the vampire Lestat, opposite Brad Pitt.' },
    { name: 'Speed',                        odd: true,  why: 'Keanu Reeves and Sandra Bullock. No Tom Cruise.' },
  ],
  answer: {
    lead: 'Group A all feature',
    label: 'Tom Cruise',
    accept: [
      ['cruise'],
    ],
    near: ['actor', 'star', 'cameo', 'same person', 'celebrity', 'tom'],
    nearMessage: 'Close. Which actor, exactly?',
    reject: ['no tom cruise', 'not tom cruise', 'without tom cruise', 'no cruise', 'without cruise'],
    examples: {
      ok:   ['Tom Cruise', 'tom cruise is in them', 'they all have Tom Cruise in them', 'cruise'],
      near: ['the same actor', 'a famous star', 'a cameo', 'Tom Hanks'],
      no:   ['films from the 80s', 'action films', 'no Tom Cruise', 'Brad Pitt'],
    },
  },
  hints: [
    'Think about who’s on screen, not what the films are about.',
    'Interview with the Vampire has the trait, so it is ruled out of group B.',
    'Two words: T _ _   C _ _ _ _ _',
  ],
  hint2RulesOut: 'Interview with the Vampire',
  trivia: 'For Mission: Impossible – Ghost Protocol (2011), Tom Cruise climbed the outside of the Burj Khalifa himself.',
},

{
  id: 5,
  date: '2026-11-30',
  groupA: [
    { name: 'Paper',    why: 'Made from wood pulp.' },
    { name: 'Cork',     why: 'Stripped from the bark of the cork oak, which grows it back.' },
    { name: 'Charcoal', why: 'Wood burned with very little air.' },
    { name: 'Viscose',  why: 'A fabric spun from dissolved wood pulp.' },
  ],
  groupB: [
    { name: 'Bamboo',     odd: true,  why: 'A giant grass, not a tree.' },
    { name: 'Cellophane', odd: false, why: 'Looks like plastic, but it’s made from wood cellulose.' },
    { name: 'Cotton',     odd: true,  why: 'The fluffy fibre from the seed pods of a shrub, not a tree.' },
    { name: 'Amber',      odd: false, why: 'Fossilised tree resin.' },
  ],
  answer: {
    lead: 'Group A are all',
    label: 'Made from trees',
    accept: [
      ['tree', 'wood', 'timber', 'lumber', 'bark', 'pulp', 'forest'],
    ],
    near: ['plant', 'natural', 'cellulose', 'organic', 'fibre', 'fiber', 'renewable', 'biodegradable'],
    nearMessage: 'Close. Be more specific about where they come from.',
    reject: ['not from tree', 'no tree', 'not tree', 'not wood', 'not made from wood'],
    examples: {
      ok:   ['made from trees', 'they come from trees', 'wood', 'tree products', 'made from wood pulp'],
      near: ['made from plants', 'natural materials', 'cellulose', 'biodegradable'],
      no:   ['flammable', 'they are brown', 'not from trees', 'man-made'],
    },
  },
  hints: [
    'Think about where each one comes from.',
    'Amber has the trait, so it is ruled out of group B.',
    'Two words: F _ _ _   T _ _ _ _',
  ],
  hint2RulesOut: 'Amber',
  trivia: 'A cork oak can have its bark stripped roughly every nine years and survive every harvest.',
},

{
  id: 6,
  date: '2026-12-01',
  groupA: [
    { name: 'Switzerland', why: 'Surrounded by France, Germany, Austria, Liechtenstein and Italy.' },
    { name: 'Bolivia',     why: 'Lost its coastline to Chile in the War of the Pacific, but still keeps a navy on Lake Titicaca.' },
    { name: 'Mongolia',    why: 'Squeezed between Russia and China.' },
    { name: 'Ethiopia',    why: 'Became landlocked when Eritrea won independence in 1993.' },
  ],
  groupB: [
    { name: 'Slovenia',               odd: true,  why: 'Has a short stretch of Adriatic coast, under 50 km long.' },
    { name: 'Paraguay',               odd: false, why: 'Landlocked, though rivers link it to the Atlantic.' },
    { name: 'Austria',                odd: false, why: 'Landlocked since it lost its coast at the end of the First World War.' },
    { name: 'Bosnia and Herzegovina', odd: true,  why: 'A sliver of coast, about 20 km, around the town of Neum.' },
  ],
  answer: {
    lead: 'Group A are all',
    label: 'Landlocked',
    accept: [
      ['landlocked', 'land locked', 'land-locked', 'no coast', 'no sea', 'no ocean', 'without a coast', 'no access to the sea',
       'not on the sea', 'not by the sea', 'surrounded by land', 'no beach', 'no seaside'],
    ],
    near: ['inland', 'mountain', 'border', 'neighbour', 'neighbor'],
    nearMessage: 'Close. Think about what they’re missing.',
    reject: ['not landlocked', 'not land locked'],
    examples: {
      ok:   ['landlocked', 'they have no coastline', 'no access to the sea', 'surrounded by land', 'Land-locked countries'],
      near: ['inland', 'mountainous', 'they border lots of countries'],
      no:   ['countries', 'big countries', 'not landlocked'],
    },
  },
  hints: [
    'Look at a map. What’s around their edges?',
    'Paraguay has the trait, so it is ruled out of group B.',
    'One word: L _ _ _ _ _ _ _ _ _',
  ],
  hint2RulesOut: 'Paraguay',
  trivia: 'Liechtenstein and Uzbekistan are doubly landlocked: every country around them is landlocked too.',
},

{
  id: 7,
  date: '2026-12-02',
  groupA: [
    { name: 'Sandwich',  why: 'The 4th Earl of Sandwich, who supposedly ate beef between bread at the card table.' },
    { name: 'Cardigan',  why: 'The 7th Earl of Cardigan, who led the Charge of the Light Brigade.' },
    { name: 'Leotard',   why: 'Jules Léotard, the French trapeze artist.' },
    { name: 'Saxophone', why: 'Adolphe Sax, the Belgian instrument maker who invented it.' },
  ],
  groupB: [
    { name: 'Nachos',    odd: false, why: 'Ignacio “Nacho” Anaya, who first served them in Mexico in the 1940s.' },
    { name: 'Tuxedo',    odd: true,  why: 'Named after a place: Tuxedo Park, New York.' },
    { name: 'Jacuzzi',   odd: false, why: 'The Jacuzzi brothers, Italian immigrants to California.' },
    { name: 'Hamburger', odd: true,  why: 'Named after a place: the city of Hamburg.' },
  ],
  answer: {
    lead: 'Group A are all',
    label: 'Named after people',
    accept: [
      ['named', 'name', 'called', 'eponym'],
      ['person', 'people', 'someone', 'man', 'men', 'inventor', 'creator', 'earl', 'surname', 'individual', 'eponym'],
    ],
    near: ['named', 'name', 'origin', 'histor', 'etymolog', 'invent'],
    nearMessage: 'Close. Named after what, exactly?',
    reject: ['named after a place', 'named after places', 'named after a city', 'named after cities', 'named after a town', 'not named after', 'not people', 'not a person'],
    examples: {
      ok:   ['named after people', 'named after a person', 'eponyms', 'they are named after their inventors', 'called after someone'],
      near: ['named after something', 'word origins', 'invented things'],
      no:   ['food and clothes', 'named after places', 'British things'],
    },
  },
  hints: [
    'Think about where the words come from.',
    'Jacuzzi has the trait, so it is ruled out of group B.',
    'Three words: N _ _ _ _   A _ _ _ _   P _ _ _ _ _',
  ],
  hint2RulesOut: 'Jacuzzi',
  trivia: 'Lord Raglan, the Earl of Cardigan’s commander in the Crimean War, gave his name to the raglan sleeve.',
},

{
  id: 8,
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
  id: 9,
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
  id: 10,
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
  id: 11,                     // next number up; shown to players as "Puzzle no. 4"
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
