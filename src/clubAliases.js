// Names that mean the same club but that no rule can match up. Each line gives
// a club's key (see clubs.js), then the other keys the results use for it.
const SAME_CLUB = {
  '1927': ['the 1927'],
  'aberdeen university': ['aubc', 'university rowing aberdeen'],
  army: ['royal army'],
  'aviron centralesupelec paris': ['aviron centralesupelec paris france'],
  'aviron grenoble': ['aviron grenoble reg'],
  baden: ['ruderclub baden'],
  'barnes bridge ladies': ['barnes bridge', 'bbl'],
  'barts and the london': [
    'st bartholomews and the royal london hospitals',
    'st barts and royal london hospital',
    'st barts and royal london hospitals',
  ],
  'belvoir zurich': ['belvoir ruderclub'],
  'bewl bridge': ['beb'],
  'caius college': ['caius'],
  cantabrigian: ['cantabridgian'],
  'champion of the thames': ['champions of the thames'],
  'city of bristol': ['bristol city'],
  'city of cambridge': ['cambridge city'],
  'city of sheffield': ['sheffield city', 'sheffield', 'csh'],
  'clare college': ['clare'],
  clydesdale: ['clydesdalerc'],
  'cus milano': ['cus milano lombardia'],
  'devils elbow': ['devil s elbow'],
  'emmanuel college': ['emmanuel'],
  'first and third trinity': ['1st and 3rd trinity'],
  'furnivall sculling club': ['furnivall', 'furnival sculling club'],
  'haberdashers monmouth school for girls': [
    'haberdashers monmouth girls school',
  ],
  'headington school oxford': ['headington school'],
  henley: ['novice henley'],
  'imperial college': ['senior imperial college'],
  'imperial college school of medicine': ['imperial college of medicine'],
  kingston: ['krc'],
  'leander club': ['leander'],
  'linacre college': ['linacre'],
  london: ['lrc'],
  'malmo roddklubb': ['malmo roddklubb sweden'],
  marlow: ['mar'],
  'medway towns': ['med'],
  mediterraneo: ['real club mediterraneo'],
  'metropolitan police': ['met police'],
  'mortlake anglian and alpha': ['mortlake', 'mortlakea and abc', 'maa'],
  'newcastle university': ['university newcastle university'],
  'nottingham and union': ['nottinghamnd union'],
  'oxford university lightweight': ['oxford university womens lwt'],
  'parrs priory': ['parr s priory'],
  peregrine: ['peregrine cambridge'],
  peterhouse: ['peterhouse college'],
  'queen mary university of london': [
    'queen mary college',
    'queen mary university london',
  ],
  'queens university belfast ladies': [
    'queens univ ladies',
    'queens university ladies',
  ],
  quintin: ['qbc'],
  raf: ['royal air force'],
  reading: ['rdg'],
  'robert gordon university': ['rgubc'],
  'roehampton university': ['roehampton university of surrey'],
  'royal holloway': ['royal holloway university'],
  'royal veterinary college': ['royal vet college'],
  rums: [
    'royal free and univ college medical school',
    'royal free and university college medical school',
  ],
  'ruder club potsdam': ['potsdam ev'],
  'ruderclub tegel': [
    'tegel',
    'tegel berlin',
    'ruder club tegel',
    'ruder club tegel 1886 e v',
  ],
  'rv treviris trier': ['ruderverein treviris trier'],
  'siegburger rv': ['siegburger ruderverein 1910'],
  'sir william borlases grammar school': ['sir william borlases girls school'],
  'st cuthberts society': ['st cuthberts college'],
  'st georges medical school': [
    'st georges hospital',
    'st georges hospital med school',
  ],
  'st hild and st bede college': ['st hild and st bede'],
  'st hildas college': ['st hildas'],
  'star club': ['star'],
  'stratford upon avon': ['stratford'],
  'strathclyde park': ['strathclyde', 'scp'],
  'strathclyde university': ['strathcyde university'],
  'team keane sculling school': ['team keane'],
  thames: ['club thames', 'trc'],
  'thames tradesmens': ['thames tradesmen'],
  'tideway scullers school': ['tideway scullers', 'tideway ss', 'tss'],
  'trinity college': ['trintity college'],
  tyne: ['tyne amateur'],
  'tyrian club': ['ul tyrian club', 'tyrian'],
  'university college oxford': ['oxford university college'],
  'upper thames': ['utrc', 'utc'],
  'uppsala academic rowing society': ['uppsala a', 'uppsala ars'],
  'van mildert college': ['van mildert'],
  'warwick university': ['warwick boat university club'],
  'west of england university': ['west england university'],
  'wiener rv': ['wiener ruderverein'],
  'wycliffe college': ['wycliffe', 'wycliffe junior'],
  'x press': ['xpress'],
};

export const ALIASES = Object.fromEntries(
  Object.entries(SAME_CLUB).flatMap(([key, others]) =>
    others.map(other => [other, key])
  )
);

// Parts of a composite's name that don't say which club they mean.
export const UNKNOWN_CLUBS = new Set(['bul', 'cbr', 'sports', 'wlt', 'zch']);

// Used where the most recent official spelling would read badly.
export const DISPLAY_NAMES = {
  'barts and the london': 'Barts & The London Boat Club',
  'belvoir zurich': 'Belvoir Ruderclub Zürich',
  'caius college': 'Gonville & Caius College Boat Club',
  'champion of the thames': 'Champion of the Thames Rowing Club',
  'oxford university lightweight': "Oxford University Women's Lightweights",
  raf: 'Royal Air Force Rowing Club',
  rums: 'RUMS Boat Club',
  'ruderclub tegel': 'Ruderclub Tegel Berlin',
};

// Nicknames and abbreviations that can't be worked out from the club's name.
export const EXTRA_SEARCH_TERMS = {
  'cambridge university': ['cubc', 'cuwbc'],
  'champion of the thames': ['champs', 'cott'],
  'city of cambridge': ['city'],
  'mortlake anglian and alpha': ['maabc'],
  'oxford university': ['ouwbc'],
  raf: ['raf'],
  rums: ['royal free and university college medical school'],
  'tideway scullers school': ['tss'],
  'university college london': ['ucl'],
};
