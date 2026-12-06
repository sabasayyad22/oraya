import {useCallback, useRef, useState, type PointerEvent} from 'react';
import {CATALOG, formatPrice} from '../../shared/catalog';
import {Link, usePageTitle} from '../lib/router';

type ArchiveEntry = {
  id: string; chapter: string; title: string; subtitle: string; note: string;
  story: string; history: string; detail: string; image?: string; imageAlt?: string;
};

const entries: ArchiveEntry[] = [
  {id:'undertow-drops',chapter:'01',title:'Undertow Drops',subtitle:'The movement of a stone',note:'A study in movement and light',
   story:'Two pear-cut Paraíba tourmalines hang from brilliant diamond studs. A concealed articulated link gives each drop a little movement, so the stones catch the light as the wearer moves.',
   history:'Drop earrings have been used across jewellery traditions to frame the face and bring movement to an ornament. This contemporary pair keeps that expressive silhouette in a restrained white-gold setting.',
   detail:'2 × 2.05 ct Paraíba · 0.42 ct diamonds · 18K white gold · 28 mm drop',image:'/media/earrings.webp',imageAlt:'Original ORAYA Undertow Drops product photograph'},
  {id:'deep-end-pendant',chapter:'02',title:'Deep End Pendant',subtitle:'A single point of colour',note:'A pendant reduced to its essential form',
   story:'A single pear-cut Paraíba tourmaline sits in a four-claw basket, with one diamond at the bail. The fine chain lets the stone remain the focus.',
   history:'The pendant is one of jewellery’s enduring formats: a single object suspended close to the wearer. Here, the form is kept quiet so the colour and cut of the central stone take precedence.',
   detail:'3.10 ct Paraíba · 18K white gold · 42 + 3 cm chain',image:'/media/pendant.webp',imageAlt:'Original ORAYA Deep End Pendant product photograph'},
  {id:'night-swim-ring',chapter:'03',title:'Night Swim Ring',subtitle:'A centrepiece in proportion',note:'The central stone, held in light',
   story:'A pear-cut Paraíba is surrounded by a halo of hand-set micro-pavé. The slim knife-edge band is designed to sit neatly beside another ring.',
   history:'The ring has long been a personal ornament and, in many settings, a marker of commitment or remembrance. The halo setting adds a frame around the centre stone while keeping the silhouette balanced.',
   detail:'3.40 ct Paraíba · 28 × 0.01 ct halo diamonds · 18K white gold',image:'/media/ring.webp',imageAlt:'Original ORAYA Night Swim Ring product photograph'},
  {id:'monsoon-jhumkas',chapter:'04',title:'Monsoon Jhumkas',subtitle:'A familiar bell-shaped silhouette',note:'A contemporary reading of a traditional form',
   story:'A domed stud leads into a hand-engraved bell, set with uncut diamonds and Zambian emeralds, then finished with a row of seed pearls.',
   history:'The jhumka’s bell-shaped drop is a recognisable form in South Asian adornment. Its scale, surface treatment and stones vary widely; this version pairs the familiar outline with emeralds, uncut diamonds and pearls.',
   detail:'22K yellow gold · 14.8 g · 1.60 ct emeralds · 42 mm drop'},
  {id:'kinara-mangalsutra',chapter:'05',title:'Kinara Mangalsutra',subtitle:'A personal symbol, reinterpreted',note:'A contemporary heirloom form',
   story:'A fine chain of black beads meets a pair of diamond cups in yellow gold. The pendant is kept light in profile for everyday wear.',
   history:'Mangalsutra designs and wearing traditions differ across regions, families and communities. Kinara retains the black-bead rhythm associated with many contemporary designs while giving the pendant a lighter, modern outline.',
   detail:'18K yellow gold · black beads · 0.38 ct diamonds · 40 + 5 cm'},
  {id:'ripple-bangle',chapter:'06',title:'Ripple Bangle',subtitle:'A continuous line around the wrist',note:'An enduring circular form',
   story:'An oval, slightly flexed bangle carries a continuous line of bezel-set diamonds along the front. Its profile is designed to sit comfortably over the hand.',
   history:'Bangles are enduring forms of adornment across South Asia, ranging from simple continuous circles to richly worked ceremonial pieces. Ripple takes the familiar outline into a clean, contemporary line.',
   detail:'18K yellow gold · 1.28 ct diamonds · sizes 2.4 / 2.6 / 2.8'},
];

