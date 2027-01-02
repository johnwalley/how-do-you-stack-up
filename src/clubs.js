// Works out which club, or clubs, each crew in the results rowed for.
//
// The official results write the same club differently from year to year:
// "Thames RC A", "Thames Rowing Club A", "London, University of, Boat Club A".
// Each name is reduced to a key that ignores those differences. The aliases
// hold the cases that no rule can work out.
import {
  ALIASES,
  DISPLAY_NAMES,
  EXTRA_SEARCH_TERMS,
  UNKNOWN_CLUBS,
} from './clubAliases';

// Colleges that share a name with one at another university. These stay apart
// by university, and an entry that doesn't say which one is listed by itself.
const SHARED_COLLEGE_NAMES = new Set([
  'corpus christi college',
  'jesus college',
  'pembroke college',
  'st johns college',
  'trinity college',
  'university college',
  'wolfson college',
]);

const UNIVERSITIES = {
  c: 'Cambridge',
  cambridge: 'Cambridge',
  d: 'Durham',
  durham: 'Durham',
  o: 'Oxford',
  oxford: 'Oxford',
};

const COUNTRIES = 'Germany|Ireland|Sweden|France|Netherlands|SUI';

const CLUB_TYPES = /\b((amateur )?(rowing club|boat club|rc|bc)|arc)\b/g;

const fold = text =>
  text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/['’`]/g, '')
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();

const tidy = text => text.replace(/\s+/g, ' ').trim();

// Undo the commas that are part of a single club's name, so that any comma
// left over separates the clubs of a composite.
function rejoinCommas(name) {
  return tidy(name)
    .replace(/^School\/Junior /, '')
    .replace(
      /^([^,/]+), ((?:University|City) of), (.*)$/i,
      (_, place, kind, rest) => `${kind} ${place} ${rest}`
    )
    .replace(/^([^,/]+), The, /, '$1 ')
    .replace(/Mortlake, Anglian/g, 'Mortlake Anglian')
    .replace(/Kings School Ely, BC/, 'Kings School Ely BC')
    .replace(/(Grosvenor Rowing Club), Chester/, '$1')
    .replace(/(Peregrine Rowing Club), Cambridge/, '$1')
    .replace(new RegExp(`, (?:${COUNTRIES})\\b`, 'g'), '');
}

const stripCrewLetter = name => name.replace(/ [A-Z]$/, '');

function parseClub(text) {
  let university = null;
  let name = tidy(text).replace(/\s*\(([^)]*)\)/g, (_, inside) => {
    university = UNIVERSITIES[fold(inside)] || university;
    return '';
  });
  name = tidy(stripCrewLetter(tidy(name)));

  let key = fold(name)
    .replace(/\buni\b/g, 'university')
    .replace(/\bcoll\b/g, 'college')
    .replace(/\bsch\b/g, 'school')
    .replace(CLUB_TYPES, ' ');
  key = tidy(key)
    .replace(/^university of (?:the )?(.+)$/, '$1 university')
    .replace(/^the /, '')
    .replace(/ university (?:womens|women)$/, ' university');
  const ownKey = key;
  key = ALIASES[key] || key;

  if (university && SHARED_COLLEGE_NAMES.has(key)) {
    key = `${key} ${university.toLowerCase()}`;
    name = `${name.replace(/ (BC|Boat Club)$/, '')} (${university})`;
  }
  return { key, name, aliased: key !== ownKey && ownKey in ALIASES };
}

// A crew with no club that can be recognised has no clubs, and a composite can
// have just one if the others can't be.
export function parseCrew(crewName) {
  const parts = stripCrewLetter(rejoinCommas(crewName)).split(/[/,]/);
  const clubs = new Map();
  parts
    .map(part => parseClub(part))
    .filter(club => club.key && !UNKNOWN_CLUBS.has(club.key))
    .forEach(club => clubs.set(club.key, club));
  return { clubs: [...clubs.values()], composite: parts.length > 1 };
}

const expandName = name =>
  name
    .replace(/\bUni\b/, 'University')
    .replace(/\bColl\b/, 'College')
    .replace(/\bSch\b/, 'School')
    .replace(/\bARC\b/, 'Amateur Rowing Club')
    .replace(/(?!^)\bRC\b/, 'Rowing Club')
    .replace(/(?!^)\bBC\b/, 'Boat Club');

// The most recent spelling, as long as it is a full one.
function chooseName(spellings) {
  const score = ({ name, aliased, composite, year }) =>
    (aliased ? 0 : 4000) +
    (composite ? 0 : 2000) +
    (/club|society|school|centre/i.test(name) ? 1000 : 0) +
    (year - 2000);
  return spellings.reduce((best, s) => (score(s) > score(best) ? s : best))
    .name;
}

const SMALL_WORDS = new Set(['of', 'the', 'and', 'for']);

