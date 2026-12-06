/** Page copy. Products and prices live in shared/catalog.ts. */

import {CATALOG, formatPrice, findProduct, type Product as CatalogProduct} from '../shared/catalog';

export {formatPrice};

export const brand = {
  name: 'ORAYA',
  collection: 'The Deep End',
  tagline: 'Fine jewellery for after hours',
};

export const nav: {label: string; to: string}[] = [
  {label: 'The Atelier', to: '/atelier'},
  {label: 'The Archives', to: '/archives'},
  {label: 'The Deep End', to: '/#film'},
  {label: 'Shipping', to: '/policy/shipping'},
  {label: 'Contact', to: '/policy/contact'},
];

export const hero = {
  // Headline lines: roman parts render as capitals, italic parts stay lower-case.
  headline: [
    [{t: 'Born', i: true}, {t: ' in'}],
    [{t: 'still water.'}],
    [{t: 'Worn '}, {t: 'after', i: true}, {t: ' dark.'}],
  ],
  line: 'Pear-cut Paraíba tourmaline, set in 18K white gold.',
};

/** The three pieces the film lands on. */
export type Product = CatalogProduct & {index: string; eyebrow: string; image: string};

const FILM = ['undertow-drops', 'deep-end-pendant', 'night-swim-ring'];
const EYEBROW = ['Fine earrings', 'Pendant necklace', 'Cocktail ring'];

export const products: Product[] = FILM.map((id, i) => {
  const p = findProduct(id)!;
  return {...p, index: `0${i + 1}`, eyebrow: EYEBROW[i], image: p.image ?? ''};
});

export const outro = {
  line1: 'Three pieces.',
  line2: ['One ', 'night swim.'],
};

export const closing = {
  eyebrow: 'The complete set',
  title: ['Take the whole', 'deep end'],
  body: 'Earrings, pendant and ring, cut from stones of the same parcel so their colour matches under any light. Delivered in one case, hand-finished in our atelier.',
  setNote: 'Set of three',
};

export const footer = {
  columns: [
    [
      'Shop',
      [
        ['The Atelier', '/atelier'],
        ['The Archives', '/archives'],
        ['The Deep End', '/#film'],
        ['The complete set', '/#set'],
      ],
    ],
    [
      'Care',
      [
        ['Shipping & delivery', '/policy/shipping'],
        ['Returns & refunds', '/policy/returns'],
        ['Contact', '/policy/contact'],
      ],
    ],
    [
      'Legal',
      [
        ['Privacy policy', '/policy/privacy'],
        ['Terms of sale', '/policy/terms'],
      ],
    ],
  ] as [string, [string, string][]][],
};

export const catalogCount = CATALOG.length;
