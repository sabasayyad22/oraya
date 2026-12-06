import {useState, type CSSProperties, type FormEvent} from 'react';
import {brand, footer} from '../content';
import {business} from '../business';
import {useFitText} from '../hooks/useFitText';
import {useReveals} from '../hooks/useReveals';
import {Link} from '../lib/router';

export function Footer() {
  const ref = useReveals<HTMLElement>();
  const word = useFitText<HTMLSpanElement>();
  const [sent, setSent] = useState(false);

  // Opens the visitor's mail app addressed to you — no backend or third party needed.
  const request = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const email = new FormData(e.currentTarget).get('email');
    window.location.href = `mailto:${business.email}?subject=${encodeURIComponent('Private viewing request')}&body=${encodeURIComponent(
      `Hello, I'd like to book a private viewing.\n\nMy email: ${String(email)}`,
    )}`;
    setSent(true);
  };

  return (
    <footer ref={ref} className="relative overflow-hidden bg-ink px-5 pt-[clamp(64px,10vh,120px)] pb-8 text-bone md:px-10">
      <div className="mx-auto max-w-[1680px]">
        <div className="grid gap-10 md:grid-cols-12">
          <div data-reveal className="md:col-span-5">
            <p className="display text-[clamp(34px,3.6vw,56px)]">
              Book a private <em className="text-paraiba">viewing</em>
            </p>
            <form className="mt-6 flex max-w-[440px] items-center border-b border-bone/25 pb-2" onSubmit={request}>
              <input
                name="email"
                type="email"
                required
                placeholder="Your email"
                aria-label="Email"
                className="flex-1 bg-transparent py-2 text-[14px] text-bone placeholder:text-bone/35 focus:outline-none"
              />
              <button type="submit" className="label text-bone/70 hover:text-paraiba">
                {sent ? 'Opening mail…' : 'Request →'}
              </button>
            </form>
            <p className="mt-5 text-[12.5px] leading-[1.6] text-bone/40">
              {business.address}
              <br />
              {business.phone} · {business.hours}
            </p>
          </div>
          {footer.columns.map(([title, links], i) => (
            <div key={title} data-reveal style={{'--d': `${(i + 1) * 90}ms`} as CSSProperties} className="md:col-span-2">
              <p className="label text-bone/40">{title}</p>
              <ul className="mt-4 space-y-2.5">
                {links.map(([label, to]) => (
                  <li key={label}>
                    <Link to={to} className="text-[13.5px] text-bone/75 transition-colors hover:text-paraiba">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-[clamp(56px,10vh,120px)]" aria-hidden>
          <span ref={word} className="display inline-block leading-[0.8] whitespace-nowrap text-bone">
            <em className="text-paraiba">O</em>RAYA
          </span>
        </div>

        <div className="mt-8 flex flex-col gap-3 border-t border-bone/10 pt-6 text-[11.5px] text-bone/35 md:flex-row md:justify-between">
          <p>
            © {new Date().getFullYear()} {business.legalName} · {brand.collection} · GSTIN {business.gstin}
          </p>
          <p>BIS hallmarked · Insured delivery across India · Prices in INR, inclusive of GST</p>
        </div>
      </div>
    </footer>
  );
}
