export interface Highlight {
  title: string;
  url: string;
  description: string;
  youtubeId?: string;
}

export interface Game {
  week: string;
  opponent: string;
  location: "Home" | "Away";
  result: "W" | "L";
  yards: number;
  plays: number;
  ypp: number;
  pukaYards: number;
  isPlayoff: boolean;
  highlights: Highlight[];
}

export const games: Game[] = [
  // Regular Season
  {
    week: "1", opponent: "HOU", location: "Home", result: "W", yards: 296, plays: 57, ypp: 5.19, pukaYards: 130, isPlayoff: false,
    highlights: [
      { title: "Every catch from 130-yard game", url: "https://www.nfl.com/videos/every-puka-nacua-catch-from-130-yard-game-vs-texans-week-1", description: "All 10 receptions for 130 yards in the season opener — NFL.com", youtubeId: "P3ddTtD9soA" },
      { title: "Every catch vs. Texans", url: "https://www.therams.com/video/every-puka-nacua-catch-130-yard-game-vs-houston-texans-week-1-win", description: "Puka's 130-yard effort to kick off the 2025 campaign — therams.com" },
    ],
  },
  {
    week: "2", opponent: "TEN", location: "Away", result: "W", yards: 439, plays: 59, ypp: 7.44, pukaYards: 91, isPlayoff: false,
    highlights: [
      { title: "Best rushes and catches vs. Titans", url: "https://www.nfl.com/videos/puka-nacua-s-best-rushes-and-catches-vs-titans-week-2", description: "91 receiving yards plus a 45-yard rushing TD on a jet sweep — NFL.com", youtubeId: "s5coAPEuOOQ" },
      { title: "45-yard rushing TD", url: "https://www.nfl.com/videos/can-t-miss-play-45-yard-td-puka-nacua-dashes-past-titans-for-long-score", description: "Can't-Miss Play: Puka dashes past the Titans for a long score — NFL.com" },
    ],
  },
  {
    week: "3", opponent: "PHI", location: "Away", result: "L", yards: 356, plays: 66, ypp: 5.39, pukaYards: 112, isPlayoff: false,
    highlights: [
      { title: "Best catches from 112-yard game vs. Eagles", url: "https://www.therams.com/video/puka-nacua-best-catches-112-yard-game-11-receptions-vs-philadelphia-eagles-week-3", description: "11 receptions for 112 yards in a heartbreaking 26-33 collapse — therams.com", youtubeId: "lMgIUQya1BQ" },
    ],
  },
  {
    week: "4", opponent: "IND", location: "Home", result: "W", yards: 462, plays: 70, ypp: 6.60, pukaYards: 170, isPlayoff: false,
    highlights: [
      { title: "Best catches from career-high 170-yard game", url: "https://www.nfl.com/videos/puka-nacua-s-best-catches-from-career-high-170-yard-game-vs-colts-week-4", description: "Career-high 170 yards on 13 receptions, NFC Offensive Player of the Week — NFL.com", youtubeId: "fwDjgk63G9o" },
      { title: "Every reception vs. Colts", url: "https://www.therams.com/video/every-reception-puka-nacua-career-high-170-yard-game-vs-indianapolis-colts-week-4", description: "All 13 catches including a diving 4th-and-2 TD to tie the game — therams.com" },
    ],
  },
  {
    week: "5", opponent: "SFO", location: "Home", result: "L", yards: 456, plays: 64, ypp: 7.13, pukaYards: 85, isPlayoff: false,
    highlights: [
      { title: "Every catch from 10-reception game vs. 49ers", url: "https://www.nfl.com/videos/every-catch-from-puka-nacua-s-10-reception-game-vs-49ers-week-5", description: "10 receptions for 85 yards and a TD — first player ever with 50 catches through 5 games — NFL.com", youtubeId: "qAGOfj2mlrc" },
    ],
  },
  {
    week: "6", opponent: "BAL", location: "Away", result: "W", yards: 241, plays: 51, ypp: 4.73, pukaYards: 28, isPlayoff: false,
    highlights: [
      { title: "23-yard catch vs. Ravens", url: "https://www.therams.com/video/rams-matthew-stafford-puka-nacua-23-yard-play-mt-bank-stadium-week-6", description: "Puka's biggest play before exiting with an ankle sprain — therams.com", youtubeId: "2MAidsTY9Y4" },
    ],
  },
  {
    week: "7", opponent: "JAX", location: "Away", result: "W", yards: 271, plays: 62, ypp: 4.37, pukaYards: 0, isPlayoff: false,
    highlights: [],
  },
  {
    week: "9", opponent: "NOR", location: "Home", result: "W", yards: 438, plays: 77, ypp: 5.69, pukaYards: 95, isPlayoff: false,
    highlights: [
      { title: "Best catches from 95-yard game vs. Saints", url: "https://www.therams.com/video/puka-nacua-best-catches-7-reception-95-receiving-yard-game-vs-new-orleans-saints", description: "7 receptions for 95 yards — passed Michael Thomas for most catches through 35 career games — therams.com", youtubeId: "HnFdlXy7F3g" },
      { title: "39-yard diving TD", url: "https://www.therams.com/video/rams-puka-nacua-dives-39-yard-touchdown-catch-saints-week-9-sofi-stadium", description: "Diving 39-yard touchdown from Stafford to extend the lead — therams.com", youtubeId: "KvpD8LgOIE4" },
    ],
  },
  {
    week: "10", opponent: "SFO", location: "Away", result: "W", yards: 401, plays: 67, ypp: 5.99, pukaYards: 64, isPlayoff: false,
    highlights: [
      { title: "Rams vs. 49ers highlights", url: "https://www.nfl.com/videos/rams-vs-49ers-highlights-week-10-x1828", description: "5 catches for 64 yards and a 22-yard TD in a dominant 42-26 road win — NFL.com", youtubeId: "1Jf5TUu8jxk" },
    ],
  },
  {
    week: "11", opponent: "SEA", location: "Home", result: "W", yards: 249, plays: 50, ypp: 4.98, pukaYards: 75, isPlayoff: false,
    highlights: [
      { title: "Seahawks vs. Rams highlights", url: "https://www.nfl.com/videos/seahawks-vs-rams-highlights-week-11-x3209", description: "75 yards including a 19-yard toe-tap grab and an 18-yard jet sweep — NFL.com", youtubeId: "S0yqdJlujsw" },
    ],
  },
  {
    week: "12", opponent: "TAM", location: "Home", result: "W", yards: 333, plays: 55, ypp: 6.05, pukaYards: 97, isPlayoff: false,
    highlights: [
      { title: "31-yard reception vs. Buccaneers", url: "https://www.therams.com/video/rams-puka-nacuas-31-yard-reception-shoulder-charge-buccaneers-week-12-sofi-stadium", description: "31-yard catch capped with an epic shoulder-charge on a Bucs defender — therams.com", youtubeId: "m3RK7Qy2TCI" },
    ],
  },
  {
    week: "13", opponent: "CAR", location: "Away", result: "L", yards: 379, plays: 51, ypp: 7.43, pukaYards: 72, isPlayoff: false,
    highlights: [
      { title: "One-handed catch vs. Panthers", url: "https://www.therams.com/video/rams-puka-nacua-with-a-one-handed-catch-against-the-panthers", description: "Catch of the Year candidate — snagged it one-handed past CB Mike Jackson — therams.com", youtubeId: "LtUVamifHc0" },
      { title: "Rams vs. Panthers highlights", url: "https://www.nfl.com/videos/rams-vs-panthers-highlights-week-13", description: "6 catches for 72 yards — crossed 1,000 receiving yards for the 2nd time in 3 seasons — NFL.com" },
    ],
  },
  {
    week: "14", opponent: "ARI", location: "Away", result: "W", yards: 530, plays: 67, ypp: 7.91, pukaYards: 167, isPlayoff: false,
    highlights: [
      { title: "Every catch from 2-TD game vs. Cardinals", url: "https://www.nfl.com/videos/every-puka-nacua-catch-from-2-td-game-vs-cardinals-week-14", description: "7 catches, 167 yards, 2 TDs — first career multi-TD receiving game — NFL.com", youtubeId: "dcnVIBsZEOM" },
      { title: "One-handed TD catch", url: "https://www.nfl.com/videos/can-t-miss-play-one-handed-td-catch-puka-nacua-mosses-cards-db-for-six", description: "Can't-Miss Play: Puka Mosses a Cardinals DB for a one-handed TD — NFL.com" },
    ],
  },
  {
    week: "15", opponent: "DET", location: "Home", result: "W", yards: 519, plays: 69, ypp: 7.52, pukaYards: 181, isPlayoff: false,
    highlights: [
      { title: "Best catches from 181-yard game vs. Lions", url: "https://www.nfl.com/videos/puka-nacua-s-best-catches-from-181-yard-game-vs-lions", description: "9 catches, 181 yards — tied career high in a playoff-clinching 41-34 win — NFL.com", youtubeId: "DsTaoY1amAw" },
    ],
  },
  {
    week: "16", opponent: "SEA", location: "Away", result: "L", yards: 581, plays: 88, ypp: 6.60, pukaYards: 225, isPlayoff: false,
    highlights: [
      { title: "Best plays from 2-TD, 225-yard game", url: "https://www.nfl.com/videos/puka-nacua-s-best-plays-from-2-td-225-yard-game-week-16", description: "225 yards and 2 TDs including a 58-yard catch and a no-look TD from Stafford — NFL.com", youtubeId: "m6y77P6KLzQ" },
    ],
  },
  {
    week: "17", opponent: "ATL", location: "Away", result: "L", yards: 363, plays: 61, ypp: 5.95, pukaYards: 47, isPlayoff: false,
    highlights: [
      { title: "One-handed catch vs. Falcons", url: "https://www.nfl.com/videos/puka-nacua-s-one-handed-catch-vs-falcons-is-ruled-incomplete-as-he-lands-out-of-bounds", description: "Viral one-handed grab ruled incomplete — still one of the catches of the year — NFL.com" },
    ],
  },
  {
    week: "18", opponent: "ARI", location: "Home", result: "W", yards: 395, plays: 72, ypp: 5.49, pukaYards: 76, isPlayoff: false,
    highlights: [
      { title: "One-handed 2-yard TD vs. Cardinals", url: "https://www.therams.com/video/rams-puka-nacua-one-handed-2-yard-touchdown-catch-against-cardinals", description: "Can't-Miss Play: Puka Mosses a Cardinals DB with another one-handed TD — therams.com", youtubeId: "cA50ieubVKE" },
    ],
  },
  // Playoffs
  {
    week: "WC", opponent: "CAR", location: "Away", result: "W", yards: 411, plays: 72, ypp: 5.71, pukaYards: 111, isPlayoff: true,
    highlights: [
      { title: "Best plays from 111-yard, 2-TD game", url: "https://www.therams.com/video/best-plays-puka-nacua-111-yard-2-touchdown-game-wild-card-weekend-carolina-panthers", description: "111 yards and 2 TDs on Wild Card Weekend to keep the run alive — therams.com", youtubeId: "z1qZwxyeyJE" },
    ],
  },
  {
    week: "DIV", opponent: "CHI", location: "Away", result: "W", yards: 340, plays: 77, ypp: 4.42, pukaYards: 56, isPlayoff: true,
    highlights: [
      { title: "Rams vs. Bears highlights", url: "https://www.nfl.com/videos/rams-vs-bears-highlights-nfc-divisional-round", description: "56 yards including a clutch 16-yard OT catch to set up the game-winning FG — NFL.com", youtubeId: "jFX07LCTrSM" },
    ],
  },
  {
    week: "CCG", opponent: "SEA", location: "Away", result: "L", yards: 479, plays: 58, ypp: 8.26, pukaYards: 165, isPlayoff: true,
    highlights: [
      { title: "Rams vs. Seahawks NFC Championship", url: "https://www.nfl.com/videos/rams-vs-seahawks-highlights-nfc-championship-game", description: "165 yards and a 34-yard TD in the NFC Championship — NFL.com", youtubeId: "CgCJ2nBAEaU" },
      { title: "Puka's best plays — NFC Championship", url: "https://www.nfl.com/videos/puka-nacua-s-best-plays-from-165-yard-game-vs-seahawks-nfc-championship-game", description: "All of Puka's highlights from a 165-yard NFC Championship performance — NFL.com" },
    ],
  },
];

export const seasonAverageYPP = 6.18;
