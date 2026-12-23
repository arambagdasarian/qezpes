export type Colorway = {
  id: string;
  name: string;
  hex: string;
  img: string; // on-body photo
  front?: string; // studio packshot, front
  back?: string; // studio packshot, back (shown on hover)
  ringed?: boolean; // light swatch that needs an outline
};

export type Product = {
  id: string;
  name: string;
  hy: string; // Armenian name / line
  blurb: string;
  blurbHy?: string; // Armenian description
  badgeHy?: string;
  priceAmd: number;
  priceUsd?: number; // cents (omitted where no US price is set)
  sizes: string[];
  colorways: Colorway[];
  badge?: string;
  wide?: boolean;
  packshot?: boolean; // front/back are studio cut-outs (vs. lifestyle photos)
  hidden?: boolean; // sold through a feature section, not the main grid
};

export const PRODUCTS: Product[] = [
  {
    id: "signature-tee",
    packshot: true,
    name: "The Signature Tee",
    hy: "«Քեզ Պես» շապիկ",
    blurb:
      "The one that started it all — heavyweight oversized cotton with the qez·pes wordmark embroidered over the heart, finished with contrast stitching.",
    blurbHy: "Այն, որից ամեն ինչ սկսվեց՝ խիտ օվերսայզ բամբակ, սրտի վրա ասեղնագործված qez·pes գրությամբ և հակադիր գույնի կարերով։",
    badgeHy: "Յոթ գույն",
    priceAmd: 11900,
    priceUsd: 4500,
    sizes: ["S–M", "L–XL"],
    badge: "Seven colors",
    colorways: [
      { id: "gentle", name: "Gentle", hex: "#f1ebe0", img: "/img/tee-gentle-1.jpg", front: "/img/products/signature-gentle-front.webp", back: "/img/products/signature-gentle-back.webp", ringed: true },
      { id: "blush", name: "Blush", hex: "#c58a8f", img: "/img/tee-blush-1.jpg", front: "/img/products/signature-blush-front.webp", back: "/img/products/signature-blush-back.webp" },
      { id: "brownie", name: "Brownie", hex: "#462e24", img: "/img/tee-brownie-1.jpg", front: "/img/products/signature-brownie-front.webp", back: "/img/products/signature-brownie-back.webp" },
      { id: "noir", name: "Noir", hex: "#211e1f", img: "/img/tee-noir-1.jpg", front: "/img/products/signature-noir-front.webp", back: "/img/products/signature-noir-back.webp" },
      { id: "navy", name: "Navy", hex: "#28304a", img: "/img/tee-navy-1.jpg", front: "/img/products/signature-navy-front.webp", back: "/img/products/signature-navy-back.webp" },
      { id: "radiant", name: "Radiant", hex: "#77202c", img: "/img/tee-radiant-1.jpg", front: "/img/products/signature-radiant-front.webp", back: "/img/products/signature-radiant-back.webp" },
      { id: "brave", name: "Brave", hex: "#a6a3a8", img: "/img/tee-brave-1.jpg", front: "/img/products/signature-brave-front.webp", back: "/img/products/signature-brave-back.webp" },
    ],
  },
  {
    id: "cherry-tee",
    packshot: true,
    name: "Cherry on Top",
    hy: "բալային էներգիա",
    blurb:
      "Coral pink with a cream ringer collar and “made with self-love” hand-embroidered next to a little cherry. Cherry energy, worn on your chest.",
    blurbHy: "Մարջանավարդագույն՝ կրեմագույն օձիքով և փոքրիկ բալի կողքին ձեռքով ասեղնագործված «made with self-love» գրությամբ։ Բալային էներգիա՝ քո կրծքին։",
    badgeHy: "Ասեղնագործ",
    priceAmd: 14900,
    priceUsd: 5500,
    sizes: ["S–M", "L–XL"],
    badge: "Embroidered",
    colorways: [
      { id: "cherry", name: "Cherry", hex: "#ee8a84", img: "/img/tee-cherry-1.jpg", front: "/img/products/cherry-cherry-front.webp", back: "/img/products/cherry-cherry-back.webp" },
    ],
  },
  {
    id: "selflove-tee",
    packshot: true,
    name: "Self-Love",
    hy: "սերը սկսվում է ինձնից",
    blurb:
      "Soft ivory cotton with “made with self-love” in pink script over the heart. The quietest shirt we make, saying the loudest thing.",
    blurbHy: "Փափուկ փղոսկրագույն բամբակ՝ սրտի վրա վարդագույն «made with self-love» գրությամբ։ Մեր ամենահանգիստ շապիկը, որն ասում է ամենակարևորը։",
    badgeHy: "Ասեղնագործ",
    priceAmd: 14900,
    priceUsd: 5500,
    sizes: ["S–M", "L–XL"],
    badge: "Embroidered",
    colorways: [
      { id: "ivory", name: "Ivory", hex: "#f4ede1", img: "/img/tee-selflove-1.jpg", front: "/img/products/selflove-ivory-front.webp", back: "/img/products/selflove-ivory-back.webp", ringed: true },
    ],
  },
  {
    id: "qez-kes",
    packshot: true,
    name: "Qez Kes — the matching tee",
    hy: "«Քեզ Կես» — քո կեսի հետ",
    blurb:
      "Our Valentine's drop: «քեզ♥կես» — “to your half.” Made to be worn together, in wine and in ivory. Price is per piece; hearts sold separately.",
    blurbHy: "Մեր Վալենտինյան հավաքածուն՝ «քեզ♥կես»։ Ստեղծված միասին կրելու համար՝ գինեգույն և փղոսկրագույն։ Գինը նշված է մեկ հատի համար։",
    badgeHy: "Սահմանափակ հավաքածու",
    priceAmd: 14900,
    priceUsd: 5500,
    sizes: ["S–M", "L–XL"],
    badge: "Limited drop",
    colorways: [
      { id: "wine", name: "Wine", hex: "#6e1423", img: "/img/valentine-qezkes-2.jpg", front: "/img/products/qezkes-wine-front.webp" },
      { id: "ivory", name: "Ivory", hex: "#f5eee3", img: "/img/valentine-duo-1.jpg", front: "/img/products/qezkes-ivory-front.webp", ringed: true },
    ],
  },
  {
    id: "strong-tee",
    packshot: true,
    name: "Strong",
    hy: "«քեզ պես ուժեղ»",
    blurb:
      "A statement tee that says it in Armenian: there is no one as strong as you. Stone gray, oversized, with the words layered front and center.",
    blurbHy: "Հայերենով ասված շապիկ՝ քեզ պես ուժեղ չկա։ Մոխրագույն, օվերսայզ, բառերը՝ կենտրոնում։",
    priceAmd: 12900,
    priceUsd: 4900,
    sizes: ["S–M", "L–XL"],
    colorways: [
      { id: "stone", name: "Stone", hex: "#aba9ae", img: "/img/tee-strong-1.jpg", front: "/img/products/strong-stone-front.webp" },
    ],
  },
  {
    id: "ser-hoodie",
    name: "Hoodie «սեր»",
    hy: "սեր = love",
    blurb:
      "From our very first drop: a cloud-white hoodie with «սեր» — love — drawn as a big red heart across the back. The original QezPes hug.",
    blurbHy: "Մեր առաջին հավաքածուից՝ սպիտակ հուդի, մեջքին մեծ կարմիր սրտի տեսքով «սեր» գրությամբ։ QezPes-ի առաջին գրկախառնությունը։",
    badgeHy: "Առաջին հավաքածու",
    priceAmd: 16900,
    priceUsd: 7500,
    sizes: ["S–M", "L–XL"],
    badge: "First drop",
    colorways: [
      { id: "cloud", name: "Cloud", hex: "#f5f2ea", img: "/img/hoodie-ser-1.jpg", front: "/img/hoodie-ser-2.jpg", back: "/img/hoodie-ser-1.jpg", ringed: true },
    ],
  },
  {
    id: "panama",
    name: "The Panama",
    hy: "ամառային սեր",
    blurb:
      "A soft bucket hat with the qez·pes wordmark stitched on the brim. Your new everyday favorite — the coolest shade of the summer.",
    blurbHy: "Փափուկ պանամա՝ եզրին ասեղնագործված qez·pes գրությամբ։ Քո նոր ամենօրյա սիրելին՝ ամառվա ամենահով երանգով։",
    badgeHy: "Նոր",
    priceAmd: 7900,
    priceUsd: 2900,
    sizes: ["One size"],
    badge: "New",
    colorways: [
      { id: "gentle", name: "Gentle", hex: "#f6f3ec", img: "/img/panama-gentle-1.jpg", front: "/img/panama-gentle-1.jpg", back: "/img/panama-gentle-2.jpg", ringed: true },
      { id: "navy", name: "Navy", hex: "#2a3148", img: "/img/panama-navy-1.jpg", front: "/img/panama-navy-1.jpg", back: "/img/panama-navy-2.jpg" },
    ],
  },
  {
    id: "mini-set",
    name: "QezPes Mini",
    hy: "մեր ամենափոքրիկ քեզպեսները",
    blurb:
      "Our first kids collection — tiny tee and shorts sets for ages 3–15, made for playing, running, and becoming more and more քեզ պես every day.",
    blurbHy: "Մեր առաջին մանկական հավաքածուն՝ շապիկ և շորտ 3–15 տարեկանների համար, խաղալու, վազելու և ամեն օր ավելի ու ավելի քեզ պես դառնալու համար։",
    badgeHy: "Մանկական · նոր",
    priceAmd: 11900,
    priceUsd: 4500,
    sizes: ["3–7", "8–12", "12–16"],
    badge: "Kids · new",
    colorways: [
      { id: "wine", name: "Wine", hex: "#6e1423", img: "/img/kids-collection-1.jpg", front: "/img/kids-collection-1.jpg", back: "/img/kids-collection-2.jpg" },
      { id: "ivory", name: "Ivory", hex: "#f5eee3", img: "/img/kids-collection-2.jpg", front: "/img/kids-collection-2.jpg", back: "/img/kids-collection-1.jpg", ringed: true },
    ],
  },
];


