import {useState} from 'react';
import {CATALOG, findProduct, formatPrice} from '../../shared/catalog';
import {bagStore} from '../lib/bag';
import {Link, navigate, usePageTitle} from '../lib/router';
import {ProductImage} from '../components/ProductImage';
import {NotFoundPage} from './NotFoundPage';

export function ProductPage({id}: {id: string}) {
  const product = findProduct(id);
  usePageTitle(product ? product.name.join(' ') : 'Not found');
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  if (!product) return <NotFoundPage />;

  const add = () => {
    bagStore.add(product.id, qty);
    bagStore.flash(product.id);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 2200);
  };
  const buyNow = () => {
    bagStore.add(product.id, qty);
    navigate('/checkout');
  };

  const more = CATALOG.filter((p) => p.id !== product.id && p.category === product.category)
    .concat(CATALOG.filter((p) => p.id !== product.id && p.category !== product.category))
    .slice(0, 4);

  return (
    <div className="mx-auto max-w-[1680px] px-5 pt-[clamp(100px,14vh,150px)] pb-24 md:px-10">
      <nav aria-label="Breadcrumb" className="label text-bone/40">
        <Link to="/atelier" className="hover:text-bone">
          The Atelier
        </Link>{' '}
        / <span className="text-bone/70">{product.category}</span>
      </nav>

      <div className="mt-6 grid gap-10 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-7">
          <div className="aspect-[4/5] overflow-hidden rounded-[28px] bg-[#cfcac5] lg:aspect-[5/5.4]">
            <ProductImage product={product} eager />
          </div>
        </div>

        <div className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start">
          <p className="label text-paraiba">{product.category}</p>
          <h1 className="display mt-3 text-[clamp(52px,6vw,104px)]">
            {product.name[0]} <em>{product.name[1]}</em>
          </h1>
          <p className="mt-3 text-[14px] font-medium text-bone/75">{product.material}</p>
          <p className="mt-5 max-w-[48ch] text-[14.5px] leading-[1.65] text-bone/60">{product.description}</p>

          <dl className="mt-7 grid grid-cols-3 gap-4 border-y border-bone/10 py-5">
            {product.specs.map(([k, v]) => (
              <div key={k}>
                <dt className="label text-bone/40">{k}</dt>
                <dd className="mt-1.5 text-[13.5px] font-medium">{v}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-7 flex items-end justify-between">
            <div>
              <p className="display text-[clamp(40px,3.4vw,58px)] tabular-nums">{formatPrice(product.price * qty)}</p>
              <p className="label mt-1 text-bone/40">Inclusive of GST · free insured delivery</p>
            </div>
            <div className="label flex h-12 items-center rounded-full border border-bone/15 text-bone/70">
              <button type="button" aria-label="Decrease quantity" className="h-full px-4" onClick={() => setQty((q) => Math.max(1, q - 1))}>
                −
              </button>
              <span className="w-4 text-center tabular-nums" aria-live="polite">
                {qty}
              </span>
              <button type="button" aria-label="Increase quantity" className="h-full px-4" onClick={() => setQty((q) => Math.min(9, q + 1))}>
                +
              </button>
            </div>
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <button type="button" onClick={add} className="glint label h-14 rounded-full border border-bone/25 text-bone transition-colors hover:border-bone">
              <span className="relative z-10">{added ? 'Added to bag ✓' : 'Add to bag'}</span>
            </button>
            <button type="button" onClick={buyNow} className="glint label h-14 rounded-full bg-paraiba text-ink">
              <span className="relative z-10">Buy now</span>
            </button>
          </div>

          <ul className="mt-8 space-y-3 text-[13px] text-bone/55">
            <li className="flex gap-3">
              <span className="text-paraiba">◆</span> {product.lead}
            </li>
            <li className="flex gap-3">
              <span className="text-paraiba">◆</span> BIS hallmarked · certificate of authenticity included
            </li>
            <li className="flex gap-3">
              <span className="text-paraiba">◆</span> Insured, signature-only delivery anywhere in India
            </li>
            <li className="flex gap-3">
              <span className="text-paraiba">◆</span>{' '}
              <span>
                7-day returns on in-stock pieces ·{' '}
                <Link to="/policy/returns" className="underline underline-offset-4 hover:text-bone">
                  details
                </Link>
              </span>
            </li>
          </ul>
        </div>
      </div>

      <section className="mt-28" aria-labelledby="more">
        <h2 id="more" className="display text-[clamp(36px,4vw,64px)]">
          Also from the <em className="text-paraiba">atelier</em>
        </h2>
        <ul className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {more.map((p) => (
            <li key={p.id}>
              <Link to={`/product/${p.id}`} className="group block">
                <div className="aspect-[4/5] overflow-hidden rounded-[20px] bg-[#cfcac5]">
                  <ProductImage product={p} className="transition-transform duration-[1400ms] ease-silk group-hover:scale-[1.05]" />
                </div>
                <p className="display mt-3 text-[24px]">
                  {p.name[0]} <em>{p.name[1]}</em>
                </p>
                <p className="text-[13px] text-bone/55 tabular-nums">{formatPrice(p.price)}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
