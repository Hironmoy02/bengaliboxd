export interface Story {
  id: string;
  title: string;
  author: string;
  narrator: string;
  synopsis: string;
  youtubeId: string;
  duration: string;
  genre: "Horror" | "Mystery" | "Sci-Fi" | "Supernatural" | "Adventure";
  coverColor: string; // Tailwind class border/bg color combo
  accentColor: string; // Text highlight color
  releaseYear: number;
  ratingCount: number;
  initialRating: number; // Out of 5
}

export const stories: Story[] = [
  {
    id: "khagam",
    title: "Khagam",
    author: "Satyajit Ray",
    narrator: "Sabyasachi Chakraborty",
    synopsis: "On an excursion to a forest rest house, a proud and disrespectful man kills a sacred king cobra belonging to an ancient sadhu, leading to a chilling, slithering curse that slowly consumes his humanity.",
    youtubeId: "B00g2r_qGCo",
    duration: "38 mins",
    genre: "Horror",
    coverColor: "from-red-950 to-neutral-950 border-red-500",
    accentColor: "text-red-500",
    releaseYear: 2011,
    ratingCount: 1542,
    initialRating: 4.8
  },
  {
    id: "biyonibabur-shob",
    title: "Biyonibabur Shob",
    author: "Satyajit Ray",
    narrator: "Mir Afsar Ali",
    synopsis: "A young writer gets invited to a remote country house to witness a bizarre collector's cabinet filled with spirits, ghost testimonies, and spooky antiquities. Things turn terrifyingly real as midnight strikes.",
    youtubeId: "NqH3K1Q4jN0",
    duration: "42 mins",
    genre: "Supernatural",
    coverColor: "from-slate-900 to-neutral-950 border-slate-500",
    accentColor: "text-slate-400",
    releaseYear: 2013,
    ratingCount: 928,
    initialRating: 4.5
  },
  {
    id: "dracula",
    title: "Dracula",
    author: "Bram Stoker",
    narrator: "Mir, Deep, Sabyasachi & Richard",
    synopsis: "The legendary gothic tale of Count Dracula, the ancient vampire lord who travels from Transylvania to London in search of fresh blood and new victims. Adapted into Bengali with immersive horror sound design.",
    youtubeId: "g524yX_L244",
    duration: "1 hr 15 mins",
    genre: "Horror",
    coverColor: "from-rose-950 to-neutral-950 border-rose-600",
    accentColor: "text-rose-500",
    releaseYear: 2015,
    ratingCount: 2304,
    initialRating: 4.9
  },
  {
    id: "hound-of-the-baskervilles",
    title: "The Hound of the Baskervilles",
    author: "Arthur Conan Doyle",
    narrator: "Mir, Somak & Richard",
    synopsis: "Sherlock Holmes and Dr. Watson investigate the haunting legend of a spectral, fire-breathing hound that stalks the wealthy Baskerville family across the desolate, mist-shrouded Devonshire moors.",
    youtubeId: "x9JjW0Jc4pA",
    duration: "1 hr 45 mins",
    genre: "Mystery",
    coverColor: "from-emerald-950 to-neutral-950 border-emerald-500",
    accentColor: "text-emerald-400",
    releaseYear: 2016,
    ratingCount: 1845,
    initialRating: 4.7
  },
  {
    id: "ghurghutiyar-ghatona",
    title: "Ghurghutiyar Ghatona",
    author: "Satyajit Ray",
    narrator: "Jagannath Basu & Mir",
    synopsis: "Pradosh C. Mitter (Feluda) is summoned to a rural estate in Ghurghutiya to solve a numerical riddle set by a wealthy, eccentric elder. The riddle soon becomes the key to unlocking a cold-blooded family murder.",
    youtubeId: "s7z41tZ8e1E",
    duration: "52 mins",
    genre: "Mystery",
    coverColor: "from-amber-950 to-neutral-950 border-amber-600",
    accentColor: "text-amber-500",
    releaseYear: 2012,
    ratingCount: 1205,
    initialRating: 4.6
  },
  {
    id: "corvus",
    title: "Corvus",
    author: "Satyajit Ray",
    narrator: "Mir Afsar Ali & Somak",
    synopsis: "Professor Shonku trains a common Indian crow to read, write, and display human-like intelligence. When a greedy international illusionist steals the bird, the Professor sets off on an intense rescue mission.",
    youtubeId: "XzTjC6t75Qc",
    duration: "48 mins",
    genre: "Sci-Fi",
    coverColor: "from-blue-950 to-neutral-950 border-blue-500",
    accentColor: "text-blue-400",
    releaseYear: 2014,
    ratingCount: 887,
    initialRating: 4.4
  },
  {
    id: "ekshringo-abhijan",
    title: "Shonku o Ekshringo Abhijan",
    author: "Satyajit Ray",
    narrator: "Mir, Somak & Richard",
    synopsis: "Professor Shonku travels into the deep valleys of Tibet to investigate claims of a living unicorn. His expedition uncovers ancient spiritual secrets, strange local monks, and a clash of science and magic.",
    youtubeId: "H82e0Y-H3q4",
    duration: "56 mins",
    genre: "Adventure",
    coverColor: "from-teal-950 to-neutral-950 border-teal-500",
    accentColor: "text-teal-400",
    releaseYear: 2017,
    ratingCount: 942,
    initialRating: 4.5
  },
  {
    id: "chhinnamastar-abhishap",
    title: "Chhinnamastar Abhishap",
    author: "Satyajit Ray",
    narrator: "Sabyasachi Chakraborty & Mir",
    synopsis: "While holidaying in the scenic forests of Hazaribagh, Feluda and Topshe encounter an escaped circus tiger, a cryptic cryptographic code, and a run-away heir who holds the key to a family curse.",
    youtubeId: "SsnKx50X-hE",
    duration: "1 hr 10 mins",
    genre: "Mystery",
    coverColor: "from-purple-950 to-neutral-950 border-purple-500",
    accentColor: "text-purple-400",
    releaseYear: 2014,
    ratingCount: 1410,
    initialRating: 4.8
  }
];
