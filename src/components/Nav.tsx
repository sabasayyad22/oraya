import {useEffect, useState} from 'react';
import {brand, nav} from '../content';
import {bagCount, bagStore, useBag, useFlash} from '../lib/bag';
import {Link} from '../lib/router';

/**
 * Thin top bar, white in `mix-blend-difference` so it reads over both the
 * night film and the ivory cards.
 */
export function Nav() {
  const bag = useBag();
  const flash = useFlash();
  const count = bagCount(bag);
  const [bump, setBump] = useState(0);

  useEffect(() => {
    if (flash) setBump(flash.at);
  }, [flash]);

  return (
    <header className="fixed inset-x-0 top-0 z-40 text-white mix-blend-difference">
      <div className="mx-auto flex h-16 max-w-[1680px] items-center justify-between px-5 md:h-20 md:px-10">
        <Link to="/" className="flex items-baseline gap-3" aria-label={`${brand.name} home`}>
          <span className="display text-[22px] tracking-[0.18em] md:text-[24px]">{brand.name}</span>
        </Link>

        <nav className="flex items-center gap-8 max-md:hidden" aria-label="Primary">
          {nav.map((n) => (
            <Link key={n.label} to={n.to} className="group relative text-[12.5px] tracking-[0.02em] text-white/80 transition-colors hover:text-white">
              {n.label}
              <span className="absolute -bottom-1 left-0 h-px w-full origin-right scale-x-0 bg-white transition-transform duration-500 ease-silk group-hover:origin-left group-hover:scale-x-100" />
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-5">
          <div className="flex items-center gap-4 md:hidden">
            <Link to="/atelier" className="label text-white/85 hover:text-white">Atelier</Link>
            <Link to="/archives" className="label text-white/85 hover:text-white">Archives</Link>
          </div>
          <button
            type="button"
            onClick={() => bagStore.setOpen(true)}
            className="label flex items-center gap-2 text-white/85 hover:text-white"
            aria-label={`Open bag, ${count} item${count === 1 ? '' : 's'}`}
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.2">
              <path d="M3 5.5h10l-.8 8.5H3.8L3 5.5Z" />
              <path d="M5.6 5.5V4.4a2.4 2.4 0 0 1 4.8 0v1.1" />
            </svg>
            <span>Bag</span>
            <span key={bump} className={`inline-block tabular-nums ${bump ? 'bump' : ''}`}>
              ({count})
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
