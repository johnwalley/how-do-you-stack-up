import { buildClubs, parseCrew, searchClubs, summarise } from './clubs';
import results from './results.json';

const clubs = buildClubs(results);
const find = key => clubs.find(club => club.key === key);
const names = typed => searchClubs(clubs, typed).map(club => club.name);
const keys = name => parseCrew(name).clubs.map(club => club.key);

it('matches the different ways of writing a club', () => {
  const same = [
    'London, University of, Boat Club A',
    'University of London BC B',
    'University of London Boat Club',
  ];
  same.forEach(name => expect(keys(name)).toEqual(['london university']));
  expect(keys("Parr s Priory RC A")).toEqual(keys("Parr's Priory Rowing Club"));
  expect(keys('Mortlake, Anglian & Alpha BC D')).toEqual([
    'mortlake anglian and alpha',
  ]);
});

it('keeps clubs with similar names apart', () => {
  expect(keys('Thames RC A')).not.toEqual(keys('Upper Thames RC A'));
  expect(keys('Warwick BC')).not.toEqual(keys('Warwick University BC'));
  expect(keys('Jesus College BC (C)')).not.toEqual(
    keys('Jesus College (Oxford) Boat Club')
  );
});

it('splits composites into their clubs', () => {
  expect(parseCrew('City of Cambridge RC/St Neots RC')).toMatchObject({
    composite: true,
    clubs: [{ key: 'city of cambridge' }, { key: 'st neots' }],
  });
  expect(keys('QBC/KRC/TSS/LRC')).toEqual([
    'quintin',
    'kingston',
    'tideway scullers school',
    'london',
  ]);
  expect(parseCrew('Grosvenor Rowing Club, Chester A').composite).toBe(false);
});

it('finds a club for every crew', () => {
  const lost = results.filter(d => parseCrew(d.Name).clubs.length === 0);
  expect(lost.map(d => d.Name)).toEqual([]);
});

it('gives every club its own link and name', () => {
  expect(new Set(clubs.map(c => c.slug)).size).toBe(clubs.length);
  expect(new Set(clubs.map(c => c.name)).size).toBe(clubs.length);
});

it('finds Thames in every year', () => {
  const years = new Set(find('thames').crews.map(c => c.year));
  expect(years).toEqual(new Set(results.map(d => d.Year)));
});

it('puts the club that was typed first', () => {
  expect(names('Thames RC')[0]).toBe('Thames Rowing Club');
  expect(names('London RC')[0]).toBe('London Rowing Club');
});

it('understands abbreviations, word order and typos', () => {
  expect(names('CCRC')[0]).toBe('City of Cambridge Rowing Club');
  expect(names('ULBC')[0]).toBe('University of London Boat Club');
  expect(names('York Uni')[0]).toBe('University of York Boat Club');
  expect(names('Molsey')).toEqual(['Molesey Boat Club']);
  expect(names('zzzz')).toEqual([]);
});

it('summarises a club by the crews it entered itself', () => {
  expect(summarise(find('city of cambridge'))).toMatchObject({
    crews: 38,
    composites: 5,
    best: { index: 22, year: 2026 },
    fastest: { time: '19:25.1', year: 2026 },
  });
});