// "City of Cambridge Rowing Club" gives ccrc and cocrc, and ccbc and cocbc
// because clubs' own names and the results don't always agree on which it is.
function abbreviations(name) {
  const isClub = /(rowing|boat) club$/i.test(name);
  const words = fold(name.replace(/ (Amateur )?(Rowing|Boat) Club$/i, ''))
    .replace(/ (cambridge|oxford|durham)$/, match =>
      /\(/.test(name) ? '' : match
    )
    .split(' ');
  const swapped =
    words.length === 2 && words[1] === 'university'
      ? [words, [words[1], words[0]]]
      : [words];
  return swapped.flatMap(list => {
    const initials = [
      list.filter(w => !SMALL_WORDS.has(w)).map(w => w[0]).join(''),
      list.map(w => w[0]).join(''),
    ];
    return [...new Set(initials)].flatMap(i =>
      isClub ? [`${i}rc`, `${i}bc`, i] : [i]
    );
  }).filter(a => a.length > 1);
}

const toSlug = text => fold(text).replace(/ /g, '-');

const toSeconds = time => {
  const [minutes, seconds] = time.split(':');
  return 60 * +minutes + +seconds;
};

export function buildClubs(results) {
  const clubs = new Map();

  results.forEach(d => {
    const { clubs: crewClubs, composite } = parseCrew(d.Name);
    crewClubs.forEach(({ key, name, aliased }) => {
      if (!clubs.has(key)) clubs.set(key, { key, crews: [], spellings: [] });
      const club = clubs.get(key);
      club.spellings.push({ name, aliased, composite, year: d.Year });
      club.crews.push({
        index: d.Finish,
        year: d.Year,
        time: d.Time,
        composite,
      });
    });
  });

  return [...clubs.values()]
    .map(({ key, crews, spellings }) => {
      const name =
        DISPLAY_NAMES[key] || expandName(chooseName(spellings));
      return {
        key,
        slug: toSlug(key),
        name,
        crews,
        // Everything a person might type for this club.
        terms: [
          ...new Set([
            key,
            fold(name),
            ...spellings.map(s => fold(s.name)),
            ...(EXTRA_SEARCH_TERMS[key] || []),
          ]),
        ],
        abbreviations: [...new Set(abbreviations(name))],
      };
    })
    .sort((a, b) => a.name.localeCompare(b.name));
}

// Crews the club entered by itself come first; composites only count towards
// the best results of a club that has nothing else.
export function summarise(club) {
  const own = club.crews.filter(c => !c.composite);
  const counted = own.length ? own : club.crews;
  return {
    crews: own.length,
    composites: club.crews.length - own.length,
    best: counted.reduce((a, b) => (b.index < a.index ? b : a)),
    fastest: counted.reduce((a, b) =>
      toSeconds(b.time) < toSeconds(a.time) ? b : a
    ),
  };
}

// Whether two words are the same but for a slip or two: a letter missed,
// added or changed, or two swapped over.
function isTypo(typed, word) {
  const allowed = typed.length >= 8 ? 2 : typed.length >= 4 ? 1 : 0;
  if (!allowed || Math.abs(typed.length - word.length) > allowed) return false;

  let beforeLast = [];
  let last = Array.from({ length: word.length + 1 }, (_, j) => j);
  for (let i = 1; i <= typed.length; i++) {
    const row = [i];
    for (let j = 1; j <= word.length; j++) {
      const same = typed[i - 1] === word[j - 1];
      row[j] = Math.min(
        last[j] + 1,
        row[j - 1] + 1,
        last[j - 1] + (same ? 0 : 1)
      );
      if (
        i > 1 &&
        j > 1 &&
        typed[i - 1] === word[j - 2] &&
        typed[i - 2] === word[j - 1]
      ) {
        row[j] = Math.min(row[j], beforeLast[j - 2] + 1);
      }
    }
    beforeLast = last;
    last = row;
  }
  return last[word.length] <= allowed;
}

// Lower is better; null is no match.
function rank(club, query, words) {
  if (club.key === query.key) return 0;
  if (club.terms.includes(query.text)) return 0;
  if (club.abbreviations.includes(query.text)) return 1;
  if (club.terms.some(t => t.startsWith(query.text))) return 2;

  const termWords = club.terms.map(t => t.split(' '));
  const every = test =>
    termWords.some(list => words.every(w => list.some(x => test(w, x))));
  if (every((w, x) => x.startsWith(w))) return 3;
  if (query.text.length > 2 && club.abbreviations.some(a => a.startsWith(query.text)))
    return 4;
  if (every((w, x) => x.startsWith(w) || isTypo(w, x))) return 5;
  return null;
}

export function searchClubs(clubs, typed, limit = 8) {
  const text = fold(typed);
  if (!text) return [];
  const query = { text, key: parseClub(typed).key };
  const words = text.split(' ');

  const matches = clubs
    .map(club => ({ club, rank: rank(club, query, words) }))
    .filter(m => m.rank !== null);

  // Guesses at a misspelling only help when nothing matches as typed.
  const exact = matches.filter(m => m.rank < 5);
  return (exact.length ? exact : matches)
    .sort(
      (a, b) =>
        a.rank - b.rank || b.club.crews.length - a.club.crews.length
    )
    .slice(0, limit)
    .map(m => m.club);
}
