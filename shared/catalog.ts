/**
 * The single source of truth for products and prices. Imported by the
 * storefront AND by the payment server, which recomputes every order total
 * from here — the browser's idea of a price is never trusted.
 *
 * Prices are in Indian rupees, inclusive of GST.
 */

export type Category = 'Earrings' | 'Pendants & necklaces' | 'Rings' | 'Bangles & bracelets';
export type Kind =
  | 'ring'
  | 'solitaire'
  | 'studs'
  | 'earrings'
  | 'jhumka'
  | 'hoops'
  | 'pendant'
  | 'pearls'
  | 'chain'
  | 'mangalsutra'
  | 'bangle'
  | 'bracelet';
export type Gem = 'paraiba' | 'emerald' | 'diamond' | 'ruby' | 'sapphire';
export type Metal = 'white' | 'yellow' | 'rose';

export type Product = {
  id: string;
  name: [string, string];
  category: Category;
  kind: Kind;
  gem: Gem;
  metal: Metal;
  material: string;
  description: string;
  specs: [label: string, value: string][];
  price: number;
  lead: string;
  /** Photograph, when one exists; otherwise the page draws the piece. */
  image?: string;
};

export const CATEGORIES: Category[] = ['Earrings', 'Pendants & necklaces', 'Rings', 'Bangles & bracelets'];

