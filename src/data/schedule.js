// =====================================================================
// McDONOGH SCHOOL — GIRLS VARSITY SOCCER — TEAM SCHEDULE
// SOURCE OF TRUTH for the site. Edit this file to update the schedule.
// ---------------------------------------------------------------------
// Match schedule mirrors the official McDonogh Athletics page:
//   https://www.mcdonogh.org/athletics/teams-schedules/sport/girls-soccer/girls-varsity-soccer/2995
//
// SEASON RULES currently baked in:
//   • Week 1 runs Sat Aug 15 → Fri Aug 21. Tryouts Aug 15–17, 9:00 AM.
//     Training that week is 9:00 AM, except Thu Aug 20 at 11:00 AM;
//     the Aug 19 Orange v. White match is 7:00 PM.
//   • Aug 22–23 (Sat/Sun) off. Training resumes Mon Aug 24.
//   • From Aug 24 on: weekday training at 4:00 PM; matches keep their listed times.
//     Weekends are off unless there is a match.
//
// EACH DAY (one card):
//   type: 'training' -> blue "TRAINING" badge   |   'match' -> orange "MATCH" badge
//   home: true (we host, "vs.") | false (we travel, "@") | 'neutral' (third site)
//   scrimmage: true -> grey "SCRIMMAGE" tag     |   playoff: true -> "PLAYOFFS" tag
//   seniorDay: true -> gold "SENIOR DAY" tag; one match a season
//   result: '' -> fill in after the game, e.g. 'W 3–1' / 'L 0–2' / 'T 1–1'
//   focus:  '' -> training theme or pre-match focus
//   note:   '' -> bus time, uniforms, conflicts, anything else
//
// sortDate (YYYY-MM-DD) drives ordering and the "Today" highlight — keep it accurate.
// =====================================================================

export const TEAM = {
  school: 'McDonogh School',
  program: 'Girls Varsity Soccer',
  season: 'Fall 2026',
  title: 'Team Schedule',
  coaches: 'Harry Canellakis · Mary Beth Todd',
  // The site now covers three programmes, not one. `school` and `program`
  // above still name the varsity side, which is what the calendar feeds are
  // called — renaming those would break every existing subscription.
  programs: [
    { name: 'McDonogh Varsity Girls Soccer', when: 'Fall' },
    { name: 'Phantoms Futsal', when: 'Winter' },
    { name: 'Phantoms 7v7', when: 'Summer' },
  ],
}

// ---------------------------------------------------------------------
// VENUES — keyed by the `location` string used on a day.
//   onCampus: true  -> show the McDonogh campus map
//   query:          -> destination for the Google Maps directions link.
//                      Place name + city resolves reliably; no API key needed.
// ---------------------------------------------------------------------
const MCDONOGH = '8600 McDonogh Road, Owings Mills, MD 21117'

export const VENUES = {
  'McDonogh — Field 16': {
    onCampus: true,
    address: MCDONOGH,
    map: '/campus-map.png',
    mapCaption: 'McDonogh campus — the arrow marks Field 16.',
  },
  'McDonogh — Dixon Field (Turf)': {
    onCampus: true,
    address: MCDONOGH,
    map: '/campus-map-dixon.png',
    mapCaption: 'McDonogh campus — the arrow marks Dixon Turf Field.',
  },
  'McDonogh — Rollins-Luetkemeyer Athletic Center': {
    onCampus: true,
    address: MCDONOGH,
  },
  'Seminary Park — Turf Field': {
    address: 'Seminary Park, Lutherville-Timonium, MD 21093',
    map: '/venues/seminary-park.png',
  },
  'Mercy High School': {
    address: '1300 E Northern Parkway, Baltimore, MD 21239',
    map: '/venues/mercy.png',
  },
  'Liberty High School': {
    address: 'Liberty High School, Eldersburg, MD 21784',
    map: '/venues/liberty.png',
  },
  'Our Lady of Good Counsel H.S.': {
    address: '17301 Old Vic Blvd, Olney, MD 20832',
    map: '/venues/good-counsel.png',
  },
  'Notre Dame Prep': {
    address: '815 Hampton Lane, Baltimore, MD 21286',
    map: '/venues/notre-dame.png',
  },
  'Roland Park Country School': {
    address: '5204 Roland Avenue, Baltimore, MD 21210',
    map: '/venues/roland-park.png',
  },
  // Stevenson has two soccer venues. This is the stadium one, on Owings
  // Mills Boulevard — not the East Campus field on Garrison Forest Road.
  'Stevenson University — Mustang Stadium': {
    address: '11005 Owings Mills Boulevard, Owings Mills, MD 21117',
  },
}

