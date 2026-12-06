import {useRef, useState, type ChangeEvent, type FormEvent} from 'react';
import {formatPrice} from '../../shared/catalog';
import {bagCount, bagLines, bagStore, bagTotal, useBag} from '../lib/bag';
import {STATES, calculateBill, pay, validate, type Customer} from '../lib/checkout';
import {Link, navigate, usePageTitle} from '../lib/router';
import {ProductImage} from '../components/ProductImage';

const field = 'w-full rounded-xl border border-bone/15 bg-ink-2 px-4 py-3.5 text-[14.5px] text-bone placeholder:text-bone/30 transition-colors focus:border-paraiba focus:outline-none';

export function CheckoutPage() {
  usePageTitle('Demo checkout');
  const bag = useBag();
  const lines = bagLines(bag);
  const gross = bagTotal(bag);
  const bill = calculateBill(gross);
  const [c, setC] = useState<Customer>({name:'',email:'',phone:'',address:'',city:'',state:'',pincode:''});
  const [agree, setAgree] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [paymentStatus, setPaymentStatus] = useState<'Pending' | 'Failed' | null>(null);
  const busyRef = useRef(false);

  const on = (k: keyof Customer) => (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setC((prev) => ({...prev, [k]: e.target.value}));

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (busyRef.current) return;
    setError('');
    const problem = validate(c) ?? (agree ? null : 'Please accept the terms of sale to continue.');
    if (problem) { setError(problem); return; }
    if (!lines.length || gross <= 0) { setError('Your bag is empty or the order total is invalid.'); return; }
    busyRef.current = true;
    setPaymentStatus('Pending');
    setBusy(true);
    try {
      const result = await pay(bag, c);
      if (result.ok) navigate(`/order/${encodeURIComponent(result.order.orderId)}`);
      else { setPaymentStatus('Failed'); setError(result.error); }
    } finally {
      busyRef.current = false;
      setBusy(false);
    }
  };

  if (!lines.length) return <div className="grid min-h-[80svh] place-items-center px-5 text-center"><div>
    <h1 className="display text-[clamp(48px,8vw,120px)]">Your bag is <em className="text-paraiba">empty.</em></h1>
    <Link to="/atelier" className="label mt-8 inline-block rounded-full bg-paraiba px-8 py-4 text-ink">Browse the atelier</Link>
  </div></div>;

  return <div className="mx-auto max-w-[1280px] px-5 pt-[clamp(100px,14vh,150px)] pb-24 md:px-10">
    <p className="label text-paraiba">ORAYA · Demo checkout</p>
    <h1 className="display mt-3 text-[clamp(48px,7vw,104px)]">Almost <em className="text-paraiba">yours.</em></h1>
    <p className="mt-5 max-w-[60ch] text-[13px] leading-6 text-bone/55">This is a simulated checkout for demonstration only. No payment service is connected and no real money will be collected.</p>

    <form onSubmit={submit} noValidate className="mt-10 grid gap-12 lg:grid-cols-12">
      <div className="space-y-10 lg:col-span-7">
        <fieldset className="space-y-4"><legend className="label mb-2 text-bone/50">1 · Contact</legend>
          <input required className={field} placeholder="Full name" autoComplete="name" value={c.name} onChange={on('name')} />
          <div className="grid gap-4 sm:grid-cols-2">
            <input required className={field} type="email" placeholder="Email" autoComplete="email" value={c.email} onChange={on('email')} />
            <input required className={field} type="tel" inputMode="numeric" placeholder="Mobile (10 digits)" autoComplete="tel-national" value={c.phone} onChange={on('phone')} />
          </div>
        </fieldset>
        <fieldset className="space-y-4"><legend className="label mb-2 text-bone/50">2 · Delivery address</legend>
          <textarea required className={`${field} min-h-24 resize-none`} placeholder="House / flat, street, area" autoComplete="street-address" value={c.address} onChange={on('address')} />
          <div className="grid gap-4 sm:grid-cols-3">
            <input required className={field} placeholder="City" autoComplete="address-level2" value={c.city} onChange={on('city')} />
            <select required className={field} autoComplete="address-level1" value={c.state} onChange={on('state')} aria-label="State"><option value="">State</option>{STATES.map((s)=><option key={s} value={s}>{s}</option>)}</select>
            <input required className={field} inputMode="numeric" maxLength={6} placeholder="PIN code" autoComplete="postal-code" value={c.pincode} onChange={on('pincode')} />
          </div>
          <p className="text-[12.5px] text-bone/40">Delivery is by insured courier and needs someone to sign for it.</p>
        </fieldset>
        <fieldset className="rounded-2xl border border-paraiba/20 bg-paraiba/[0.045] p-5">
          <legend className="label px-2 text-paraiba">3 · Payment method</legend>
          <p className="display text-[30px]">Complete Demo Payment</p>
          <p className="mt-3 text-[13px] leading-6 text-bone/60">A local demonstration transaction will be recorded in this browser only. No card, UPI, bank or payment credentials are requested or processed.</p>
          <p className="label mt-4 text-paraiba">DEMO ONLY · NO REAL MONEY COLLECTED</p>
        </fieldset>
      </div>

      <aside className="lg:col-span-5"><div className="rounded-[28px] bg-ink-2 p-6 md:p-8 lg:sticky lg:top-28">
        <p className="label text-bone/50">Order summary · {bagCount(bag)} item{bagCount(bag)===1?'':'s'}</p>
        <ul className="mt-5 divide-y divide-bone/10">{lines.map(({product:p,qty})=><li key={p.id} className="flex gap-4 py-4">
          <div className="size-20 shrink-0 overflow-hidden rounded-xl bg-[#cfcac5]"><ProductImage product={p}/></div>
          <div className="flex min-w-0 flex-1 flex-col"><p className="display text-[22px]">{p.name[0]} <em>{p.name[1]}</em></p>
            <p className="mt-1 text-[11px] text-bone/40">{formatPrice(p.price)} each</p>
            <div className="mt-auto flex items-center justify-between pt-2"><div className="label flex items-center rounded-full border border-bone/15 text-bone/70">
              <button type="button" aria-label={`Decrease ${p.name.join(' ')}`} className="px-3 py-1" onClick={()=>bagStore.set(p.id,qty-1)}>−</button>
              <span className="w-4 text-center tabular-nums">{qty}</span>
              <button type="button" aria-label={`Increase ${p.name.join(' ')}`} className="px-3 py-1" onClick={()=>bagStore.set(p.id,qty+1)}>+</button>
            </div><p className="text-[13px] tabular-nums">{formatPrice(p.price*qty)}</p></div>
          </div>
        </li>)}</ul>
        <dl className="mt-4 space-y-2 border-t border-bone/10 pt-4 text-[13px]">
          <div className="flex justify-between text-bone/60"><dt>Subtotal before GST</dt><dd>{formatPrice(bill.subtotal)}</dd></div>
          <div className="flex justify-between text-bone/60"><dt>GST included (3%)</dt><dd>{formatPrice(bill.gst)}</dd></div>
          <div className="flex justify-between text-bone/60"><dt>Shipping</dt><dd>Complimentary</dd></div>
          <div className="flex justify-between text-bone/60"><dt>Transit insurance</dt><dd>Complimentary</dd></div>
          <div className="flex items-baseline justify-between border-t border-bone/10 pt-3"><dt className="label text-bone/50">Total · INR</dt><dd className="display text-[34px] tabular-nums">{formatPrice(gross)}</dd></div>
        </dl>
        <label className="mt-5 flex cursor-pointer items-start gap-3 text-[12.5px] leading-[1.5] text-bone/55">
          <input type="checkbox" checked={agree} onChange={(e)=>setAgree(e.target.checked)} className="mt-0.5 size-4 accent-[#2bf0ee]"/>
          <span>I agree to the <Link to="/policy/terms" className="underline underline-offset-4 hover:text-bone">terms of sale</Link>, <Link to="/policy/returns" className="underline underline-offset-4 hover:text-bone">returns policy</Link> and <Link to="/policy/privacy" className="underline underline-offset-4 hover:text-bone">privacy policy</Link>.</span>
        </label>
        {paymentStatus && <p role="status" className={`mt-4 text-center label ${paymentStatus==='Pending'?'text-paraiba':'text-red-300'}`}>Demo payment status · {paymentStatus}</p>}
        {error && <p role="alert" className="mt-4 rounded-xl border border-red-400/30 bg-red-500/10 px-4 py-3 text-[13px] text-red-200">{error}</p>}
        <button type="submit" disabled={busy} className="glint label mt-5 h-14 w-full rounded-full bg-paraiba text-ink transition-opacity disabled:opacity-50">
          <span className="relative z-10">{busy?'Recording demo order…':`Complete Demo Payment · ${formatPrice(gross)}`}</span>
        </button>
        <p className="mt-3 text-center text-[10px] leading-5 text-bone/35">DEMO PAYMENT COMPLETED · NO REAL MONEY COLLECTED</p>
      </div></aside>
    </form>
  </div>;
}