// ——— QezPes Winter Sets (pre-sale Dec 2026) ———
// Cloud / Papaya / Cherry tops are hoodies; Earl Grey Latte / Espresso are half-zips.
export type WinterColor = Colorway & { top: "Hoodie" | "Half-zip"; emoji: string; piping: string; pants: string; topBack: string };

const W = (id: string, name: string, hex: string, top: WinterColor["top"], emoji: string, piping: string, ringed = false): WinterColor => ({
  id,
  name,
  hex,
  top,
  emoji,
  piping,
  ringed,
  img: `/img/sets/${id}-1.jpg`,
  front: `/img/products/winter-${id}-top-front.webp`,
  pants: `/img/products/winter-${id}-pants-front.webp`,
  topBack: `/img/products/winter-${id}-top-back.webp`,
});

export const WINTER_COLORS: WinterColor[] = [
  W("cherry", "Cherry", "#a3161f", "Hoodie", "♥️", "cream piping"),
  W("papaya", "Papaya", "#f4a08a", "Hoodie", "🍑", "wine piping"),
  W("cloud", "Cloud", "#f3efe6", "Hoodie", "☁️", "wine piping", true),
  W("earlgrey", "Earl Grey Latte", "#b8b0a8", "Half-zip", "🩶", "black piping"),
  W("espresso", "Espresso", "#4a2e25", "Half-zip", "🤎", "cream piping"),
];

export const WINTER_PIECES = [
  { id: "winter-set", label: "Full set", note: "top + sweatpants", priceAmd: 29900, priceUsd: 12900 },
  { id: "winter-top", label: "Top", note: "hoodie or half-zip", priceAmd: 15900, priceUsd: 6900 },
  { id: "winter-pants", label: "Sweatpants", note: "wide-leg, piped", priceAmd: 15900, priceUsd: 6900 },
] as const;

const winterProduct = (id: string, name: string, priceAmd: number, priceUsd: number): Product => ({
  id,
  name,
  hy: "ձմեռային սեթ",
  blurb: "",
  priceAmd,
  priceUsd,
  sizes: ["S", "M", "L"],
  colorways: WINTER_COLORS,
  hidden: true,
});

PRODUCTS.push(
  winterProduct("winter-set", "Winter Set", 29900, 12900),
  winterProduct("winter-top", "Winter Set top", 15900, 6900),
  winterProduct("winter-pants", "Winter Set sweatpants", 15900, 6900)
);

export const AMD = (n: number) => `${n.toLocaleString("en-US").replace(/,/g, ".")} ֏`;
export const USD = (cents: number) => `$${(cents / 100).toFixed(0)}`;
