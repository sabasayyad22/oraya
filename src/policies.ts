import {business} from './business';

/**
 * Policy pages retained from the supplied ORAYA project. Review all business
 * and legal statements against actual operating practices before launch.
 */

export type Policy = {slug: string; title: string; updated: string; sections: {h: string; p: string[]}[]};

const UPDATED = 'December 2026';

export const policies: Policy[] = [
  {
    slug: 'shipping',
    title: 'Shipping & delivery',
    updated: UPDATED,
    sections: [
      {
        h: 'Where we deliver',
        p: [
          'We deliver to every serviceable PIN code in India. International orders are handled personally — write to us before ordering.',
        ],
      },
      {
        h: 'Insured, signature-only delivery',
        p: [
          'Every order ships fully insured, in tamper-evident packaging, with signature and ID check on delivery. Shipping and insurance are complimentary on all orders.',
          'Because the parcel is insured for its full value, someone must be present to receive it. If you will be away, tell us and we will hold your order.',
        ],
      },
      {
        h: 'Dispatch times',
        p: [
          'Pieces marked "Ships in 3 days" or "Ships in 7 days" are in stock and dispatched within that time of payment.',
          'Pieces marked "Made to order" are finished by hand after you order. Allow about three weeks; we will email you if it will take longer.',
          'Once dispatched you will receive a tracking link by email and SMS. Delivery typically takes 2–5 working days within India.',
        ],
      },
      {
        h: 'Sizing',
        p: [
          'Rings and bangles can be sized before dispatch. After you order, we will contact you to confirm your size; this does not add to the delivery time for in-stock pieces.',
        ],
      },
    ],
  },
  {
    slug: 'returns',
    title: 'Returns & refunds',
    updated: UPDATED,
    sections: [
      {
        h: '7-day returns',
        p: [
          'You may return an in-stock piece within 7 days of delivery for a full refund, provided it is unworn, unaltered, and returned with its certificates, tags and packaging.',
          'Contact us at ' + business.email + ' to start a return. We will arrange an insured reverse pickup; please do not post jewellery yourself.',
        ],
      },
      {
        h: 'What cannot be returned',
        p: [
          'Pieces made to order, resized, engraved or otherwise personalised cannot be returned unless they arrive damaged or not as described.',
        ],
      },
      {
        h: 'Refunds',
        p: [
          'Once we have received and inspected the piece, your refund is issued to the original payment method. It reaches your account within 5–7 working days, depending on your bank.',
        ],
      },
      {
        h: 'Damaged or incorrect items',
        p: [
          'If something arrives damaged or is not what you ordered, film the unboxing if you can and write to us within 48 hours. We will repair, replace or refund at once.',
        ],
      },
    ],
  },
  {
    slug: 'privacy',
    title: 'Privacy policy',
    updated: UPDATED,
    sections: [
      {
        h: 'What we collect',
        p: [
          'For this demonstration checkout, the name, email, mobile number, delivery address and order details are saved in this browser local storage. No payment credentials are requested or processed. Demo orders are not transmitted to ORAYA or synchronized across devices.',
          'We also keep your shopping bag in your own browser (local storage) so it survives a refresh. It never leaves your device until you check out.',
        ],
      },
      {
        h: 'How we use it',
        p: [
          'To fulfil and deliver your order, send order updates, handle returns, and meet our tax and legal obligations. We do not sell your personal data.',
        ],
      },
      {
        h: 'Who we share it with',
        p: [
          'This demonstration does not send order details to a payment processor or courier service. Any real-world sharing must be described here only after the relevant service providers and operating practices are confirmed.',
        ],
      },
      {
        h: 'Your rights',
        p: [
          'Under the Digital Personal Data Protection Act, 2023 you may ask us to access, correct or erase your personal data. Write to ' +
            business.email +
            ' and we will respond within 30 days.',
        ],
      },
    ],
  },
  {
    slug: 'terms',
    title: 'Terms of sale',
    updated: UPDATED,
    sections: [
      {
        h: 'Prices and tax',
        p: [
          'All prices are in Indian rupees (INR) and include GST. Shipping and insurance are free. The price you pay is the price shown at checkout.',
        ],
      },
      {
        h: 'Hallmarking and certification',
        p: [
          'Gold jewellery is BIS hallmarked. Diamonds above the stated weight are supplied with an independent grading certificate; the certificate is described on the product page.',
          'Natural stones — Paraíba tourmaline, emerald and others — show natural variation in colour and inclusions. Photographs and drawings are representative.',
        ],
      },
      {
        h: 'Orders',
        p: [
          'The current website checkout is a demonstration only. A demo order record is not a real purchase, payment, dispatch instruction, or proof of funds transfer. No real order is placed through this demo flow.',
        ],
      },
      {
        h: 'Governing law',
        p: ['These terms are governed by the laws of India. Courts at ' + business.jurisdiction + ' have exclusive jurisdiction.'],
      },
      {
        h: 'Seller',
        p: [business.legalName + ', ' + business.address + '. GSTIN ' + business.gstin + '.'],
      },
    ],
  },
  {
    slug: 'contact',
    title: 'Contact',
    updated: UPDATED,
    sections: [
      {
        h: 'Talk to the atelier',
        p: [
          'Questions about a piece, sizing, a viewing, or a bespoke commission — we answer every message personally.',
          'Email: ' + business.email,
          'Phone: ' + business.phone + ' (' + business.hours + ')',
        ],
      },
      {
        h: 'Visit by appointment',
        p: [business.address],
      },
    ],
  },
];

export const findPolicy = (slug: string) => policies.find((p) => p.slug === slug);