export const CATALOG: Product[] = [
  {
    id: 'undertow-drops',
    name: ['Undertow', 'Drops'],
    category: 'Earrings',
    kind: 'earrings',
    gem: 'paraiba',
    metal: 'white',
    material: '18K white gold & Paraíba tourmaline',
    description:
      'A pair of pear-cut Paraíba drops hung from round brilliant studs on a hidden articulated link, so they move a half-beat after you do.',
    specs: [
      ['Paraíba', '2 × 2.05 ct'],
      ['Diamonds', '0.42 ct, D–F'],
      ['Drop', '28 mm'],
    ],
    price: 685000,
    lead: 'Made to order · 3 weeks',
    image: '/media/earrings.webp',
  },
  {
    id: 'deep-end-pendant',
    name: ['Deep End', 'Pendant'],
    category: 'Pendants & necklaces',
    kind: 'pendant',
    gem: 'paraiba',
    metal: 'white',
    material: '18K white gold & Paraíba tourmaline',
    description:
      'One 3.1 ct pear in a four-claw basket, a single diamond at the bail and a chain fine enough to disappear against the skin.',
    specs: [
      ['Paraíba', '3.10 ct'],
      ['Chain', '42 + 3 cm'],
      ['Metal', '18K white gold'],
    ],
    price: 520000,
    lead: 'Ships in 7 days',
    image: '/media/pendant.webp',
  },
  {
    id: 'night-swim-ring',
    name: ['Night Swim', 'Ring'],
    category: 'Rings',
    kind: 'ring',
    gem: 'paraiba',
    metal: 'white',
    material: '18K white gold, Paraíba & pavé halo',
    description:
      'A pear-cut Paraíba ringed in a halo of hand-set micro-pavé, raised on a slim knife-edge band that sits flush with the finger beside it.',
    specs: [
      ['Paraíba', '3.40 ct'],
      ['Halo', '28 × 0.01 ct'],
      ['Band', '1.8 mm'],
    ],
    price: 890000,
    lead: 'Made to order · 3 weeks',
    image: '/media/ring.webp',
  },
  {
    id: 'eddy-studs',
    name: ['Eddy', 'Studs'],
    category: 'Earrings',
    kind: 'studs',
    gem: 'paraiba',
    metal: 'white',
    material: '18K white gold, Paraíba & diamond halo',
    description:
      'Round Paraíba centres circled by a ring of brilliant diamonds — the quiet, everyday pair that still catches the light across a room.',
    specs: [
      ['Paraíba', '2 × 0.80 ct'],
      ['Diamonds', '0.36 ct, D–F'],
      ['Width', '9 mm'],
    ],
    price: 185000,
    lead: 'Ships in 7 days',
  },
  {
    id: 'monsoon-jhumkas',
    name: ['Monsoon', 'Jhumkas'],
    category: 'Earrings',
    kind: 'jhumka',
    gem: 'emerald',
    metal: 'yellow',
    material: '22K yellow gold, uncut diamonds & Zambian emerald',
    description:
      'A modern jhumka: a domed stud and a hand-engraved bell, set with uncut diamonds and Zambian emeralds, edged in a row of seed pearls.',
    specs: [
      ['Gold', '22K · 14.8 g'],
      ['Emeralds', '1.60 ct'],
      ['Drop', '42 mm'],
    ],
    price: 148000,
    lead: 'Ships in 7 days',
  },
  {
    id: 'kohl-hoops',
    name: ['Kohl', 'Hoops'],
    category: 'Earrings',
    kind: 'hoops',
    gem: 'diamond',
    metal: 'rose',
    material: '18K rose gold & diamonds',
    description:
      'Light, polished hoops with a half-circle of channel-set diamonds on the front, finished with a hinged, click-shut post.',
    specs: [
      ['Diamonds', '0.92 ct, E–F'],
      ['Gold', '18K · 6.4 g'],
      ['Diameter', '26 mm'],
    ],
    price: 96000,
    lead: 'Ships in 7 days',
  },
  {
    id: 'reef-chain',
    name: ['Reef', 'Chain'],
    category: 'Pendants & necklaces',
    kind: 'chain',
    gem: 'diamond',
    metal: 'yellow',
    material: '22K yellow gold',
    description:
      'Hand-assembled oval links with a high polish, finished with a hidden box clasp. Wear it alone, or as the line another pendant hangs from.',
    specs: [
      ['Gold', '22K · 18.2 g'],
      ['Length', '45 cm'],
      ['Link', '3.2 mm'],
    ],
    price: 78000,
    lead: 'Ships in 3 days',
  },
  {
    id: 'saltwater-pearls',
    name: ['Saltwater', 'Pearls'],
    category: 'Pendants & necklaces',
    kind: 'pearls',
    gem: 'diamond',
    metal: 'white',
    material: 'South Sea pearls & 18K white gold clasp',
    description:
      'A single strand of 8–9 mm saltwater pearls, individually knotted on silk, closing with a pavé diamond clasp.',
    specs: [
      ['Pearls', '8–9 mm'],
      ['Length', '45 cm'],
      ['Clasp', '18K, 0.12 ct'],
    ],
    price: 112000,
    lead: 'Ships in 7 days',
  },
  {
    id: 'kinara-mangalsutra',
    name: ['Kinara', 'Mangalsutra'],
    category: 'Pendants & necklaces',
    kind: 'mangalsutra',
    gem: 'diamond',
    metal: 'yellow',
    material: '18K yellow gold, black beads & diamonds',
    description:
      'A contemporary mangalsutra: a fine gold chain of black beads and a pair of diamond cups, light enough for every day.',
    specs: [
      ['Gold', '18K · 7.6 g'],
      ['Diamonds', '0.38 ct, E–F'],
      ['Length', '40 + 5 cm'],
    ],
    price: 125000,
    lead: 'Ships in 7 days',
  },
  {
    id: 'lagoon-solitaire',
    name: ['Lagoon', 'Solitaire'],
    category: 'Rings',
    kind: 'solitaire',
    gem: 'diamond',
    metal: 'white',
    material: '18K white gold & lab-certified diamond',
    description:
      'A 1.01 ct round brilliant in a four-claw setting that lets the stone do all the talking. Supplied with an IGI certificate.',
    specs: [
      ['Diamond', '1.01 ct · E · VS1'],
      ['Band', '1.7 mm'],
      ['Certificate', 'IGI'],
    ],
    price: 425000,
    lead: 'Made to order · 3 weeks',
  },
  {
    id: 'ripple-bangle',
    name: ['Ripple', 'Bangle'],
    category: 'Bangles & bracelets',
    kind: 'bangle',
    gem: 'diamond',
    metal: 'yellow',
    material: '18K yellow gold & diamonds',
    description:
      'An oval, slightly flexed bangle with a continuous line of bezel-set diamonds along the front. Sized to sit comfortably over the hand.',
    specs: [
      ['Diamonds', '1.28 ct, E–F'],
      ['Gold', '18K · 21 g'],
      ['Sizes', '2.4 / 2.6 / 2.8'],
    ],
    price: 295000,
    lead: 'Made to order · 3 weeks',
  },
  {
    id: 'tidepool-bracelet',
    name: ['Tidepool', 'Bracelet'],
    category: 'Bangles & bracelets',
    kind: 'bracelet',
    gem: 'diamond',
    metal: 'white',
    material: '18K white gold & diamonds',
    description:
      'A classic line bracelet of 42 matched round brilliants in four-claw settings, with a double-locking clasp and a safety catch.',
    specs: [
      ['Diamonds', '3.05 ct, E–F · VS'],
      ['Length', '17.5 cm'],
      ['Gold', '18K · 9.8 g'],
    ],
    price: 340000,
    lead: 'Made to order · 3 weeks',
  },
];

export const findProduct = (id: string) => CATALOG.find((p) => p.id === id);

export const LIMITS = {maxQtyPerLine: 9, maxLines: 20};

export const formatPrice = (n: number) =>
  new Intl.NumberFormat('en-IN', {style: 'currency', currency: 'INR', maximumFractionDigits: 0}).format(n);