function TypeStudy({entry}: {entry: ArchiveEntry}) {
  return <div className="archives-type-study">
    <span className="label">ORAYA · OBJECT STUDY {entry.chapter}</span>
    <div className="archives-type-rule"/>
    <p className="display archives-type-title">{entry.title}</p>
    <p className="archives-type-subtitle">{entry.subtitle}</p>
    <div className="archives-type-rule"/>
    <p className="label">Materials</p>
    <p className="archives-type-detail">{entry.detail}</p>
    <span className="archives-type-foot">Product photograph not supplied for this piece</span>
  </div>;
}

function EntrySpread({entry, page}: {entry: ArchiveEntry; page: number}) {
  const product = CATALOG.find((p) => p.id === entry.id);
  return <div className="archives-spread">
    <section className="archives-left-page">
      <div className="flex items-center justify-between">
        <span className="label text-paraiba-deep">ORAYA · THE ARCHIVES</span>
        <span className="label text-ink/40">{entry.chapter} / 06</span>
      </div>
      <div className="archives-left-copy">
        <p className="label text-paraiba-deep">{entry.note}</p>
        <h2 className="display mt-5 text-[clamp(34px,4vw,60px)] text-ink">{entry.title}</h2>
        <p className="mt-3 font-display text-[21px] italic text-ink/55">{entry.subtitle}</p>
        <p className="mt-7 max-w-[43ch] text-[13px] leading-[1.9] text-ink/75">{entry.story}</p>
        <div className="mt-6 border-t border-ink/15 pt-5">
          <p className="label text-ink/45">Form & history</p>
          <p className="mt-2 max-w-[46ch] text-[12px] leading-[1.85] text-ink/65">{entry.history}</p>
        </div>
        <div className="mt-6 border-t border-ink/15 pt-4">
          <p className="label text-ink/45">Materials & details</p>
          <p className="mt-2 text-[11px] leading-6 text-ink/70">{entry.detail}</p>
        </div>
      </div>
      <div className="flex items-center justify-between border-t border-ink/10 pt-4">
        <span className="label text-ink/35">ORAYA · VOLUME I</span><span className="label text-ink/45">{page+1}</span>
      </div>
    </section>
    <section className="archives-right-page">
      {entry.image ? <div className="archives-photo-frame">
        <img src={entry.image} alt={entry.imageAlt ?? entry.title} draggable={false}/>
        <span className="archives-photo-index">N° {entry.chapter}</span>
        <span className="archives-photo-caption">Original product photograph</span>
      </div> : <TypeStudy entry={entry}/>}
      <div className="mt-5 flex items-end justify-between gap-4">
        <div><p className="label text-ink/45">Available in the Atelier</p><p className="display mt-2 text-[27px] text-ink">{entry.title}</p><p className="mt-1 text-[11px] text-ink/50">{product?.material}</p></div>
        {product && <p className="whitespace-nowrap text-[12px] tabular-nums text-ink/75">{formatPrice(product.price)}</p>}
      </div>
      {product && <Link to={`/product/${product.id}`} className="label mt-5 inline-flex border-b border-paraiba-deep/60 pb-2 text-paraiba-deep hover:border-paraiba-deep">Discover this piece ↗</Link>}
    </section>
  </div>;
}

