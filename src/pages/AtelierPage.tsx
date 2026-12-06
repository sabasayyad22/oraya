import {useMemo, useState} from 'react';
import {CATALOG, CATEGORIES, formatPrice} from '../../shared/catalog';
import {bagStore} from '../lib/bag';
import {Link, usePageTitle} from '../lib/router';
import {ProductImage} from '../components/ProductImage';

type Sort = 'featured' | 'low' | 'high';

export function AtelierPage() {
  usePageTitle('The Atelier');
  const [cat, setCat] = useState<string>('All');
  const [sort, setSort] = useState<Sort>('featured');

  const items = useMemo(() => {
    const list = CATALOG.filter((p) => cat === 'All' || p.category === cat);
    if (sort === 'low') return [...list].sort((a, b) => a.price - b.price);
    if (sort === 'high') return [...list].sort((a, b) => b.price - a.price);
    return list;
  }, [cat, sort]);

  return (
    <div className="mx-auto max-w-[1680px] px-5 pt-[clamp(110px,16vh,170px)] pb-24 md:px-10">
      <p className="label text-paraiba">The Atelier · {CATALOG.length} pieces</p>
      <h1 className="display mt-4 text-[clamp(52px,9vw,150px)]">
        Fine jewellery, <em className="text-paraiba">made slowly.</em>
      </h1>
      <p className="mt-6 max-w-[56ch] text-[15px] leading-[1.6] text-bone/60">
        Every piece is set by hand, BIS hallmarked, insured in transit and delivered free anywhere in India. Prices include GST.
      </p>

      <div className="mt-12 flex flex-col gap-5 border-y border-bone/10 py-4 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Category">
          {['All', ...CATEGORIES].map((c) => (
            <button
              key={c}
              type="button"
              role="tab"
              aria-selected={cat === c}
              onClick={() => setCat(c)}
              className={`label rounded-full border px-4 py-2.5 transition-colors ${
                cat === c ? 'border-paraiba bg-paraiba text-ink' : 'border-bone/15 text-bone/70 hover:border-bone/40'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
        <label className="label flex items-center gap-3 text-bone/50">
          Sort
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as Sort)}
            className="label rounded-full border border-bone/15 bg-ink px-4 py-2.5 text-bone"
          >
            <option value="featured">Featured</option>
            <option value="low">Price: low to high</option>
            <option value="high">Price: high to low</option>
          </select>
        </label>
      </div>

      <ul className="mt-10 grid grid-cols-1 gap-x-5 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {items.map((p) => (
          <li key={p.id} className="group">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[22px] bg-[#cfcac5]">
              <Link to={`/product/${p.id}`} aria-label={`View ${p.name.join(' ')}`} className="block h-full w-full">
                <ProductImage product={p} className="transition-transform duration-[1400ms] ease-silk group-hover:scale-[1.05]" />
              </Link>
              <span className="label pointer-events-none absolute top-4 left-5 text-ink/50">{p.category}</span>
              <button
                type="button"
                onClick={() => {
                  bagStore.add(p.id, 1);
                  bagStore.flash(p.id);
                }}
                className="glint label absolute right-3 bottom-3 left-3 h-11 rounded-full bg-ink text-bone opacity-0 transition-all duration-500 group-hover:opacity-100 focus-visible:opacity-100 max-md:opacity-100"
              >
                <span className="relative z-10">Add to bag</span>
              </button>
            </div>
            <Link to={`/product/${p.id}`} className="mt-4 block">
              <div className="flex items-baseline justify-between gap-4">
                <p className="display text-[clamp(26px,2vw,34px)]">
                  {p.name[0]} <em>{p.name[1]}</em>
                </p>
                <p className="text-[14px] whitespace-nowrap tabular-nums text-bone/85">{formatPrice(p.price)}</p>
              </div>
              <p className="mt-1 text-[12.5px] text-bone/45">{p.material}</p>
              <p className="label mt-2 text-paraiba/80">{p.lead}</p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
