export type Clip = { src: string; poster?: string };

const wall = (name: string): Clip => ({ src: `/video/${name}.mp4`, poster: `/video/${name}.jpg` });

// Hero video wall: one playlist per column (phones show only column 0;
// tablets show columns 0–1). Clips are cut from @qezpes reels.
export const HERO_COLUMNS: Clip[][] = [
  [wall("wall-runway"), wall("wall-sun"), wall("wall-street")],
  [wall("wall-heart"), wall("wall-pair"), { src: "/video/hero-b.mp4", poster: "/video/poster-b.jpg" }],
  [wall("wall-couple"), { src: "/video/hero-a.mp4", poster: "/video/poster-a.jpg" }, { src: "/video/hero-c.mp4", poster: "/video/poster-c.jpg" }],
];

export type MadeStep = {
  where: string;
  title: string;
  hy: string;
  text: string;
  video?: string;
  poster?: string;
  image?: string;
  alt: string;
};

const clip = (name: string) => ({ video: `/video/${name}.mp4`, poster: `/video/${name}.jpg` });

export const MADE_STEPS: MadeStep[] = [
  {
    where: "Yerevan · the sketchbook",
    title: "It starts with a sentence",
    hy: "ամեն ինչ սկսվում է մեկ նախադասությունից",
    text: "Every design begins as words we needed to hear — դու բավարար ես, you are enough — drawn until the letters feel like a hug. Even our wordmark mirrors itself: qez·pes, the same from both sides.",
    image: "/img/logo-stacked.png",
    alt: "The stacked qez·pes wordmark",
  },
  {
    where: "Yerevan · the workshop",
    title: "Cut and sewn, oversized",
    hy: "կարված Հայաստանում",
    text: "Heavyweight cotton is cut big on purpose — dropped shoulders, a boxy body, unisex sizing — and sewn in a Yerevan workshop, finished with the contrast stitch on every collar and hem.",
    ...clip("made-sew"),
    alt: "A seamstress at an industrial sewing machine holding up a finished QezPes sweatshirt",
  },
  {
    where: "Yerevan · the embroidery",
    title: "Words, sewn in",
    hy: "ասեղնագործված",
    text: "The wordmark over the heart, the cherry, «քեզ♥կես», the “made with self-love” script — embroidered thread by thread, so the words are sewn in, not stuck on.",
    ...clip("made-embroider"),
    alt: "Close-ups of embroidery: “made with self-love” on a pink tee, then folded wine and ivory «քեզ♥կես» tees",
  },
  {
    where: "Yerevan · the print table",
    title: "Big hearts, printed by hand",
    hy: "ձեռքով, մեկ առ մեկ",
    text: "The big back pieces — the hearts, the mantras — are screen-printed by hand: ink pulled through the frame, cured with heat, then set in the press, one garment at a time.",
    ...clip("made-press"),
    alt: "A heat gun curing a red heart print, a squeegee pulling red ink through a screen, then the heat press",
  },
  {
    where: "Yerevan · the studio",
    title: "Worn by real people",
    hy: "իրական մարդիկ",
    text: "Every drop is shot in Yerevan — real people, long studio days and a lot of laughing between takes.",
    ...clip("made-shoot"),
    alt: "Behind the scenes: a model in an oversized grey tee posing in a white studio",
  },
  {
    where: "By hand · to your door",
    title: "Packed with love",
    hy: "փաթեթավորված սիրով",
    text: "Orders are folded and packed by hand into our pink bags — tied with a ribbon, with a note — then sent across Armenia, or from Los Angeles anywhere in the US.",
    ...clip("made-pack"),
    alt: "Packing orders by hand on the floor into rows of pink QezPes gift bags",
  },
];