function MobileLeaf({entry}: {entry: ArchiveEntry}) {
  const product = CATALOG.find((p) => p.id === entry.id);
  return <div className="archives-mobile-page">
    <div className="flex items-center justify-between"><span className="label text-paraiba-deep">ORAYA · THE ARCHIVES</span><span className="label text-ink/40">{entry.chapter} / 06</span></div>
    <h2 className="display mt-5 text-[42px] text-ink">{entry.title}</h2>
    <p className="mt-2 font-display text-[20px] italic text-ink/55">{entry.subtitle}</p>
    {entry.image ? <div className="archives-mobile-photo"><img src={entry.image} alt={entry.imageAlt ?? entry.title} draggable={false}/></div> : <TypeStudy entry={entry}/>}
    <p className="label mt-6 text-paraiba-deep">The piece</p>
    <p className="mt-2 text-[13px] leading-7 text-ink/75">{entry.story}</p>
    <p className="label mt-5 text-paraiba-deep">Form & history</p>
    <p className="mt-2 text-[12px] leading-7 text-ink/65">{entry.history}</p>
    <div className="mt-5 border-t border-ink/15 pt-4">
      <p className="label text-ink/45">Materials & details</p><p className="mt-2 text-[11px] leading-6 text-ink/70">{entry.detail}</p>
      <div className="mt-4 flex items-center justify-between gap-3">
        <p className="display text-[25px] text-ink">{product ? formatPrice(product.price) : ''}</p>
        {product && <Link to={`/product/${product.id}`} className="label border-b border-paraiba-deep/60 pb-2 text-paraiba-deep">Discover ↗</Link>}
      </div>
    </div>
  </div>;
}

function Cover() {
  return <div className="archives-cover">
    <div className="archives-cover-frame">
      <p className="label text-paraiba">ORAYA</p>
      <div className="archives-cover-mark" aria-hidden="true">N</div>
      <p className="archives-cover-kicker">A STUDY OF FORM, MATERIAL & MEMORY</p>
      <h2 className="display">The <em>Archives</em></h2>
      <p className="label mt-5 text-bone/45">Volume I · Six selected pieces</p>
      <p className="archives-cover-instruction">Double-tap the right page to open</p>
    </div>
  </div>;
}

function DesktopLeaf({entry, page}: {entry: ArchiveEntry; page: number}) {
  return <div className="archives-desktop-leaf"><EntrySpread entry={entry} page={page}/></div>;
}
function MobilePageLeaf({entry}: {entry: ArchiveEntry}) {
  return <div className="archives-mobile-leaf"><MobileLeaf entry={entry}/></div>;
}

