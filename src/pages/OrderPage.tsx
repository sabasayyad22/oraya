import {useEffect, useMemo, useRef, useState} from 'react';
import {findProduct, formatPrice} from '../../shared/catalog';
import {ProductImage} from '../components/ProductImage';
import {loadOrder} from '../lib/checkout';
import {Link, usePageTitle} from '../lib/router';
import {scrollToY} from '../lib/scroll';
import {business} from '../business';

export function OrderPage({id}: {id: string}) {
  usePageTitle('Order confirmation');
  const order = useMemo(() => loadOrder(id), [id]);
  const receiptRef = useRef<HTMLElement>(null);
  const [receiptReady, setReceiptReady] = useState(false);
  const [receiptSeen, setReceiptSeen] = useState(false);

  useEffect(() => {
    if (!order) return;
    const timer = window.setTimeout(() => setReceiptReady(true), 650);
    const autoReveal = window.setTimeout(() => {
      const node = receiptRef.current;
      if (!node) return;
      const top = node.getBoundingClientRect().top + window.scrollY - 28;
      scrollToY(top, window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    }, 2100);
    const node = receiptRef.current;
    if (!node || !('IntersectionObserver' in window)) {
      setReceiptSeen(true);
      return () => { window.clearTimeout(timer); window.clearTimeout(autoReveal); };
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setReceiptSeen(true);
        observer.disconnect();
      }
    }, {threshold: 0.12});
    observer.observe(node);
    return () => { window.clearTimeout(timer); window.clearTimeout(autoReveal); observer.disconnect(); };
  }, [order]);

  if (!order) return <div className="mx-auto max-w-[760px] px-5 pt-[clamp(130px,18vh,190px)] pb-28 md:px-10">
    <p className="label text-paraiba">ORAYA · ORDER LOOKUP</p>
    <h1 className="display mt-5 text-[clamp(46px,7vw,86px)]">Order details <em className="text-paraiba">unavailable.</em></h1>
    <p className="mt-6 max-w-[55ch] text-[14px] leading-7 text-bone/65">This browser does not have a saved demo order for this reference. A receipt is only shown when its complete order record is available in this browser's local storage. Orders are not synchronized across devices.</p>
    <p className="mt-6 break-all font-mono text-[12px] text-bone/55">{id}</p>
    <a href={`mailto:${business.email}?subject=${encodeURIComponent(`Order enquiry ${id}`)}`} className="label mt-8 inline-block border-b border-paraiba pb-2 text-paraiba">Contact the atelier ↗</a>
    <div><Link to="/atelier" className="label mt-8 inline-block rounded-full border border-bone/25 px-8 py-4 hover:border-bone">Continue browsing</Link></div>
  </div>;

  const date = new Date(order.createdAt);
  const dateLabel = Number.isNaN(date.getTime()) ? 'Date unavailable' : date.toLocaleString('en-IN', {dateStyle:'long',timeStyle:'short',timeZone:'Asia/Kolkata'});
  const revealReceipt = () => receiptRef.current?.scrollIntoView({behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',block:'start'});

  return <div className="order-confirmation-page">
    <section className="mx-auto flex min-h-[76svh] max-w-[1000px] flex-col items-center justify-center px-5 py-28 text-center md:px-10">
      <p className="label flex items-center gap-3 text-paraiba"><span className="size-2 rounded-full bg-paraiba shadow-[0_0_14px_3px_rgb(43_240_238/0.7)]"/> ORAYA · THE DEEP END</p>
      <div className="demo-seal mt-9 grid size-20 place-items-center rounded-full border border-paraiba/45 text-paraiba" aria-hidden="true"><span className="text-3xl">✧</span></div>
      <h1 className="display mt-8 text-[clamp(58px,10vw,132px)]">A moment <em className="text-paraiba">to keep.</em></h1>
      <p className="mt-6 max-w-[56ch] text-[15px] leading-[1.8] text-bone/65">{order.customer.name.split(' ')[0]}, your ORAYA demo order has been recorded. Thank you for spending a moment with the atelier.</p>
      <div className="mt-8 grid gap-3 text-center sm:grid-cols-2 sm:gap-8">
        <div><p className="label text-bone/35">Order reference</p><p className="mt-2 break-all font-mono text-[12px] text-bone">{order.orderId}</p></div>
        <div><p className="label text-bone/35">Demo transaction</p><p className="mt-2 break-all font-mono text-[12px] text-paraiba">{order.transactionId}</p></div>
      </div>
      <p className="label mt-8 border border-paraiba/25 px-4 py-3 text-paraiba">DEMO PAYMENT COMPLETED — NO REAL MONEY COLLECTED</p>
      <p className="mt-4 max-w-[48ch] text-[12px] leading-6 text-bone/40">Your receipt is preserved in this browser. Scroll to reveal your ORAYA record.</p>
      <button type="button" onClick={revealReceipt} className="label mt-8 rounded-full border border-bone/30 px-7 py-4 text-bone transition-colors hover:border-paraiba hover:text-paraiba">Reveal your receipt ↓</button>
    </section>

    <section ref={receiptRef} className={`receipt-stage mx-auto max-w-[1040px] px-4 pb-28 pt-10 md:px-10 ${receiptReady?'receipt-ready':''} ${receiptSeen?'receipt-seen':''}`} aria-label="Your ORAYA payment receipt">
      <p className="label mb-8 text-center text-paraiba">A RECORD OF THIS MOMENT · {dateLabel}</p>
      <article className="receipt-paper mx-auto max-w-[760px]">
        <header className="receipt-header">
          <div><p className="label text-ink/45">ORAYA FINE JEWELLERY</p><h2 className="display mt-3 text-[clamp(38px,6vw,62px)] text-ink">The Deep End.</h2><p className="mt-3 text-[12px] tracking-[.18em] text-ink/55">PAYMENT RECEIPT · DEMONSTRATION</p></div>
          <div className="receipt-stone" aria-hidden="true">✧</div>
        </header>

        <div className="receipt-status"><span className="label">DEMO PAYMENT COMPLETED</span><strong>NO REAL MONEY COLLECTED</strong></div>

        <div className="receipt-meta grid gap-5 sm:grid-cols-2">
          <div><p className="label">Order reference</p><p className="receipt-value">{order.orderId}</p></div>
          <div><p className="label">Demo transaction reference</p><p className="receipt-value">{order.transactionId}</p></div>
          <div><p className="label">Order date &amp; time</p><p className="receipt-value">{dateLabel} IST</p></div>
          <div><p className="label">Payment method</p><p className="receipt-value">{order.paymentMethod}</p></div>
        </div>

        <div className="receipt-rule"/>
        <div className="receipt-section">
          <p className="label receipt-kicker">01 / Prepared for</p>
          <h3 className="display text-[30px] text-ink">{order.customer.name}</h3>
          <div className="mt-4 grid gap-2 text-[13px] leading-6 text-ink/70 sm:grid-cols-2">
            <p>{order.customer.email}</p><p>{order.customer.phone}</p>
            <p className="sm:col-span-2">{order.customer.address}, {order.customer.city}, {order.customer.state} — {order.customer.pincode}</p>
          </div>
        </div>

        <div className="receipt-rule"/>
        <div className="receipt-section">
          <p className="label receipt-kicker">02 / The pieces</p>
          <div className="space-y-4">
            {order.lines.map((line) => {
              const product = findProduct(line.id);
              return <div key={line.id} className="receipt-product">
                <div className="receipt-product-image overflow-hidden">{product ? <ProductImage product={product} eager/> : <div className="receipt-image-empty h-full w-full">ORAYA</div>}</div>
                <div className="min-w-0 flex-1"><h3 className="display text-[23px] text-ink">{line.name}</h3><p className="mt-1 font-mono text-[9px] tracking-[.12em] text-ink/45">{line.id}</p><p className="mt-2 text-[12px] text-ink/60">{formatPrice(line.price)} each · Qty {line.qty}</p></div>
                <p className="shrink-0 text-[13px] tabular-nums text-ink">{formatPrice(line.price*line.qty)}</p>
              </div>;
            })}
          </div>
        </div>

        <div className="receipt-rule"/>
        <div className="receipt-section">
          <p className="label receipt-kicker">03 / Account of the order</p>
          <dl className="space-y-3 text-[13px] text-ink/65">
            <div className="flex justify-between gap-4"><dt>Subtotal before GST</dt><dd className="tabular-nums">{formatPrice(order.subtotal)}</dd></div>
            <div className="flex justify-between gap-4"><dt>GST included · 3%</dt><dd className="tabular-nums">{formatPrice(order.gst)}</dd></div>
            <div className="flex justify-between gap-4"><dt>Shipping</dt><dd>Complimentary</dd></div>
            <div className="flex justify-between gap-4"><dt>Transit insurance</dt><dd>Complimentary</dd></div>
            {order.discount>0 && <div className="flex justify-between gap-4"><dt>Discount</dt><dd>−{formatPrice(order.discount)}</dd></div>}
          </dl>
          <div className="receipt-total mt-6"><span className="label">Total · INR</span><strong className="display text-[38px] tabular-nums">{formatPrice(order.total)}</strong></div>
        </div>

        <div className="receipt-rule"/>
        <footer className="receipt-footer">
          <p className="label text-paraiba-deep">ORAYA · FINE JEWELLERY</p>
          <h3 className="display mt-3 text-[32px] text-ink">Thank you for choosing <em>the extraordinary.</em></h3>
          <p className="mt-4 text-[12px] leading-6 text-ink/55">This document records a simulated checkout for demonstration purposes only. It is not proof of a bank transfer or a real payment. The order is stored in this browser only and is not synchronized across devices.</p>
          <p className="mt-5 text-[12px] text-ink/65">Atelier support · <a href={`mailto:${business.email}`} className="underline underline-offset-4">{business.email}</a> · {business.phone}</p>
          <p className="mt-7 break-all font-mono text-[9px] tracking-[.12em] text-ink/35">ORDER {order.orderId} · DEMO TRANSACTION {order.transactionId}</p>
        </footer>
      </article>
      <div className="receipt-actions mx-auto mt-8 flex max-w-[760px] flex-wrap justify-center gap-3">
        <button type="button" onClick={()=>window.print()} className="label rounded-full bg-paraiba px-7 py-4 text-ink">Print / Save as PDF</button>
        <Link to="/atelier" className="label rounded-full border border-bone/25 px-7 py-4 text-bone hover:border-paraiba">Return to Atelier</Link>
      </div>
    </section>
  </div>;
}