// Google Maps directions from wherever the viewer is. No API key needed.
export function directionsUrl(location) {
  const v = VENUES[location]
  if (!v || !v.address) return null
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(v.address)}`
}

export function venueAddress(location) {
  const v = VENUES[location]
  return v ? v.address : null
}

export function isOnCampus(location) {
  const v = VENUES[location]
  return !!(v && v.onCampus)
}

// The map image for a venue, plus its caption. Campus days get the campus
// map with an arrow to the right field.
export function venueMap(location) {
  const v = VENUES[location]
  if (!v || !v.map) return null
  return {
    src: v.map,
    caption: v.mapCaption || '',
    onCampus: !!v.onCampus,
    // Campus maps open full size to read the field label; away maps hand
    // straight off to Google Maps directions.
    href: v.onCampus ? v.map : directionsUrl(location),
  }
}

// ---------------------------------------------------------------------
// KIT — shown in a grey box on every day. A day can override it with its
// own `kit`; otherwise it falls back to the default for that type.
// Set `match` once you know what they wear for games.
// ---------------------------------------------------------------------
export const KIT_COLORS = {
  grey: { color: '#9aa1aa', name: 'Grey' },
  white: { color: '#ffffff', name: 'White' },
  black: { color: '#1a1a1a', name: 'Black' },
  blue: { color: '#1f4fa3', name: 'Blue' },
  orange: { color: '#e8541e', name: 'Orange' },
}

// Training gear by day of week: [shirt, shorts, socks].
// 0 = Sunday through 6 = Saturday.
export const TRAINING_KIT_BY_DAY = {
  0: ['black', 'black', 'black'],
  1: ['grey', 'white', 'white'],
  2: ['black', 'black', 'black'],
  3: ['white', 'blue', 'white'],
  4: ['grey', 'white', 'white'],
  5: ['white', 'blue', 'white'],
  6: ['black', 'black', 'black'],
}

export function buildKit([shirt, shorts, socks]) {
  const part = (key, item) => ({
    color: KIT_COLORS[key].color,
    label: `${KIT_COLORS[key].name} ${item}`,
  })
  return {
    shirt: part(shirt, 'shirt'),
    shorts: part(shorts, 'shorts'),
    socks: part(socks, 'socks'),
  }
}

// Match days have no fixed kit — the captains pick it.
export const MATCH_KIT_TEXT = 'Captain’s choice'

export function kitFor(item) {
  if (item.type === 'note') return null
  if (item.kit) return Array.isArray(item.kit) ? buildKit(item.kit) : item.kit
  if (item.type === 'match') return { text: MATCH_KIT_TEXT }
  if (item.type !== 'training') return null
  const [y, m, d] = item.sortDate.split('-').map(Number)
  const weekday = new Date(y, m - 1, d).getDay()
  return buildKit(TRAINING_KIT_BY_DAY[weekday])
}

// ---------------------------------------------------------------------
// TEAM RULES — shown at the top of the schedule. These apply all season
// and are not tied to any one date. Add or edit freely.
// ---------------------------------------------------------------------
export const rules = [
  {
    title: 'Be on time for training',
    body: 'Be ready to go at the start time, not arriving at it.',
  },
  {
    title: 'Training room is for injuries only',
    body:
      'The training room is not an excuse for being late. If you have 4th period free, go to the training room then.',
  },
]

// ---------------------------------------------------------------------
// CLEARANCE — attached to any day with `clearance: true` (the tryout days).
// Stated factually: what is required, where to check, what happens if it
// is incomplete.
// ---------------------------------------------------------------------
export const clearance = {
  title: 'Clearance Requirements',
  intro: 'All four items must be complete before the first tryout:',
  items: [
    'Physical — updated and approved.',
    'Athletics Agreement and Release of Liability — completed by both the student and a parent.',
    'Concussion Baseline Test.',
    'Community Service Hours — seniors only, 40 hours.',
  ],
  outro:
    'Documents are under “Manage Records” in DASH. Current eligibility status is on your DASH page. Every item must be checked to be eligible for the first day. Players whose clearance is incomplete will not be permitted to participate.',
}

// ---------------------------------------------------------------------
// CHANGED DAYS — when a session moves, say so on the day rather than just
// editing the number. Subscribed calendars can lag a day behind (Google
// refreshes external feeds on its own schedule), so the banner is what
// tells someone the time they remember is out of date.
//
//   changed: [{ field: 'Time', from: '12:00 PM', to: '11:00 AM' }]
//
// Add a second entry if the venue moved too. Clear the array once the day
// has passed and the change no longer needs flagging.
// ---------------------------------------------------------------------

// ---------------------------------------------------------------------
// PLAYERS' CODE — the shared code that reveals the players-only parts of
// the site (practice points and the standings). Change it here and every
// phone is locked out until the new one is entered; case and spaces are
// ignored, so 'Eagles 2026' and 'eagles2026' both work.
//
// This keeps practice points out of a parent's casual view. It is NOT
// security: the page is public and anyone who reads the site's source can
// find what is behind the code. Do not put anything genuinely private here.
// ---------------------------------------------------------------------
export const PLAYERS_CODE = 'eagles2026'

// ---------------------------------------------------------------------
// PRACTICE POINTS — a running tally kept all season. The ways to earn are
// fixed and live here; a day opts in with its own `practicePoints` block
// describing that session:
//
//   practicePoints: { format: '3 × 25-minute matches', first: true }
//
// `first` flags the season opener. Deliberately no total: there is no cap,
// since a player can keep scoring.
// ---------------------------------------------------------------------
export const practicePoints = {
  title: 'Practice Points',
  intro: 'Points are tracked all season and the running tally is kept on this site.',
  // Every category says what it means. A player should be able to read this
  // and know exactly how to earn, without asking a coach.
  earn: [
    {
      pts: '2 pts',
      for: 'Win',
      note:
        'Every player on the winning side, every match. Where a session is ' +
        'scored its own way \u2014 a small-sided tournament, say, with the whole ' +
        'side taking its total \u2014 those points sit here too.',
    },
    {
      pts: '1 pt',
      for: 'Goal',
      note:
        'To whoever scores it. Goals count in the 9 v 9, 8 v 8 and 7 v 7 ' +
        'scrimmages — not in small-sided games like 3 v 3.',
    },
    {
      pts: '1 pt',
      for: 'Assist',
      note: 'The pass that sets up the goal, in those same scrimmages.',
    },
    {
      pts: '1 pt',
      for: 'Shutout',
      note:
        'Your side concedes nothing across a full scrimmage. 2 pts if you played ' +
        'at the back or in goal.',
    },
    {
      pts: '1 pt',
      for: 'Bang bang',
      note:
        'Two goals back to back. A point to each of the two scorers — a bang bang '  +
        'counts as its own thing, not as goals on top.',
    },
  ],
}

// ---------------------------------------------------------------------
// UNIFORM RETURN — the end-of-season check-in grid. Every player starts
// owing every item; a name moves to green only once Harry says it is in.
//
// `returned` maps a player to the items she has handed back, by the same
// label used in `items`. An empty list, or no entry at all, means nothing
// is in yet. Names come from roster.js, so the grid cannot drift from the
// squad list.
// ---------------------------------------------------------------------
export const uniformReturn = {
  where: 'Mary Beth Todd’s office',
  warning: 'Anything not returned is charged to the family.',
  // Match kit only. Practice tops, training gear and socks are the
  // players' own and stay with them.
  items: ['Black top', 'Black shorts', 'White top', 'White shorts'],
  // Nothing is back yet. Add items as they come in, e.g. Zoe: ['White shirt'].
  returned: {},
}

// ---------------------------------------------------------------------
// BUSES — standing travel split, shown on any day we travel. Seniors ride
// bus 1 with their buddy; the remaining pairs take bus 2. Cassie is not in
// the pairing, since she plays her games with JV.
//
// Buddy pairs are kept side by side in the order below, so a player can
// find herself by looking for the name she is paired with.
// ---------------------------------------------------------------------
export const buses = [
  {
    name: 'Bus 1',
    players: [
      'Grace', 'Isabelle',
      'Zoe', 'Ari',
      'Parker', 'Virginia',
      'Lily', 'Kate',
      'Kaitlyn', 'Samara',
    ],
  },
  {
    name: 'Bus 2',
    players: [
      'Alyssa', 'Layla',
      'Maya', 'Anna',
      'Alex', 'Amber',
      'Aubrey', 'Viv',
      'Paula', 'Mary',
    ],
  },
]

// ---------------------------------------------------------------------
// ASSIGNMENTS — video work set for the squad. Players-only, like practice
// points: this is the squad reviewing its own mistakes, not something for
// the calendar feeds or for parents.
//
//   dayNo  the assignment's own card — a `type: 'assignment'` day, dated
//          when the work is due, which is where it renders in full
//
// Kept out of build-ics.mjs on purpose. The feeds are public.
// ---------------------------------------------------------------------
export const assignments = [
  {
    id: 'stpauls-touches',
    dayNo: 104,
    title: 'Hudl — every touch, and the one you overplayed',
    who: 'Everyone who played against St. Paul\'s.',
    // Nobody is exempt — the ones who did not play are deferred, not excused.
    alsoYou: 'Didn’t play? Same assignment after your first match.',
    due: 'Tuesday, Sep 15, 8:30 AM',
    parts: [
      {
        head: 'Clip every touch you had',
        body:
          'All of them, good and bad, in one playlist: "Your name — St. Paul’s — ' +
          'Touches".',
      },
      {
        head: 'Clip the one you should have played simple',
        body:
          'The simple ball was on, you took an extra touch, got caught and killed ' +
          'the tempo. Start it five seconds before you receive.',
      },
      {
        head: 'Say what it cost',
        body: 'Two sentences in the clip comment. What was on, what you did, what it cost us.',
      },
      {
        head: 'Share with coaches',
        body: 'Not shared by 8:30 Tuesday is not done.',
      },
    ],
    rules: [
      'Your moment, not a teammate’s. Everyone has one.',
    ],
    // Researched on Hudl's own support material. Their layout moves around,
    // hence the closing line.
    // The button flow in Hudl's own support docs does not exist on the
    // players' accounts. These are the keyboard shortcuts that actually work.
    howTo: {
      title: 'Hudl clips, how to actually make them',
      lead:
        'A few of you have said Hudl will not let you create clips. The tool is ' +
        'there, it just does not show up as a button for you. You have to use the ' +
        'keyboard.',
      steps: [
        'Open the game on a laptop, not your phone.',
        'Play to the moment you want and press C. That saves a clip at that timestamp.',
        'Shift + C creates the clip and opens it so you can trim or rename it.',
        'Alt + C creates the clip and lets you pick which playlist it goes into.',
        'Open the playlist → Share → add the coaches.',
      ],
      tipsTitle: 'While you are scrubbing',
      tips: [
        'Space to play and pause.',
        'Hold F to fast forward, hold A to rewind.',
        'V jumps forward five seconds, Z jumps back five seconds.',
      ],
      caveat: 'The small keyboard icon in the player controls shows the full list.',
    },
  },
]

export function assignmentFor(no) {
  return assignments.find((a) => a.dayNo === no) || null
}

// ---------------------------------------------------------------------
// PRACTICE POINTS LOG — what each player actually earned, session by
// session. Record what HAPPENED, not the total: the points are worked out
// from the rules above, so changing a rule reprices the whole season and
// nothing has to be re-added by hand.
//
//   { player: 'Parker', wins: 2, goals: 1, assists: 0, shutouts: 1, back: true }
//
// `back: true` marks a defender or goalkeeper, who takes 2 for a shutout
// instead of 1. Omit any field that is zero. Add a session by appending a
// block; the standings page picks it up on its own.
//
// `bonus` covers anything the four standing rules do not — a point awarded
// on the day for something worth rewarding. Always say what it was for, so
// the table can be read back months later:
//
//   { player: 'Grace', bonus: 1, bonusFor: 'Bang bang' }
//
// ---------------------------------------------------------------------
// READING THE SHEETS. The coaches' lists follow a few conventions. Getting
// these wrong is the main way the table goes astray, so they live here.
//
//   • A bare name is worth 1 — one win, one goal, whatever the list is of.
//     A number beside a name is how many: "Lily 3" is three, not one.
//   • A figure on a TEAM heading applies to every player on that side:
//     "Team 2: 3 points" is 3 each, not 3 split between them.
//   • A side-wide total from a small-sided tournament is SHARED between
//     that side's players — Team 3's 22 across three players is 22, not 66.
//     (August's five-team session predates this and still pays in full.)
//   • A team listed with no figure at all scored nothing.
//   • Short forms seen so far: Zoey = Zoe, Broom/Broome = Anna, V = Virginia,
//     Grave = Grace, Allyssa = Alyssa, Caitlin = Kaitlyn, Isabel = Isabelle,
//     Aubry = Aubrey, Vivian = Viv.
// ---------------------------------------------------------------------
export const pointsLog = [
  {
    sortDate: '2026-08-19',
    session: 'Orange v. White',
    note: 'Orange won all three matches and kept a clean sheet in each.',
    // Orange: 3 wins and 3 shutouts for everyone on the side. The four
    // defenders take 2 a shutout instead of 1.
    tally: [
      { player: 'Parker', wins: 3, shutouts: 3, back: true },
      { player: 'Anna', wins: 3, shutouts: 3, back: true },
      { player: 'Amber', wins: 3, shutouts: 3, back: true },
      { player: 'Maya', wins: 3, shutouts: 3, back: true },
      { player: 'Zoe', wins: 3, shutouts: 3, goals: 2 },
      { player: 'Lily', wins: 3, shutouts: 3, goals: 1 },
      { player: 'Alyssa', wins: 3, shutouts: 3 },
      { player: 'Isabelle', wins: 3, shutouts: 3 },
      { player: 'Ari', wins: 3, shutouts: 3 },
      { player: 'Cassie', wins: 3, shutouts: 3 },
    ],
  },
  {
    sortDate: '2026-08-20',
    session: 'Training — Orange v. Grey',
    note:
      'Orange won both 8 v 8 games, 4–0 and 1–0, and one 3 v 3 transition game. ' +
      'Grey won the other 3 v 3 and Over the River. No shutouts counted, and the ' +
      'goals are the 8 v 8 ones. Bang bang for Isabelle and Grace, Zoe and Maya, ' +
      'and Zoe and Isabelle.',
    tally: [
      // Orange: two 8 v 8s and one 3 v 3.
      { player: 'Cassie', wins: 3 },
      { player: 'Kaitlyn', wins: 3 },
      { player: 'Parker', wins: 3 },
      { player: 'Aubrey', wins: 3 },
      { player: 'Zoe', wins: 3, goals: 2, bangBangs: 2 },
      { player: 'Isabelle', wins: 3, goals: 2, bangBangs: 2 },
      { player: 'Lily', wins: 3, goals: 1 },
      { player: 'Alex', wins: 3 },
      { player: 'Kate', wins: 3 },
      // Grey: the other 3 v 3, and Over the River.
      { player: 'Anna', wins: 2 },
      { player: 'Virginia', wins: 2 },
      { player: 'Samara', wins: 2 },
      { player: 'Alyssa', wins: 2 },
      { player: 'Amber', wins: 2 },
      { player: 'Ari', wins: 2 },
      { player: 'Grace', wins: 2, bangBangs: 1 },
      { player: 'Maya', wins: 2, bangBangs: 1 },
    ],
  },
  {
    sortDate: '2026-08-25',
    session: 'Training — Black v. Orange',
    note: 'Orange won the first game. Mary and Viv are injured and did not play.',
    tally: [
      { player: 'Kate', wins: 1 },
      { player: 'Kaitlyn', wins: 1 },
      { player: 'Grace', wins: 1 },
      { player: 'Samara', wins: 1 },
      { player: 'Alyssa', wins: 1 },
      { player: 'Zoe', wins: 1 },
      { player: 'Virginia', wins: 1 },
      { player: 'Lily', wins: 1 },
      { player: 'Maya', wins: 1 },
      { player: 'Aubrey', wins: 1 },
      { player: 'Cassie', wins: 1 },
    ],
  },
  {
    sortDate: '2026-08-28',
    session: 'Training — five-team games and Over the River',
    note:
      'Five small-sided sides, scored a point a win, a goal and an assist, and ' +
      'every player takes their side\u2019s total: Red 15, Blue 11, Orange 10, ' +
      'Yellow 9, non-jerseys 9. Then Over the River: White won twice, Orange once, ' +
      'at the usual 2 pts a win. Layla and Paula back from injury \u2014 today is their first session on ' +
      'the board.',
    // Side-wide totals do not decompose into one player's wins and goals, so
    // they go in as a bonus with the sides and counts named.
    tally: [
      { player: 'Parker', wins: 2, goals: 1, bonus: 15, bonusFor: 'Red 15' },
      { player: 'Virginia', wins: 1, goals: 1, bonus: 15, bonusFor: 'Red 15' },
      { player: 'Lily', wins: 2, goals: 1, bonus: 15, bonusFor: 'Red 15' },
      { player: 'Kaitlyn', wins: 1, goals: 3, bonus: 11, bonusFor: 'Blue 11' },
      { player: 'Layla', wins: 2, goals: 6, bonus: 11, bonusFor: 'Blue 11' },
      { player: 'Anna', wins: 2, bonus: 11, bonusFor: 'Blue 11' },
      { player: 'Zoe', wins: 2, goals: 2, bonus: 10, bonusFor: 'Orange 10' },
      { player: 'Amber', wins: 2, bonus: 10, bonusFor: 'Orange 10' },
      { player: 'Aubrey', wins: 1, bonus: 10, bonusFor: 'Orange 10' },
      { player: 'Isabelle', wins: 1, goals: 3, bonus: 9, bonusFor: 'Yellow 9' },
      { player: 'Maya', wins: 2, bonus: 9, bonusFor: 'Yellow 9' },
      { player: 'Ari', wins: 1, bonus: 9, bonusFor: 'Yellow 9' },
      { player: 'Grace', wins: 2, goals: 3, bonus: 9, bonusFor: 'Non-jerseys 9' },
      { player: 'Paula', wins: 1, goals: 1, bonus: 9, bonusFor: 'Non-jerseys 9' },
      { player: 'Alex', wins: 1, bonus: 9, bonusFor: 'Non-jerseys 9' },
    ],
  },
  {
    sortDate: '2026-08-31',
    session: 'Training',
    note: 'From the practice points sheet.',
    tally: [
      { player: 'Parker', bonus: 1, bonusFor: 'Session total' },
      { player: 'Kaitlyn', bonus: 1, bonusFor: 'Session total' },
      { player: 'Zoe', bonus: 1, bonusFor: 'Session total' },
      { player: 'Grace', bonus: 1, bonusFor: 'Session total' },
      { player: 'Lily', bonus: 1, bonusFor: 'Session total' },
      { player: 'Paula', bonus: 1, bonusFor: 'Session total' },
      { player: 'Samara', bonus: 1, bonusFor: 'Session total' },
      { player: 'Alyssa', bonus: 2, bonusFor: 'Session total' },
      { player: 'Amber', bonus: 1, bonusFor: 'Session total' },
      { player: 'Ari', bonus: 1, bonusFor: 'Session total' },
      { player: 'Virginia', bonus: 1, bonusFor: 'Session total' },
      { player: 'Alex', bonus: 2, bonusFor: 'Session total' },
      { player: 'Anna', bonus: 1, bonusFor: 'Session total' },
      { player: 'Aubrey', bonus: 2, bonusFor: 'Session total' },
      { player: 'Isabelle', bonus: 1, bonusFor: 'Session total' },
      { player: 'Layla', bonus: 2, bonusFor: 'Session total' },
      { player: 'Maya', bonus: 2, bonusFor: 'Session total' },
    ],
  },
  {
    sortDate: '2026-09-01',
    session: 'Training',
    note: 'From the practice points sheet.',
    tally: [
      { player: 'Zoe', bonus: 2, bonusFor: 'Session total' },
      { player: 'Lily', bonus: 2, bonusFor: 'Session total' },
      { player: 'Samara', bonus: 2, bonusFor: 'Session total' },
      { player: 'Aubrey', bonus: 2, bonusFor: 'Session total' },
      { player: 'Maya', bonus: 2, bonusFor: 'Session total' },
    ],
  },
  {
    sortDate: '2026-09-09',
    session: 'Training',
    note:
      'Goals and assists from the sheet, a point each. The sheet marks them as ' +
      'one stat, so they are logged together. Match wins still to come.',
    tally: [
      { player: 'Zoe', ga: 4 },
      { player: 'Samara', ga: 3 },
      { player: 'Ari', ga: 2 },
      { player: 'Layla', ga: 2 },
      { player: 'Lily', ga: 2 },
      { player: 'Isabelle', ga: 1 },
    ],
  },
  {
    sortDate: '2026-09-14',
    session: 'Training — two rounds',
    note:
      'First round: Yellow took 2 a player, Grey 1, and Kaitlyn, Grace and Alyssa ' +
      '1.5 each. Then a three-team round robin — three games, a win each, so a ' +
      'point a player across Grey, Orange and Yellow. Alex was in goal for the ' +
      'round robin and takes no points from it.',
    tally: [
      // Round one.
      { player: 'Zoe', bonus: 2, bonusFor: 'Yellow 2' },
      { player: 'Amber', bonus: 2, bonusFor: 'Yellow 2' },
      { player: 'Maya', bonus: 2, bonusFor: 'Yellow 2' },
      { player: 'Paula', bonus: 2, bonusFor: 'Yellow 2' },
      { player: 'Ari', bonus: 2, bonusFor: 'Yellow 2' },
      { player: 'Aubrey', bonus: 2, bonusFor: 'Yellow 2' },
      { player: 'Lily', bonus: 1, bonusFor: 'Grey 1' },
      { player: 'Anna', bonus: 1, bonusFor: 'Grey 1' },
      { player: 'Samara', bonus: 1, bonusFor: 'Grey 1' },
      { player: 'Parker', bonus: 1, bonusFor: 'Grey 1' },
      { player: 'Alex', bonus: 1, bonusFor: 'Grey 1' },
      { player: 'Virginia', bonus: 1, bonusFor: 'Grey 1' },
      { player: 'Kaitlyn', bonus: 1.5, bonusFor: 'Session total' },
      { player: 'Grace', bonus: 1.5, bonusFor: 'Session total' },
      { player: 'Alyssa', bonus: 1.5, bonusFor: 'Session total' },
      // Round robin. Every side won one of the three games, so it is a point
      // a player whichever side they were on.
      { player: 'Samara', bonus: 1, bonusFor: 'Round robin' },
      { player: 'Lily', bonus: 1, bonusFor: 'Round robin' },
      { player: 'Ari', bonus: 1, bonusFor: 'Round robin' },
      { player: 'Aubrey', bonus: 1, bonusFor: 'Round robin' },
      { player: 'Anna', bonus: 1, bonusFor: 'Round robin' },
      { player: 'Amber', bonus: 1, bonusFor: 'Round robin' },
      { player: 'Virginia', bonus: 1, bonusFor: 'Round robin' },
      { player: 'Alyssa', bonus: 1, bonusFor: 'Round robin' },
      { player: 'Grace', bonus: 1, bonusFor: 'Round robin' },
      { player: 'Kaitlyn', bonus: 1, bonusFor: 'Round robin' },
      { player: 'Maya', bonus: 1, bonusFor: 'Round robin' },
      { player: 'Paula', bonus: 1, bonusFor: 'Round robin' },
      { player: 'Parker', bonus: 1, bonusFor: 'Round robin' },
      { player: 'Zoe', bonus: 1, bonusFor: 'Round robin' },
    ],
  },
  {
    sortDate: '2026-09-17',
    session: 'Training — Team 1 v. Team 2',
    note: 'Team 1 took 4 a player, Team 2 one.',
    tally: [
      { player: 'Isabelle', bonus: 4, bonusFor: 'Team 1' },
      { player: 'Lily', bonus: 4, bonusFor: 'Team 1' },
      { player: 'Aubrey', bonus: 4, bonusFor: 'Team 1' },
      { player: 'Amber', bonus: 4, bonusFor: 'Team 1' },
      { player: 'Paula', bonus: 4, bonusFor: 'Team 1' },
      { player: 'Alex', bonus: 4, bonusFor: 'Team 1' },
      { player: 'Parker', bonus: 4, bonusFor: 'Team 1' },
      { player: 'Zoe', bonus: 1, bonusFor: 'Team 2' },
      { player: 'Virginia', bonus: 1, bonusFor: 'Team 2' },
      { player: 'Maya', bonus: 1, bonusFor: 'Team 2' },
      { player: 'Samara', bonus: 1, bonusFor: 'Team 2' },
      { player: 'Anna', bonus: 1, bonusFor: 'Team 2' },
      { player: 'Ari', bonus: 1, bonusFor: 'Team 2' },
    ],
  },
  {
    sortDate: '2026-09-23',
    session: 'Training — Team 1 v. Team 2',
    note: 'Team 1 took 2 a player, Team 2 one. Bang bangs on top \u2014 three of them for Lily.',
    tally: [
      { player: 'Paula', bonus: 2, bonusFor: 'Team 1', bangBangs: 1 },
      { player: 'Virginia', bonus: 2, bonusFor: 'Team 1', bangBangs: 1 },
      { player: 'Parker', bonus: 2, bonusFor: 'Team 1' },
      { player: 'Samara', bonus: 2, bonusFor: 'Team 1', bangBangs: 1 },
      { player: 'Alyssa', bonus: 2, bonusFor: 'Team 1', bangBangs: 1 },
      { player: 'Zoe', bonus: 2, bonusFor: 'Team 1' },
      { player: 'Ari', bonus: 2, bonusFor: 'Team 1' },
      { player: 'Maya', bonus: 1, bonusFor: 'Team 2' },
      { player: 'Aubrey', bonus: 1, bonusFor: 'Team 2' },
      { player: 'Anna', bonus: 1, bonusFor: 'Team 2' },
      { player: 'Kaitlyn', bonus: 1, bonusFor: 'Team 2', bangBangs: 1 },
      { player: 'Alex', bonus: 1, bonusFor: 'Team 2' },
      { player: 'Amber', bonus: 1, bonusFor: 'Team 2', bangBangs: 1 },
      { player: 'Lily', bonus: 1, bonusFor: 'Team 2', bangBangs: 3 },
      { player: 'Grace', bonus: 1, bonusFor: 'Team 2', bangBangs: 1 },
    ],
  },
  {
    sortDate: '2026-09-24',
    session: 'Training — Team 1 v. Team 2',
    note: 'Two a player on both sides, with goals on top.',
    tally: [
      { player: 'Lily', bonus: 2, bonusFor: 'Team 1', goals: 1 },
      { player: 'Isabelle', bonus: 2, bonusFor: 'Team 1', goals: 2 },
      { player: 'Grace', bonus: 2, bonusFor: 'Team 1', goals: 2 },
      { player: 'Paula', bonus: 2, bonusFor: 'Team 1' },
      { player: 'Parker', bonus: 2, bonusFor: 'Team 1' },
      { player: 'Amber', bonus: 2, bonusFor: 'Team 1' },
      { player: 'Maya', bonus: 2, bonusFor: 'Team 1' },
      { player: 'Alex', bonus: 2, bonusFor: 'Team 1' },
      { player: 'Zoe', bonus: 2, bonusFor: 'Team 2', goals: 2 },
      { player: 'Samara', bonus: 2, bonusFor: 'Team 2' },
      { player: 'Alyssa', bonus: 2, bonusFor: 'Team 2' },
      { player: 'Anna', bonus: 2, bonusFor: 'Team 2' },
      { player: 'Aubrey', bonus: 2, bonusFor: 'Team 2' },
      { player: 'Ari', bonus: 2, bonusFor: 'Team 2' },
      { player: 'Kaitlyn', bonus: 2, bonusFor: 'Team 2' },
    ],
  },
  {
    // Dated to the last training day before College Visit Weekend. Harry
    // placed it only as "a previous session"; the day is unconfirmed.
    sortDate: '2026-10-01',
    session: 'Training — three-team games, then two',
    note:
      'Team 1 won both: three sides in the first game, two in the second, a ' +
      'point a player each time. Goals on top.',
    tally: [
      // First game — three sides, Team 1 the only one on the board.
      { player: 'Zoe', bonus: 1, bonusFor: 'Game 1' },
      { player: 'Virginia', bonus: 1, bonusFor: 'Game 1' },
      { player: 'Alex', bonus: 1, bonusFor: 'Game 1' },
      { player: 'Ari', bonus: 1, bonusFor: 'Game 1' },
      { player: 'Grace', bonus: 1, bonusFor: 'Game 1' },
      // Second game — two sides, Team 1 again.
      { player: 'Zoe', bonus: 1, bonusFor: 'Game 2' },
      { player: 'Virginia', bonus: 1, bonusFor: 'Game 2' },
      { player: 'Alex', bonus: 1, bonusFor: 'Game 2' },
      { player: 'Ari', bonus: 1, bonusFor: 'Game 2' },
      { player: 'Grace', bonus: 1, bonusFor: 'Game 2' },
      { player: 'Alyssa', bonus: 1, bonusFor: 'Game 2' },
      { player: 'Maya', bonus: 1, bonusFor: 'Game 2' },
      { player: 'Aubrey', bonus: 1, bonusFor: 'Game 2' },
      // Goals.
      { player: 'Grace', goals: 2 },
      { player: 'Zoe', goals: 1 },
      { player: 'Amber', goals: 1 },
      { player: 'Alyssa', goals: 1 },
    ],
  },
  {
    sortDate: '2026-10-05',
    session: 'Training — Team 1 v. Team 2',
    note: 'Team 1 took 4 a player, Team 2 three.',
    tally: [
      { player: 'Lily', bonus: 4, bonusFor: 'Team 1' },
      { player: 'Parker', bonus: 4, bonusFor: 'Team 1' },
      { player: 'Samara', bonus: 4, bonusFor: 'Team 1' },
      { player: 'Grace', bonus: 4, bonusFor: 'Team 1' },
      { player: 'Anna', bonus: 4, bonusFor: 'Team 1' },
      { player: 'Amber', bonus: 4, bonusFor: 'Team 1' },
      { player: 'Maya', bonus: 4, bonusFor: 'Team 1' },
      { player: 'Zoe', bonus: 3, bonusFor: 'Team 2' },
      { player: 'Paula', bonus: 3, bonusFor: 'Team 2' },
      { player: 'Alyssa', bonus: 3, bonusFor: 'Team 2' },
      { player: 'Layla', bonus: 3, bonusFor: 'Team 2' },
      { player: 'Alex', bonus: 3, bonusFor: 'Team 2' },
      { player: 'Aubrey', bonus: 3, bonusFor: 'Team 2' },
      { player: 'Virginia', bonus: 3, bonusFor: 'Team 2' },
      { player: 'Ari', bonus: 3, bonusFor: 'Team 2' },
    ],
  },
  {
    sortDate: '2026-10-07',
    session: 'Training — Team 1 v. Team 2',
    note: 'Team 2 took 2 a player. Team 1 did not score.',
    tally: [
      { player: 'Zoe', bonus: 2, bonusFor: 'Team 2' },
      { player: 'Parker', bonus: 2, bonusFor: 'Team 2' },
      { player: 'Maya', bonus: 2, bonusFor: 'Team 2' },
      { player: 'Alex', bonus: 2, bonusFor: 'Team 2' },
      { player: 'Virginia', bonus: 2, bonusFor: 'Team 2' },
      { player: 'Paula', bonus: 2, bonusFor: 'Team 2' },
      { player: 'Isabelle', bonus: 2, bonusFor: 'Team 2' },
    ],
  },
  {
    sortDate: '2026-10-08',
    session: 'Training — Team 1 v. Team 2',
    note: 'Team 1 took 2 a player. Team 2 did not score.',
    tally: [
      { player: 'Lily', bonus: 2, bonusFor: 'Team 1' },
      { player: 'Kaitlyn', bonus: 2, bonusFor: 'Team 1' },
      { player: 'Grace', bonus: 2, bonusFor: 'Team 1' },
      { player: 'Alyssa', bonus: 2, bonusFor: 'Team 1' },
      { player: 'Anna', bonus: 2, bonusFor: 'Team 1' },
      { player: 'Kate', bonus: 2, bonusFor: 'Team 1' },
      { player: 'Aubrey', bonus: 2, bonusFor: 'Team 1' },
      { player: 'Parker', bonus: 2, bonusFor: 'Team 1' },
      { player: 'Isabelle', bonus: 2, bonusFor: 'Team 1' },
    ],
  },
  {
    sortDate: '2026-10-12',
    session: 'Training — two games',
    note:
      'First game: Team 2 took 3 a player, Team 1 two. Then three sides — ' +
      'Yellow 3 a player, Team 3 two, Orange nothing.',
    tally: [
      // First game.
      { player: 'Isabelle', bonus: 3, bonusFor: 'Game 1, Team 2' },
      { player: 'Alyssa', bonus: 3, bonusFor: 'Game 1, Team 2' },
      { player: 'Samara', bonus: 3, bonusFor: 'Game 1, Team 2' },
      { player: 'Amber', bonus: 3, bonusFor: 'Game 1, Team 2' },
      { player: 'Maya', bonus: 3, bonusFor: 'Game 1, Team 2' },
      { player: 'Kaitlyn', bonus: 3, bonusFor: 'Game 1, Team 2' },
      { player: 'Paula', bonus: 3, bonusFor: 'Game 1, Team 2' },
      { player: 'Lily', bonus: 2, bonusFor: 'Game 1, Team 1' },
      { player: 'Zoe', bonus: 2, bonusFor: 'Game 1, Team 1' },
      { player: 'Virginia', bonus: 2, bonusFor: 'Game 1, Team 1' },
      { player: 'Grace', bonus: 2, bonusFor: 'Game 1, Team 1' },
      { player: 'Aubrey', bonus: 2, bonusFor: 'Game 1, Team 1' },
      { player: 'Anna', bonus: 2, bonusFor: 'Game 1, Team 1' },
      { player: 'Alex', bonus: 2, bonusFor: 'Game 1, Team 1' },
      { player: 'Parker', bonus: 2, bonusFor: 'Game 1, Team 1' },
      // Second game — three sides. Orange did not score.
      { player: 'Parker', bonus: 3, bonusFor: 'Game 2, Yellow' },
      { player: 'Lily', bonus: 3, bonusFor: 'Game 2, Yellow' },
      { player: 'Paula', bonus: 3, bonusFor: 'Game 2, Yellow' },
      { player: 'Zoe', bonus: 3, bonusFor: 'Game 2, Yellow' },
      { player: 'Samara', bonus: 3, bonusFor: 'Game 2, Yellow' },
      { player: 'Isabelle', bonus: 2, bonusFor: 'Game 2, Team 3' },
      { player: 'Grace', bonus: 2, bonusFor: 'Game 2, Team 3' },
      { player: 'Maya', bonus: 2, bonusFor: 'Game 2, Team 3' },
      { player: 'Kaitlyn', bonus: 2, bonusFor: 'Game 2, Team 3' },
      { player: 'Alyssa', bonus: 2, bonusFor: 'Game 2, Team 3' },
    ],
  },
  {
    sortDate: '2026-10-19',
    session: 'Training — five-team games, then two',
    note:
      'Five small-sided sides, each sharing its total between its three ' +
      'players: Team 3 took 22, Team 2 15, Team 1 14, Team 4 12, Team 5 five. ' +
      'Then two sides, and Team 2 took 2 a player.',
    tally: [
      // Five-team game. Each side's total is split three ways, so the game
      // is worth its 68 points rather than 68 to every player.
      { player: 'Grace', bonus: 22 / 3, bonusFor: 'Team 3, 22 shared' },
      { player: 'Kaitlyn', bonus: 22 / 3, bonusFor: 'Team 3, 22 shared' },
      { player: 'Paula', bonus: 22 / 3, bonusFor: 'Team 3, 22 shared' },
      { player: 'Zoe', bonus: 15 / 3, bonusFor: 'Team 2, 15 shared' },
      { player: 'Amber', bonus: 15 / 3, bonusFor: 'Team 2, 15 shared' },
      { player: 'Ari', bonus: 15 / 3, bonusFor: 'Team 2, 15 shared' },
      { player: 'Isabelle', bonus: 14 / 3, bonusFor: 'Team 1, 14 shared' },
      { player: 'Maya', bonus: 14 / 3, bonusFor: 'Team 1, 14 shared' },
      { player: 'Aubrey', bonus: 14 / 3, bonusFor: 'Team 1, 14 shared' },
      { player: 'Parker', bonus: 12 / 3, bonusFor: 'Team 4, 12 shared' },
      { player: 'Lily', bonus: 12 / 3, bonusFor: 'Team 4, 12 shared' },
      { player: 'Samara', bonus: 12 / 3, bonusFor: 'Team 4, 12 shared' },
      { player: 'Virginia', bonus: 5 / 3, bonusFor: 'Team 5, 5 shared' },
      { player: 'Alex', bonus: 5 / 3, bonusFor: 'Team 5, 5 shared' },
      { player: 'Alyssa', bonus: 5 / 3, bonusFor: 'Team 5, 5 shared' },
      // Second game.
      { player: 'Zoe', bonus: 2, bonusFor: 'Game 2, Team 2' },
      { player: 'Isabelle', bonus: 2, bonusFor: 'Game 2, Team 2' },
      { player: 'Grace', bonus: 2, bonusFor: 'Game 2, Team 2' },
      { player: 'Ari', bonus: 2, bonusFor: 'Game 2, Team 2' },
      { player: 'Kaitlyn', bonus: 2, bonusFor: 'Game 2, Team 2' },
      { player: 'Aubrey', bonus: 2, bonusFor: 'Game 2, Team 2' },
      { player: 'Maya', bonus: 2, bonusFor: 'Game 2, Team 2' },
      { player: 'Alex', bonus: 2, bonusFor: 'Game 2, Team 2' },
    ],
  },
  {
    sortDate: '2026-10-20',
    session: 'Training — Black v. Orange, then short games',
    note:
      'Black and Orange both took 3 a player in the first game. Then three ' +
      'short games, a point a player to the side that won.',
    tally: [
      // First game — both sides on 3.
      { player: 'Samara', bonus: 3, bonusFor: 'Black' },
      { player: 'Maya', bonus: 3, bonusFor: 'Black' },
      { player: 'Ari', bonus: 3, bonusFor: 'Black' },
      { player: 'Lily', bonus: 3, bonusFor: 'Black' },
      { player: 'Zoe', bonus: 3, bonusFor: 'Black' },
      { player: 'Paula', bonus: 3, bonusFor: 'Black' },
      { player: 'Amber', bonus: 3, bonusFor: 'Black' },
      { player: 'Virginia', bonus: 3, bonusFor: 'Black' },
      { player: 'Aubrey', bonus: 3, bonusFor: 'Orange' },
      { player: 'Isabelle', bonus: 3, bonusFor: 'Orange' },
      { player: 'Alyssa', bonus: 3, bonusFor: 'Orange' },
      { player: 'Alex', bonus: 3, bonusFor: 'Orange' },
      { player: 'Grace', bonus: 3, bonusFor: 'Orange' },
      { player: 'Anna', bonus: 3, bonusFor: 'Orange' },
      { player: 'Kaitlyn', bonus: 3, bonusFor: 'Orange' },
      // Short games, a point each.
      { player: 'Alex', bonus: 1, bonusFor: 'Game 2' },
      { player: 'Kaitlyn', bonus: 1, bonusFor: 'Game 2' },
      { player: 'Anna', bonus: 1, bonusFor: 'Game 2' },
      { player: 'Ari', bonus: 1, bonusFor: 'Game 2' },
      { player: 'Aubrey', bonus: 1, bonusFor: 'Game 2' },
      { player: 'Amber', bonus: 1, bonusFor: 'Game 3' },
      { player: 'Maya', bonus: 1, bonusFor: 'Game 3' },
      { player: 'Alyssa', bonus: 1, bonusFor: 'Game 3' },
      { player: 'Lily', bonus: 1, bonusFor: 'Game 3' },
      { player: 'Ari', bonus: 1, bonusFor: 'Game 3' },
      // Last block on the sheet carries no game number.
      { player: 'Zoe', bonus: 1, bonusFor: 'Game 4' },
      { player: 'Paula', bonus: 1, bonusFor: 'Game 4' },
    ],
  },
  {
    sortDate: '2026-10-22',
    session: 'Training — three games',
    note:
      'Both sides took 2 a player in the first game. Then Team 1 two and ' +
      'Team 2 one, and finally Team 2 two with Team 1 scoring nothing.',
    tally: [
      // Game 1 — both sides on 2.
      { player: 'Zoe', bonus: 2, bonusFor: 'Game 1, Team 1' },
      { player: 'Parker', bonus: 2, bonusFor: 'Game 1, Team 1' },
      { player: 'Virginia', bonus: 2, bonusFor: 'Game 1, Team 1' },
      { player: 'Maya', bonus: 2, bonusFor: 'Game 1, Team 1' },
      { player: 'Amber', bonus: 2, bonusFor: 'Game 1, Team 1' },
      { player: 'Alyssa', bonus: 2, bonusFor: 'Game 1, Team 1' },
      { player: 'Anna', bonus: 2, bonusFor: 'Game 1, Team 1' },
      { player: 'Alex', bonus: 2, bonusFor: 'Game 1, Team 1' },
      { player: 'Lily', bonus: 2, bonusFor: 'Game 1, Team 2' },
      { player: 'Isabelle', bonus: 2, bonusFor: 'Game 1, Team 2' },
      { player: 'Paula', bonus: 2, bonusFor: 'Game 1, Team 2' },
      { player: 'Aubrey', bonus: 2, bonusFor: 'Game 1, Team 2' },
      { player: 'Grace', bonus: 2, bonusFor: 'Game 1, Team 2' },
      { player: 'Samara', bonus: 2, bonusFor: 'Game 1, Team 2' },
      { player: 'Kaitlyn', bonus: 2, bonusFor: 'Game 1, Team 2' },
      { player: 'Ari', bonus: 2, bonusFor: 'Game 1, Team 2' },
      // Game 2.
      { player: 'Isabelle', bonus: 2, bonusFor: 'Game 2, Team 1' },
      { player: 'Grace', bonus: 2, bonusFor: 'Game 2, Team 1' },
      { player: 'Lily', bonus: 2, bonusFor: 'Game 2, Team 1' },
      { player: 'Samara', bonus: 2, bonusFor: 'Game 2, Team 1' },
      { player: 'Alyssa', bonus: 2, bonusFor: 'Game 2, Team 1' },
      { player: 'Parker', bonus: 2, bonusFor: 'Game 2, Team 1' },
      { player: 'Paula', bonus: 2, bonusFor: 'Game 2, Team 1' },
      { player: 'Amber', bonus: 2, bonusFor: 'Game 2, Team 1' },
      { player: 'Virginia', bonus: 2, bonusFor: 'Game 2, Team 1' },
      { player: 'Zoe', bonus: 2, bonusFor: 'Game 2, Team 1' },
      { player: 'Aubrey', bonus: 1, bonusFor: 'Game 2, Team 2' },
      { player: 'Kaitlyn', bonus: 1, bonusFor: 'Game 2, Team 2' },
      { player: 'Ari', bonus: 1, bonusFor: 'Game 2, Team 2' },
      { player: 'Anna', bonus: 1, bonusFor: 'Game 2, Team 2' },
      { player: 'Maya', bonus: 1, bonusFor: 'Game 2, Team 2' },
      // Game 3 — Team 1 carries no figure, so it scored nothing. Amber is
      // written twice on Team 2; she counts once.
      { player: 'Lily', bonus: 2, bonusFor: 'Game 3, Team 2' },
      { player: 'Amber', bonus: 2, bonusFor: 'Game 3, Team 2' },
      { player: 'Alex', bonus: 2, bonusFor: 'Game 3, Team 2' },
      { player: 'Parker', bonus: 2, bonusFor: 'Game 3, Team 2' },
      { player: 'Maya', bonus: 2, bonusFor: 'Game 3, Team 2' },
    ],
  },
  {
    sortDate: '2026-10-27',
    session: 'Training — a pairs game, then three sides',
    note:
      'Fourteen out, split into pairs for the first game, which Team 1 took ' +
      'a point a player. Then three sides: Team 3 five a player, Team 1 and ' +
      'Team 2 four each.',
    tally: [
      // Game 1 — the pairs game. 'Point for team 1' names the stat without a
      // figure, so it is one apiece, the way a bare name is.
      { player: 'Alyssa', bonus: 1, bonusFor: 'Game 1, Team 1' },
      { player: 'Isabelle', bonus: 1, bonusFor: 'Game 1, Team 1' },
      { player: 'Anna', bonus: 1, bonusFor: 'Game 1, Team 1' },
      { player: 'Aubrey', bonus: 1, bonusFor: 'Game 1, Team 1' },
      { player: 'Amber', bonus: 1, bonusFor: 'Game 1, Team 1' },
      { player: 'Ari', bonus: 1, bonusFor: 'Game 1, Team 1' },
      { player: 'Zoe', bonus: 1, bonusFor: 'Game 1, Team 1' },
      // Game 2 — three sides, all of them scoring.
      { player: 'Alyssa', bonus: 4, bonusFor: 'Game 2, Team 1' },
      { player: 'Parker', bonus: 4, bonusFor: 'Game 2, Team 1' },
      { player: 'Ari', bonus: 4, bonusFor: 'Game 2, Team 1' },
      { player: 'Aubrey', bonus: 4, bonusFor: 'Game 2, Team 1' },
      { player: 'Isabelle', bonus: 4, bonusFor: 'Game 2, Team 1' },
      { player: 'Zoe', bonus: 4, bonusFor: 'Game 2, Team 2' },
      { player: 'Kaitlyn', bonus: 4, bonusFor: 'Game 2, Team 2' },
      { player: 'Alex', bonus: 4, bonusFor: 'Game 2, Team 2' },
      { player: 'Maya', bonus: 4, bonusFor: 'Game 2, Team 2' },
      { player: 'Virginia', bonus: 5, bonusFor: 'Game 2, Team 3' },
      { player: 'Lily', bonus: 5, bonusFor: 'Game 2, Team 3' },
      { player: 'Amber', bonus: 5, bonusFor: 'Game 2, Team 3' },
      { player: 'Paula', bonus: 5, bonusFor: 'Game 2, Team 3' },
      { player: 'Anna', bonus: 5, bonusFor: 'Game 2, Team 3' },
    ],
  },
  {
    sortDate: '2026-10-28',
    session: 'Training — one game',
    note:
      'Sixteen out, two sides, one game. Team 1 took two a player and ' +
      'Team 2 one. Grace, Samara and Layla all back in.',
    tally: [
      { player: 'Lily', bonus: 2, bonusFor: 'Team 1' },
      { player: 'Paula', bonus: 2, bonusFor: 'Team 1' },
      { player: 'Aubrey', bonus: 2, bonusFor: 'Team 1' },
      { player: 'Kaitlyn', bonus: 2, bonusFor: 'Team 1' },
      { player: 'Zoe', bonus: 2, bonusFor: 'Team 1' },
      { player: 'Grace', bonus: 2, bonusFor: 'Team 1' },
      { player: 'Amber', bonus: 2, bonusFor: 'Team 1' },
      { player: 'Alex', bonus: 2, bonusFor: 'Team 1' },
      { player: 'Maya', bonus: 2, bonusFor: 'Team 1' },
      { player: 'Anna', bonus: 1, bonusFor: 'Team 2' },
      { player: 'Layla', bonus: 1, bonusFor: 'Team 2' },
      { player: 'Isabelle', bonus: 1, bonusFor: 'Team 2' },
      { player: 'Alyssa', bonus: 1, bonusFor: 'Team 2' },
      { player: 'Parker', bonus: 1, bonusFor: 'Team 2' },
      { player: 'Virginia', bonus: 1, bonusFor: 'Team 2' },
      { player: 'Samara', bonus: 1, bonusFor: 'Team 2' },
    ],
  },
  {
    sortDate: '2026-10-29',
    session: 'Training — a pairs game',
    note:
      'Sixteen out again, paired off. Team 1 took six a player, Team 2 two. ' +
      'The widest margin of the season.',
    tally: [
      { player: 'Virginia', bonus: 6, bonusFor: 'Team 1' },
      { player: 'Isabelle', bonus: 6, bonusFor: 'Team 1' },
      { player: 'Anna', bonus: 6, bonusFor: 'Team 1' },
      { player: 'Aubrey', bonus: 6, bonusFor: 'Team 1' },
      { player: 'Amber', bonus: 6, bonusFor: 'Team 1' },
      { player: 'Parker', bonus: 6, bonusFor: 'Team 1' },
      { player: 'Zoe', bonus: 6, bonusFor: 'Team 1' },
      { player: 'Kaitlyn', bonus: 6, bonusFor: 'Team 1' },
      { player: 'Alex', bonus: 2, bonusFor: 'Team 2' },
      { player: 'Samara', bonus: 2, bonusFor: 'Team 2' },
      { player: 'Grace', bonus: 2, bonusFor: 'Team 2' },
      { player: 'Maya', bonus: 2, bonusFor: 'Team 2' },
      { player: 'Lily', bonus: 2, bonusFor: 'Team 2' },
      { player: 'Alyssa', bonus: 2, bonusFor: 'Team 2' },
      { player: 'Paula', bonus: 2, bonusFor: 'Team 2' },
      { player: 'Ari', bonus: 2, bonusFor: 'Team 2' },
    ],
  },
]

// One player's haul from one session, priced by the rules above.
export function pointsFor(e) {
  // Every clean sheet is worth 1; one earned in goal or at the back is worth
  // 2, so it scores the extra on top. `back: true` means all of them were;
  // `backShutouts` says how many, for a keeper who only played some games.
  const shutouts = e.shutouts || 0
  const atTheBack = e.backShutouts != null ? e.backShutouts : e.back ? shutouts : 0

  return (
    (e.wins || 0) * 2 +
    (e.bangBangs || 0) +
    (e.goals || 0) +
    (e.assists || 0) +
    // `ga` is for the sheets that mark goals and assists as one stat and do
    // not say which is which. Same price either way, so nothing is lost.
    (e.ga || 0) +
    shutouts +
    atTheBack +
    (e.bonus || 0)
  )
}

// Season standings, highest first. Ties break alphabetically so the order is
// stable rather than dependent on who happens to be entered first.
export function standings() {
  const byPlayer = new Map()
  for (const session of pointsLog) {
    for (const e of session.tally || []) {
      const row = byPlayer.get(e.player) || {
        player: e.player,
        pts: 0,
        // Points per category, not raw counts, so the columns visibly add up
        // to the total. A win is 2, a clean sheet 1 or 2, everything else 1.
        winPts: 0,
        gaPts: 0,
        shutoutPts: 0,
        bangBangPts: 0,
        sessions: 0,
      }
      const shutouts = e.shutouts || 0
      const atTheBack = e.backShutouts != null ? e.backShutouts : e.back ? shutouts : 0

      row.pts += pointsFor(e)
      // A side total from a session scored its own way is still points won,
      // so it sits with the wins rather than in a column of its own.
      row.winPts += (e.wins || 0) * 2 + (e.bonus || 0)
      row.gaPts += (e.goals || 0) + (e.assists || 0) + (e.ga || 0)
      row.shutoutPts += shutouts + atTheBack
      row.bangBangPts += e.bangBangs || 0
      row.sessions += 1
      byPlayer.set(e.player, row)
    }
  }
  return [...byPlayer.values()].sort(
    (a, b) => b.pts - a.pts || a.player.localeCompare(b.player),
  )
}

// ---------------------------------------------------------------------
// OBSERVANCES — small print inside the card for that date. Each is keyed to
// a day that actually has a card, so multi-day holidays are folded into the
// nearest session rather than floating on their own. Jewish holidays begin
// at sundown the evening before.
// ---------------------------------------------------------------------
export const observances = [
  {
    sortDate: '2026-09-11',
    text: 'Erev Rosh Hashanah — begins at sundown. Rosh Hashanah runs Sep 12–13.',
  },
  {
    sortDate: '2026-09-21',
    text: 'Yom Kippur — through sundown. Kol Nidre began sundown Sep 20.',
  },
  {
    sortDate: '2026-09-25',
    text: 'Erev Sukkot — begins at sundown. Sukkot runs through Oct 2.',
  },
  {
    sortDate: '2026-10-03',
    text: 'Shemini Atzeret. Simchat Torah follows Oct 4.',
  },
  {
    sortDate: '2026-11-06',
    text: 'Diwali — Nov 6–10, main day Sunday Nov 8.',
  },
]

export const schedule = [
  {
    no: 1,
    date: 'Sat, Aug 15',
    sortDate: '2026-08-15',
    type: 'training',
    time: '9:00 AM',
    location: 'McDonogh — Field 16',
    clearance: true,
    kit: ['white', 'black', 'black'],
    focus: 'Tryouts — Day 1',
    note: '',
  },
  {
    no: 2,
    date: 'Sun, Aug 16',
    sortDate: '2026-08-16',
    type: 'training',
    time: '9:00 AM',
    location: 'McDonogh — Dixon Field (Turf)',
    clearance: true,
    kit: ['white', 'black', 'black'],
    focus: 'Tryouts — Day 2',
    note: '',
  },
  {
    no: 3,
    date: 'Mon, Aug 17',
    sortDate: '2026-08-17',
    type: 'training',
    time: '9:00 AM',
    location: 'McDonogh — Field 16',
    clearance: true,
    kit: ['white', 'black', 'black'],
    cancelled: true,
    focus: 'Tryouts — Day 3',
    note:
      'Field 16 is closed because of rain. Selection still goes ahead: 22–23 players ' +
      'will be picked for the first training session on Aug 18 and the Orange v. White ' +
      'match on Aug 19, 7:00 PM on the turf. Players will get a phone call from the ' +
      'coaching staff on the number they gave at registration — reply to the email if ' +
      'you want a different number used. All returning players are through and will ' +
      'not be called.',
  },
  {
    no: 4,
    date: 'Tue, Aug 18',
    sortDate: '2026-08-18',
    type: 'training',
    time: '9:00 AM',
    location: 'McDonogh — Field 16',
    focus: 'Training',
    note: 'We are running the Yo-Yo test.',
    resources: [
      {
        label: 'How the Yo-Yo test works',
        url: 'https://www.theyoyotest.com/',
        hint: 'Description only — do not buy anything from the site.',
      },
      {
        label: 'Yo-Yo test recording',
        url: 'https://drive.google.com/file/d/1AFVyMUyEkN3FmpApFKUPpXsGxQvIampX/view',
        hint: 'This is the recording we run to.',
      },
    ],
  },
  {
    no: 5,
    date: 'Wed, Aug 19',
    sortDate: '2026-08-19',
    type: 'match',
    home: true,
    scrimmage: true,
    opponent: 'Orange v. White match',
    title: 'Orange v. White match',
    time: '7:00 PM',
    teamTalk: '6:00 PM',
    teamTalkRoom: 'Alumni Room',
    location: 'McDonogh — Dixon Field (Turf)',
    result: '',
    focus: '',
    note: 'Intra-squad.',
    practicePoints: {
      first: true,
      format: '3 × 25-minute matches',
    },
    // Intra-squad: two sides, each with its own kit, meeting room and squad.
    teams: [
      {
        name: 'Team Orange',
        kit: ['orange', 'white', 'white'],
        meetIn: 'the Cage',
        players: [
          'Parker', 'Anna', 'Alyssa', 'Isabelle', 'Amber',
          'Maya', 'Zoe', 'Lily', 'Ari', 'Cassie',
        ],
      },
      {
        name: 'Team White',
        kit: ['white', 'black', 'black'],
        meetIn: 'the Alumni Room',
        players: [
          'Kaitlyn', 'Virginia', 'Samara', 'Alex', 'Aubrey',
          'Grace', 'Paula', 'Layla', 'Kate',
        ],
      },
    ],
  },
  {
    no: 6,
    date: 'Thu, Aug 20',
    sortDate: '2026-08-20',
    type: 'training',
    time: '11:00 AM',
    location: 'McDonogh — Field 16',
    focus: 'Training',
    note: '',
    changed: [{ field: 'Time', from: '12:00 PM', to: '11:00 AM' }],
    // No kit per side — both wear the day's training kit, shown above.
    // Cassie starts on Mary's second list but went in goal for Orange when
    // the keepers switched.
    teams: [
      {
        name: 'Orange',
        players: ['Kaitlyn', 'Parker', 'Isabelle', 'Alex', 'Zoe', 'Aubrey', 'Lily', 'Kate', 'Cassie'],
      },
      {
        name: 'Grey',
        players: ['Anna', 'Virginia', 'Samara', 'Alyssa', 'Amber', 'Ari', 'Grace', 'Maya'],
      },
    ],
  },
  {
    no: 7,
    date: 'Fri, Aug 21',
    sortDate: '2026-08-21',
    type: 'match',
    home: 'neutral',
    scrimmage: true,
    opponent: 'Dulaney High School',
    time: '3:00 PM',
    arrive: '2:00 PM',
    location: 'Seminary Park — Turf Field',
    result: '',
    focus: '',
    // Named rather than built from a colour, since the top is the training
    // top and the socks are the plain ones, not the usual match pair.
    kit: {
      shirt: { color: KIT_COLORS.black.color, label: 'Black training top' },
      shorts: { color: KIT_COLORS.black.color, label: 'Black shorts' },
      socks: { color: KIT_COLORS.black.color, label: 'Plain black socks — bring your own' },
    },
    note:
      'Everyone bring plain black socks — they are not being issued. ' +
      'Bring the black training top too. The new black shorts will be issued to you.',
  },
  {
    no: 101,
    date: 'Mon, Aug 24',
    sortDate: '2026-08-24',
    type: 'event',
    title: 'Uniform pickup',
    time: '3:15 PM',
    location: 'McDonogh — Rollins-Luetkemeyer Athletic Center',
    note: 'Meet in the RL Center at 3:15 to collect your uniform, before training.',
  },
  {
    no: 8,
    date: 'Mon, Aug 24',
    sortDate: '2026-08-24',
    type: 'training',
    time: '4:00 PM',
    location: 'McDonogh — Field 16',
    focus: 'Training',
    note: '',
  },
  {
    no: 102,
    date: 'Tue, Aug 25',
    sortDate: '2026-08-25',
    type: 'event',
    title: 'Media day',
    time: 'TBA',
    tentative: true,
    location: '',
    note: 'Time and place to be confirmed.',
  },
  {
    no: 9,
    date: 'Tue, Aug 25',
    sortDate: '2026-08-25',
    type: 'training',
    time: '3:00 PM',
    location: 'McDonogh — Field 16',
    focus: 'Training',
    note: '',
    changed: [{ field: 'Time', from: '4:00 PM', to: '3:00 PM' }],
    // No kit per side — Tuesday's training kit is all black anyway, so the
    // side names are the bibs.
    teams: [
      {
        name: 'Black',
        players: ['Parker', 'Ari', 'Alex', 'Isabelle', 'Layla', 'Anna', 'Paula', 'Amber'],
      },
      {
        name: 'Orange',
        // Everyone not on Black. Mary and Viv are injured, so they are not
        // on either side and take no points.
        players: [
          'Kate', 'Kaitlyn', 'Grace', 'Samara', 'Alyssa', 'Zoe',
          'Virginia', 'Lily', 'Maya', 'Aubrey', 'Cassie',
        ],
      },
    ],
  },
  {
    no: 10,
    date: 'Wed, Aug 26',
    sortDate: '2026-08-26',
    type: 'match',
    home: true,
    scrimmage: true,
    opponent: 'Hereford High School',
    time: '4:15 PM',
    location: 'McDonogh — Field 16',
    teamTalk: '3:00 PM',
    teamTalkRoom: 'Mullan Board Room',
    result: '',
    focus: '',
    kit: ['black', 'orange', 'black'],
    note: '',
  },
  {
    no: 11,
    date: 'Thu, Aug 27',
    sortDate: '2026-08-27',
    type: 'training',
    cancelled: true,
    time: '4:00 PM',
    location: 'McDonogh — Field 16',
    focus: 'Training',
    note: 'No training today.',
  },
  {
    no: 12,
    date: 'Fri, Aug 28',
    sortDate: '2026-08-28',
    type: 'training',
    time: '4:00 PM',
    location: 'McDonogh — Field 16',
    focus: 'Training',
    note: '',
  },
  {
    no: 13,
    date: 'Mon, Aug 31',
    sortDate: '2026-08-31',
    type: 'training',
    time: '2:00 PM',
    location: 'McDonogh — Field 16',
    focus: 'Training',
    note: '',
    changed: [{ field: 'Time', from: '4:00 PM', to: '2:00 PM' }],
  },
  {
    no: 14,
    date: 'Tue, Sep 1',
    sortDate: '2026-09-01',
    type: 'training',
    time: '4:00 PM',
    location: 'McDonogh — Field 16',
    focus: 'Training',
    note: '',
  },
  {
    no: 15,
    date: 'Wed, Sep 2',
    sortDate: '2026-09-02',
    type: 'match',
    home: true,
    opponent: 'Bishop Denis J. O\'Connell H.S.',
    time: '4:15 PM',
    location: 'McDonogh — Field 16',
    teamTalk: '3:15 PM',
    teamTalkRoom: 'Mullan Board Room',
    result: '',
    focus: '',
    kit: ['black', 'black', 'black'],
    note: 'If you are going to the training room, go early.',
  },
  {
    no: 16,
    date: 'Thu, Sep 3',
    sortDate: '2026-09-03',
    type: 'training',
    time: '4:00 PM',
    location: 'McDonogh — Field 16',
    focus: 'Training',
    note: '',
  },
  {
    no: 17,
    date: 'Fri, Sep 4',
    sortDate: '2026-09-04',
    type: 'match',
    home: true,
    opponent: 'Cumberland Valley High School, PA',
    time: '4:40 PM',
    location: 'McDonogh — Field 16',
    result: '',
    focus: '',
    note: 'Cumberland Valley\u2019s bus was delayed.',
    changed: [{ field: 'Kick-off', from: '4:15 PM', to: '4:40 PM' }],
  },
  {
    no: 18,
    date: 'Mon, Sep 7',
    sortDate: '2026-09-07',
    type: 'training',
    time: '5:30 PM',
    location: 'McDonogh — Field 16',
    focus: 'Training',
    note: 'Labor Day — later start, no classes.',
  },
  {
    no: 103,
    date: 'Tue, Sep 8',
    sortDate: '2026-09-08',
    type: 'event',
    title: 'Parent meeting',
    time: '12:10 PM',
    location: 'Zoom',
    note: 'On Zoom. The link is below.',
    resources: [
      {
        label: 'Join the Zoom meeting',
        url: 'https://mcdonogh.zoom.us/j/6922573881',
        hint: 'Coach Canellakis\u2019s room \u2014 Meeting ID 692 257 3881.',
      },
    ],
  },
  {
    no: 19,
    date: 'Tue, Sep 8',
    sortDate: '2026-09-08',
    type: 'match',
    home: true,
    opponent: 'Paul VI Catholic H.S., VA',
    time: '4:30 PM',
    location: 'McDonogh — Field 16',
    result: '',
    focus: '',
    note: '',
  },
  {
    no: 20,
    date: 'Wed, Sep 9',
    sortDate: '2026-09-09',
    type: 'training',
    time: '4:00 PM',
    location: 'McDonogh — Field 16',
    focus: 'Training',
    note: '',
  },
  {
    no: 21,
    date: 'Thu, Sep 10',
    sortDate: '2026-09-10',
    type: 'training',
    time: '4:00 PM',
    location: 'McDonogh — Field 16',
    focus: 'Training',
    note: '',
  },
  {
    no: 22,
    date: 'Fri, Sep 11',
    sortDate: '2026-09-11',
    type: 'match',
    home: true,
    opponent: 'St. Paul\'s School for Girls',
    time: '3:30 PM',
    teamTalk: '2:45 PM',
    dismissal: '2:00 PM',
    kit: ['black', 'black', 'black'],
    location: 'McDonogh — Field 16',
    result: '',
    focus: '',
    note: 'IAAM. Early 3:30 start so everyone is home before sundown for Rosh Hashanah.',
    // Briefly moved to 4:30 and back before kick-off. Game played, so the
    // notice comes down.
    changed: [],
  },
  // Kept ahead of Tuesday's training in the array: same date, and ties keep
  // array order.
  {
    no: 104,
    date: 'Tue, Sep 15',
    sortDate: '2026-09-15',
    type: 'assignment',
    title: 'Hudl assignment due',
    time: '8:30 AM',
    location: '',
    note: 'Set after the St. Paul’s game. Team code required.',
    changed: [{ field: 'Due date', from: 'Monday 8:30 AM', to: 'Tuesday 8:30 AM' }],
  },
  {
    no: 23,
    date: 'Mon, Sep 14',
    sortDate: '2026-09-14',
    type: 'training',
    time: '4:00 PM',
    location: 'McDonogh — Field 16',
    focus: 'Training',
    note: '',
  },
  // The TBA scrimmage that was here has been dropped. Per the standing rule,
  // a weekday without a match is a training day.
  {
    no: 24,
    date: 'Tue, Sep 15',
    sortDate: '2026-09-15',
    type: 'training',
    time: '4:00 PM',
    location: 'McDonogh — Field 16',
    focus: 'Training',
    note: '',
  },
  {
    no: 25,
    date: 'Wed, Sep 16',
    sortDate: '2026-09-16',
    type: 'match',
    home: true,
    opponent: 'Mount de Sales Academy',
    time: '4:30 PM',
    location: 'McDonogh — Field 16',
    result: '',
    focus: '',
    note: 'IAAM.',
    // Was briefly 6:30 on the turf. Flagged because a calendar that refreshed
    // inside that window is showing the wrong time and the wrong field.
    changed: [
      { field: 'Time', from: '6:30 PM', to: '4:30 PM' },
      { field: 'Venue', from: 'Dixon Field (Turf)', to: 'Field 16' },
    ],
  },
  {
    no: 26,
    date: 'Thu, Sep 17',
    sortDate: '2026-09-17',
    type: 'training',
    time: '4:00 PM',
    location: 'McDonogh — Field 16',
    // Thursday is normally grey/white/white.
    kit: ['black', 'black', 'black'],
    focus: 'Training',
    note: '',
  },
  {
    no: 27,
    date: 'Fri, Sep 18',
    sortDate: '2026-09-18',
    type: 'training',
    cancelled: true,
    time: '4:00 PM',
    location: 'McDonogh — Field 16',
    focus: 'Training',
    note:
      'We are going to cancel today\u2019s session. Lots of sickness and little ' +
      'injuries that could just use some rest for the big game tomorrow.\n\n' +
      'With that said, I know there is a lot going on tonight. I want to ask that ' +
      'in the same spirit of us cancelling training, you do your part by going home ' +
      'and resting. A night home just relaxing will do you a world of good.\n\n' +
      'YNWA,\nHarry',
  },
  {
    no: 28,
    date: 'Sat, Sep 19',
    sortDate: '2026-09-19',
    type: 'match',
    home: 'neutral',
    opponent: 'Agnes Irwin School (PA)',
    time: '4:00 PM',
    location: 'Mercy High School',
    // 90 minutes before kick-off.
    arrive: '2:30 PM',
    // Showcase day at Mercy. Per the host: IAAM sides in home dark kit.
    kit: ['black', 'black', 'black'],
    result: '',
    focus: '',
    note:
      'Showcase at Mercy, played on the turf. Spectators pay $5 at the gate, cash ' +
      'only — tell your families. Water is provided; the trainer is on site ' +
      'all day, bring your own tape.',
  },
  {
    no: 29,
    date: 'Mon, Sep 21',
    sortDate: '2026-09-21',
    type: 'training',
    cancelled: true,
    time: '4:00 PM',
    location: 'McDonogh — Field 16',
    focus: 'Training',
    note: '',
  },
  {
    no: 30,
    date: 'Tue, Sep 22',
    sortDate: '2026-09-22',
    type: 'match',
    home: false,
    opponent: 'Liberty High School',
    time: '6:30 PM',
    dismissal: '3:15 PM',
    location: 'Liberty High School',
    result: '',
    focus: '',
    note: '',
  },
  {
    no: 31,
    date: 'Wed, Sep 23',
    sortDate: '2026-09-23',
    type: 'training',
    time: '4:00 PM',
    location: 'McDonogh — Field 16',
    focus: 'Training',
    note: '',
  },
  {
    no: 32,
    date: 'Thu, Sep 24',
    sortDate: '2026-09-24',
    type: 'training',
    time: '4:00 PM',
    location: 'McDonogh — Field 16',
    focus: 'Training',
    note: '',
  },
  {
    no: 33,
    date: 'Fri, Sep 25',
    sortDate: '2026-09-25',
    type: 'match',
    home: false,
    opponent: 'Our Lady of Good Counsel H.S.',
    time: '5:30 PM',
    dismissal: '2:15 PM',
    location: 'Our Lady of Good Counsel H.S.',
    kit: ['white', 'white', 'white'],
    // The weekly athletic calendar said 2:30; moved to 2:15 on the day. The
    // notice names 1:30, which is what was published all week.
    changed: [{ field: 'Dismissal', from: '1:30 PM', to: '2:15 PM' }],
    // From Good Counsel's visiting-team letter.
    note:
      'Grey practice shirt for the warm-up. All white for the game.\n\n' +
      'Dismissal 2:15. We travel on Mini 109 and Transit 3.\n\n' +
      'Kline Stadium. The bus drops at the main stadium entrance.\n\n' +
      'Bring a water bottle \u2014 there is a cooler on the bench but no cups. Our ' +
      'bench is opposite the main stand, nearest the scoreboard. Nothing on the ' +
      'turf: no food, gum or seeds, and clear the bench afterwards.\n\n' +
      'Families: park in any marked space on campus, and sit in the main stand ' +
      'below the press box on the school side \u2014 not behind the benches. ' +
      'Bathrooms are just inside the main stadium gates. No pets.',
    result: '',
    focus: '',
  },
  {
    no: 34,
    date: 'Mon, Sep 28',
    sortDate: '2026-09-28',
    type: 'training',
    time: '4:00 PM',
    location: 'McDonogh — Field 16',
    focus: 'Training',
    note: '',
  },
  {
    no: 35,
    date: 'Tue, Sep 29',
    sortDate: '2026-09-29',
    type: 'training',
    time: '4:00 PM',
    location: 'McDonogh — Field 16',
    focus: 'Training',
    note: '',
  },
  {
    no: 36,
    date: 'Wed, Sep 30',
    sortDate: '2026-09-30',
    type: 'match',
    home: false,
    opponent: 'Notre Dame Prep',
    time: '6:00 PM',
    dismissal: '3:15 PM',
    location: 'Notre Dame Prep',
    result: '',
    focus: '',
    note:
      'IAAM.\n\n' +
      'Dinner in the Alumni Room at 4:00 PM. Bus rolls out at 4:30 PM — ' +
      'same bus groups as last time (see Bus Groups).',
  },
  {
    no: 37,
    date: 'Thu, Oct 1',
    sortDate: '2026-10-01',
    type: 'training',
    time: '4:00 PM',
    location: 'McDonogh — Field 16',
    focus: 'Training',
    note: '',
  },
  // type: 'note' marks a day with no session — a card carrying no time or badge.
  {
    no: 38,
    date: 'Fri, Oct 2',
    sortDate: '2026-10-02',
    type: 'note',
    title: 'College Visit Weekend',
    time: '',
    location: '',
    note: '',
  },
  {
    no: 67,
    date: 'Sat, Oct 3',
    sortDate: '2026-10-03',
    type: 'note',
    title: 'College Visit Weekend',
    time: '',
    location: '',
    note: '',
  },
  {
    no: 68,
    date: 'Sun, Oct 4',
    sortDate: '2026-10-04',
    type: 'note',
    title: 'College Visit Weekend',
    time: '',
    location: '',
    note: '',
  },
  {
    no: 39,
    date: 'Mon, Oct 5',
    sortDate: '2026-10-05',
    type: 'training',
    time: '4:00 PM',
    location: 'McDonogh — Field 16',
    focus: 'Training',
    note: '',
  },
  {
    no: 40,
    date: 'Tue, Oct 6',
    sortDate: '2026-10-06',
    type: 'match',
    home: true,
    opponent: 'Sidwell Friends School',
    time: '4:45 PM',
    location: 'McDonogh — Field 16',
    // Time matches the school's athletics page, which is also why this is
    // no longer tentative. The notice names 6:30, the time that stood for a
    // fortnight; 5:00 was live for minutes. Venue moved off the turf.
    changed: [
      { field: 'Time', from: '6:30 PM', to: '4:45 PM' },
      { field: 'Venue', from: 'Dixon Field (Turf)', to: 'Field 16' },
    ],
    result: '',
    focus: '',
    note: '',
  },
  {
    no: 41,
    date: 'Wed, Oct 7',
    sortDate: '2026-10-07',
    type: 'training',
    time: '4:00 PM',
    location: 'McDonogh — Dixon Field (Turf)',
    focus: 'Training',
    note: 'On the turf today — Field 16 has a JV game.',
    changed: [{ field: 'Location', from: 'Field 16', to: 'Dixon Field (Turf)' }],
  },
  {
    no: 42,
    date: 'Thu, Oct 8',
    sortDate: '2026-10-08',
    type: 'training',
    time: '4:00 PM',
    location: 'McDonogh — Field 16',
    focus: 'Training',
    note: '',
  },
  {
    no: 43,
    date: 'Fri, Oct 9',
    sortDate: '2026-10-09',
    type: 'match',
    home: false,
    opponent: 'Mercy High School',
    time: '7:00 PM',
    dismissal: '3:15 PM',
    // Football has the Alumni Room, so we meet in Parsons office.
    teamTalk: '4:00 PM',
    teamTalkRoom: 'Parsons office',
    location: 'Mercy High School',
    result: '',
    focus: '',
    note: 'IAAM.',
  },
  {
    no: 44,
    date: 'Mon, Oct 12',
    sortDate: '2026-10-12',
    type: 'training',
    time: '4:00 PM',
    location: 'McDonogh — Dixon Field (Turf)',
    // 4:00 film through to 5:45 on the turf, rather than the usual 90.
    minutes: 105,
    focus: 'Film, then turf',
    note:
      'Film in the Eagles Nest at 4:00. On the turf from 4:30 until about ' +
      '5:45, so everyone makes the late bus.\n\n' +
      'The grass is closed \u2014 11, 12, 13 and 16 are all shut after the ' +
      'rain. We are sharing the turf, so keep to our half.',
  },
  {
    no: 45,
    date: 'Tue, Oct 13',
    sortDate: '2026-10-13',
    type: 'training',
    time: '4:00 PM',
    location: 'McDonogh — Field 16',
    focus: 'Training',
    note: '',
  },
  {
    no: 46,
    date: 'Wed, Oct 14',
    sortDate: '2026-10-14',
    type: 'match',
    home: true,
    opponent: 'Severn School',
    time: '4:30 PM',
    location: 'McDonogh — Field 16',
    result: '',
    focus: '',
    note: '',
  },
  {
    no: 47,
    date: 'Thu, Oct 15',
    sortDate: '2026-10-15',
    type: 'training',
    time: '4:00 PM',
    location: 'McDonogh — Field 16',
    focus: 'Training',
    note: '',
  },
  {
    no: 48,
    date: 'Fri, Oct 16',
    sortDate: '2026-10-16',
    type: 'match',
    home: true,
    opponent: 'Maryvale Preparatory School',
    time: '4:00 PM',
    dismissal: '2:45 PM',
    location: 'McDonogh — Dixon Field (Turf)',
    changed: [
      { field: 'Time', from: '4:30 PM', to: '4:00 PM' },
      { field: 'Venue', from: 'Field 16', to: 'Dixon Field (Turf)' },
    ],
    result: '',
    focus: '',
    note: 'IAAM.',
  },
  {
    no: 49,
    date: 'Mon, Oct 19',
    sortDate: '2026-10-19',
    type: 'training',
    time: '4:00 PM',
    location: 'McDonogh — Field 16',
    focus: 'Training',
    note: '',
  },
  {
    no: 50,
    date: 'Tue, Oct 20',
    sortDate: '2026-10-20',
    type: 'training',
    time: '4:00 PM',
    // Had the turf under the allocation; back on grass.
    location: 'McDonogh — Field 16',
    focus: 'Training',
    note: '',
  },
  {
    no: 51,
    date: 'Wed, Oct 21',
    sortDate: '2026-10-21',
    type: 'match',
    home: true,
    opponent: 'John Carroll School',
    time: '4:30 PM',
    location: 'McDonogh — Field 16',
    seniorDay: true,
    result: '',
    focus: '',
    note: '',
  },
  {
    no: 52,
    date: 'Thu, Oct 22',
    sortDate: '2026-10-22',
    type: 'training',
    time: '4:00 PM',
    location: 'McDonogh — Field 16',
    // Thursday is normally grey/white/white.
    kit: ['white', 'blue', 'white'],
    focus: 'Training',
    note: '',
  },
  {
    no: 53,
    date: 'Fri, Oct 23',
    sortDate: '2026-10-23',
    type: 'match',
    home: false,
    opponent: 'Roland Park Country School',
    time: '4:00 PM',
    dismissal: '2:00 PM',
    location: 'Roland Park Country School',
    result: '',
    focus: '',
    note:
      'IAAM.\n\nBus leaves at 2:20 PM, twenty minutes after dismissal — same ' +
      'bus groups as always (see Bus Groups).',
  },
  {
    no: 54,
    date: 'Mon, Oct 26',
    sortDate: '2026-10-26',
    type: 'match',
    home: true,
    opponent: 'Archbishop Spalding',
    time: '4:00 PM',
    teamTalk: '3:15 PM',
    dismissal: '2:45 PM',
    location: 'McDonogh — Field 16',
    result: '',
    focus: '',
    note: '',
    changed: [{ field: 'Kick-off', from: '4:30 PM', to: '4:00 PM' }],
  },
  {
    no: 55,
    date: 'Tue, Oct 27',
    sortDate: '2026-10-27',
    type: 'training',
    time: '4:00 PM',
    location: 'McDonogh — Field 16',
    focus: 'Training',
    note: '',
  },
  {
    no: 56,
    date: 'Wed, Oct 28',
    sortDate: '2026-10-28',
    type: 'training',
    time: '4:00 PM',
    location: 'McDonogh — Field 16',
    focus: 'Training',
    note: '',
  },
  {
    no: 57,
    date: 'Thu, Oct 29',
    sortDate: '2026-10-29',
    type: 'training',
    time: '4:00 PM',
    location: 'McDonogh — Field 16',
    focus: 'Training',
    note: '',
  },
  {
    no: 58,
    date: 'Fri, Oct 30',
    sortDate: '2026-10-30',
    type: 'match',
    home: false,
    playoff: true,
    opponent: 'IAAM Playoffs — Quarterfinals',
    time: '3:30 PM',
    kit: ['black', 'black', 'black'],
    location: 'TBD',
    result: '',
    focus: '',
    note: 'Site & opponent by seeding.',
    changed: [{ field: 'Kick-off', from: '4:00 PM', to: '3:30 PM' }],
  },
  {
    no: 59,
    date: 'Mon, Nov 2',
    sortDate: '2026-11-02',
    type: 'training',
    time: '4:00 PM',
    location: 'McDonogh — Field 16',
    focus: 'Training',
    note: '',
  },
  {
    no: 60,
    date: 'Tue, Nov 3',
    sortDate: '2026-11-03',
    type: 'training',
    time: '4:00 PM',
    location: 'McDonogh — Field 16',
    focus: 'Training',
    note: '',
  },
  {
    no: 61,
    date: 'Wed, Nov 4',
    sortDate: '2026-11-04',
    type: 'match',
    home: true,
    playoff: true,
    opponent: 'IAAM Playoffs — Semifinals',
    time: '4:30 PM',
    dismissal: '1:30 PM',
    location: 'TBD',
    result: '',
    focus: '',
    note: 'Site & opponent by seeding.',
    changed: [{ field: 'Kick-off', from: '4:00 PM', to: '4:30 PM' }],
    resources: [
      {
        label: 'Watch the livestream',
        url: 'https://fan.hudl.com/usa/md/severn/organization/15439/archbishop-spalding-high-school/schedule?date=2026-11-01&range=Week&s=U2NoZWR1bGVFbnRyeTM1MTYzMDMz',
        hint: 'Hudl Fan — for anyone who cannot be there.',
      },
    ],
  },
  {
    no: 62,
    date: 'Thu, Nov 5',
    sortDate: '2026-11-05',
    type: 'training',
    time: '4:00 PM',
    location: 'McDonogh — Field 16',
    focus: 'Training',
    note: '',
  },
  {
    no: 63,
    date: 'Fri, Nov 6',
    sortDate: '2026-11-06',
    type: 'training',
    time: '4:00 PM',
    location: 'McDonogh — Field 16',
    focus: 'Training',
    note: 'Meet in the Board Room at 3:45 before we go out.',
  },
  // Added session — weekends are otherwise off.
  {
    no: 66,
    date: 'Sun, Oct 25',
    sortDate: '2026-10-25',
    type: 'training',
    time: '4:15 PM',
    location: 'McDonogh — Field 16',
    focus: 'Training',
    note: 'We start at 4:15 today, not 4:00. Be on the field ready to go.',
    changed: [{ field: 'Time', from: '4:00 PM', to: '4:15 PM' }],
  },
  // Paul VI (NJ) is parked — they can only play on a weekend, and no weekend in the
  // Sep 30 → Oct 9 gap is available. Re-add with a weekend sortDate if a date is agreed.
  // Championship day runs in three parts, so it gets three cards. They sit
  // here in the order they happen — the list sorts by date alone, so within
  // a day the array order is the running order.
  {
    no: 106,
    date: 'Sat, Nov 7',
    sortDate: '2026-11-07',
    type: 'training',
    time: '10:30 AM',
    // Short, and the Board Room meeting follows — the usual 90 would have
    // the two overlapping in a calendar app.
    minutes: 30,
    location: 'McDonogh — Field 16',
    focus: 'Championship morning session',
    note: 'Championship morning starts here. Board Room meeting straight after.',
    changed: [{ field: 'Time', from: '10:00 AM', to: '10:30 AM' }],
  },
  {
    no: 105,
    date: 'Sat, Nov 7',
    sortDate: '2026-11-07',
    type: 'event',
    title: 'Board Room meeting',
    time: '11:00 AM',
    minutes: 45,
    location: 'McDonogh — Board Room',
    note:
      'Straight in off the field. Finishes around 11:30–11:45, then home ' +
      'to rest and relax.\n\n' +
      'Back at McDonogh for 3:15. The bus leaves at 4:00.',
  },
  {
    no: 64,
    date: 'Sat, Nov 7',
    sortDate: '2026-11-07',
    type: 'match',
    home: 'neutral',
    playoff: true,
    opponent: 'IAAM Championship',
    time: '5:30 PM',
    arrive: '3:15 PM',
    location: 'Stevenson University — Mustang Stadium',
    result: '',
    focus: '',
    note: 'Meet at school at 3:15. We leave at 4:00.',
    changed: [{ field: 'Kick-off', from: 'TBA', to: '5:30 PM' }],
  },
  // Last thing on the calendar, and pinned so it sits above the list while
  // everything else scrolls under it. The instructions are public; the grid
  // of who still owes what is behind the players' code.
  {
    no: 107,
    date: 'Mon, Nov 30',
    sortDate: '2026-11-30',
    type: 'event',
    pinned: true,
    title: 'Uniform return',
    time: 'TBA',
    location: 'McDonogh — Mary Beth Todd’s office',
    uniformReturn: true,
    note:
      'Four items go back: black top, black shorts, white top, white ' +
      'shorts. They go to Mary Beth Todd’s office, and anything not ' +
      'returned is charged to the family.\n\n' +
      'Wash them, bring all four in together, and hand them to Mary Beth ' +
      'in person so she can check you off.',
  },
  {
    no: 108,
    date: 'Tue, Dec 8',
    sortDate: '2026-12-08',
    type: 'event',
    title: 'Team banquet',
    time: '4:30 PM',
    location: 'McDonogh — Lyceum',
    note: '',
  },
]