export function ArchivesPage() {
  usePageTitle('The Archives');
  const [page,setPage] = useState(-1);
  const [turning,setTurning] = useState<'next'|'prev'|null>(null);
  const pointer = useRef<{x:number;y:number}|null>(null);
  const lastTap = useRef<{at:number;side:'left'|'right'}|null>(null);

  const turn = useCallback((direction:'next'|'prev') => {
    if (turning) return;
    const target = page + (direction === 'next' ? 1 : -1);
    if (target < -1 || target >= entries.length) return;
    setTurning(direction);
    window.setTimeout(() => { setPage(target); setTurning(null); }, 1120);
  },[page,turning]);

  const onPointerDown = (event:PointerEvent<HTMLDivElement>) => {
    pointer.current = {x:event.clientX,y:event.clientY};
    event.currentTarget.setPointerCapture?.(event.pointerId);
  };
  const onPointerUp = (event:PointerEvent<HTMLDivElement>) => {
    if (!pointer.current) return;
    const start=pointer.current; pointer.current=null;
    const dx=event.clientX-start.x, dy=event.clientY-start.y;
    if (Math.abs(dx)>42 && Math.abs(dx)>Math.abs(dy)*1.15) {
      turn(dx<0?'next':'prev'); lastTap.current=null; return;
    }
    if (Math.abs(dx)>12 || Math.abs(dy)>18) return;
    const rect=event.currentTarget.getBoundingClientRect();
    const side=event.clientX<rect.left+rect.width/2?'left':'right';
    const now=Date.now(), prior=lastTap.current;
    if (prior && prior.side===side && now-prior.at<380) {
      turn(side==='right'?'next':'prev'); lastTap.current=null;
    } else lastTap.current={at:now,side};
  };

  const underPage = turning === 'next' ? page+1 : turning === 'prev' ? page-1 : page;
  const current = page >= 0 ? entries[page] : undefined;
  const under = underPage >= 0 ? entries[underPage] : undefined;
  const next = turning === 'next' && page >= -1 ? entries[page+1] : undefined;
  const previous = turning === 'prev' && page > 0 ? entries[page-1] : undefined;

  return <div className="archives-page min-h-screen px-4 pb-24 pt-[clamp(108px,15vh,156px)] text-bone md:px-10">
    <div className="mx-auto max-w-[1440px]">
      <header className="mx-auto max-w-[790px] text-center">
        <p className="label text-paraiba">ORAYA · A collected study</p>
        <h1 className="display mt-5 text-[clamp(54px,9vw,124px)]">The <em className="text-paraiba">Archives.</em></h1>
        <p className="mx-auto mt-6 max-w-[55ch] text-[14px] leading-7 text-bone/60">Six selected pieces, read through their forms, materials and the traditions that inform them. Open the book and turn a page at a time.</p>
      </header>

      <div className="archives-book-wrap mx-auto mt-12 max-w-[1120px]" role="application"
        aria-label="Interactive ORAYA Archives book. Double-tap the right half to turn forward and the left half to turn back. Swipe or drag to turn pages."
        tabIndex={0}
        onKeyDown={(e)=>{if(e.key==='ArrowRight'||e.key===' '){e.preventDefault();turn('next');}if(e.key==='ArrowLeft'){e.preventDefault();turn('prev');}}}
        onPointerDown={onPointerDown} onPointerUp={onPointerUp}>
        <div className={`archives-book ${turning ? `is-turning-${turning}` : ''}`}>
          <div className="archives-book-pages" aria-hidden="true"/>
          {underPage === -1 && !turning ? <div className="archives-cover-book"><div className="archives-cover-left"/><div className="archives-cover-right"><Cover/></div></div>
            : underPage === -1 && turning === 'prev' ? <div className="archives-cover-book"><div className="archives-cover-left"/><div className="archives-cover-right"><Cover/></div></div>
            : under ? <div className="archives-underlay"><DesktopLeaf entry={under} page={underPage}/><MobilePageLeaf entry={under}/></div>
            : null}

          {turning && <div className={`archives-flip-sheet ${turning}`}>
            <div className="archives-flip-face archives-flip-front">
              {turning==='next' && page===-1 ? <Cover/> : current ? <>
                <DesktopLeaf entry={current} page={page}/><MobilePageLeaf entry={current}/>
              </> : null}
            </div>
            <div className="archives-flip-face archives-flip-back">
              {turning==='next' && next ? <>
                <DesktopLeaf entry={next} page={page+1}/><MobilePageLeaf entry={next}/>
              </> : turning==='prev' && page===0 ? <Cover/> : previous ? <>
                <DesktopLeaf entry={previous} page={page-1}/><MobilePageLeaf entry={previous}/>
              </> : null}
            </div>
          </div>}
        </div>
      </div>

      <div className="mx-auto mt-7 flex max-w-[1120px] items-center justify-between gap-4">
        <button type="button" onClick={()=>turn('prev')} disabled={page===-1||!!turning} className="label rounded-full border border-bone/20 px-5 py-3 text-bone/75 transition hover:border-paraiba hover:text-paraiba disabled:cursor-not-allowed disabled:opacity-25">← Previous</button>
        <div className="text-center"><p className="label text-bone/45">{page===-1?'The opening cover':`Chapter ${page+1} of ${entries.length}`}</p><p className="mt-2 text-[11px] text-bone/35">Double-tap a page · swipe or drag · use arrow keys</p></div>
        <button type="button" onClick={()=>turn('next')} disabled={page===entries.length-1||!!turning} className="label rounded-full border border-paraiba/50 px-5 py-3 text-paraiba transition hover:bg-paraiba hover:text-ink disabled:cursor-not-allowed disabled:opacity-25">{page===-1?'Open the book →':'Next page →'}</button>
      </div>

      <div className="mx-auto mt-16 flex max-w-[1120px] flex-col items-start justify-between gap-6 border-t border-bone/10 pt-8 md:flex-row md:items-center">
        <div><p className="label text-paraiba">Continue exploring</p><p className="display mt-3 text-[clamp(32px,4vw,52px)]">Find your piece in <em>the Atelier.</em></p></div>
        <Link to="/atelier" className="label rounded-full bg-paraiba px-7 py-4 text-ink transition hover:bg-pool">Explore all jewellery ↗</Link>
      </div>
    </div>
  </div>;
}
