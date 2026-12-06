import {bagLines, bagStore} from './bag';

export const STATES = [
  'Andhra Pradesh','Arunachal Pradesh','Assam','Bihar','Chhattisgarh','Goa','Gujarat','Haryana',
  'Himachal Pradesh','Jharkhand','Karnataka','Kerala','Madhya Pradesh','Maharashtra','Manipur',
  'Meghalaya','Mizoram','Nagaland','Odisha','Punjab','Rajasthan','Sikkim','Tamil Nadu',
  'Telangana','Tripura','Uttar Pradesh','Uttarakhand','West Bengal','Andaman and Nicobar Islands',
  'Chandigarh','Dadra and Nagar Haveli and Daman and Diu','Delhi','Jammu and Kashmir','Ladakh',
  'Lakshadweep','Puducherry',
];

export type Customer = {name: string; email: string; phone: string; address: string; city: string; state: string; pincode: string};
export type OrderLine = {id: string; name: string; qty: number; price: number; image?: string};
export type PlacedOrder = {
  orderId: string;
  transactionId: string;
  createdAt: string;
  paymentStatus: 'Demo Payment Completed';
  paymentMethod: 'ORAYA Demo Checkout';
  customer: Customer;
  lines: OrderLine[];
  subtotal: number;
  gst: number;
  shipping: number;
  insurance: number;
  discount: number;
  total: number;
};

const ORDER_KEY = 'oraya:orders:v1';
const GST_RATE = 0.03; // Catalogue prices are GST-inclusive (3% jewellery GST).

export const calculateBill = (gross: number) => {
  const subtotal = Math.round(gross / (1 + GST_RATE));
  return {subtotal, gst: gross - subtotal, shipping: 0, insurance: 0, discount: 0, total: gross};
};

export const validate = (c: Customer): string | null => {
  if (c.name.trim().length < 2) return 'Please enter your full name.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(c.email.trim())) return 'Please enter a valid email address.';
  if (!/^[6-9]\d{9}$/.test(c.phone.replace(/[\s-]/g, '').replace(/^(\+91|0)/, ''))) return 'Please enter a valid 10-digit Indian mobile number.';
  if (c.address.trim().length < 8) return 'Please enter your full delivery address.';
  if (c.city.trim().length < 2) return 'Please enter your city.';
  if (!c.state) return 'Please select your state.';
  if (!/^[1-9]\d{5}$/.test(c.pincode.trim())) return 'Please enter a valid 6-digit PIN code.';
  return null;
};

const makeRef = (prefix: string) => {
  const random = typeof crypto !== 'undefined' && 'randomUUID' in crypto
    ? crypto.randomUUID().replace(/-/g, '').slice(0, 16).toUpperCase()
    : `${Date.now().toString(36).toUpperCase()}${Math.random().toString(36).slice(2, 8).toUpperCase()}`;
  return `${prefix}-${random}`;
};

const readOrders = (): Record<string, PlacedOrder> => {
  const raw = localStorage.getItem(ORDER_KEY);
  if (!raw) return {};
  const parsed = JSON.parse(raw) as unknown;
  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) throw new Error('Saved order records could not be read.');
  return parsed as Record<string, PlacedOrder>;
};

export const loadOrder = (orderId: string): PlacedOrder | null => {
  try {
    const order = readOrders()[orderId];
    if (!order || order.orderId !== orderId || order.paymentStatus !== 'Demo Payment Completed') return null;
    return order;
  } catch {
    return null;
  }
};

export type PayResult = {ok: true; order: PlacedOrder} | {ok: false; error: string};

/** Simulates a checkout locally. The receipt is only available after the complete order is saved. */
export async function pay(bag: Record<string, number>, customer: Customer): Promise<PayResult> {
  const lines = bagLines(bag);
  if (!lines.length) return {ok: false, error: 'Your bag is empty.'};
  if (lines.some(({qty, product}) => !Number.isInteger(qty) || qty < 1 || qty > 9 || !product?.id)) {
    return {ok: false, error: 'Your bag contains an invalid item or quantity.'};
  }

  await new Promise((resolve) => window.setTimeout(resolve, 1250));

  try {
    const gross = lines.reduce((sum, line) => sum + line.product.price * line.qty, 0);
    if (!Number.isFinite(gross) || gross <= 0) return {ok: false, error: 'The order total could not be calculated.'};
    const bill = calculateBill(gross);
    const orderId = makeRef('ORY');
    const transactionId = makeRef('DEMO');
    const order: PlacedOrder = {
      orderId,
      transactionId,
      createdAt: new Date().toISOString(),
      paymentStatus: 'Demo Payment Completed',
      paymentMethod: 'ORAYA Demo Checkout',
      customer: {
        ...customer,
        name: customer.name.trim(),
        email: customer.email.trim().toLowerCase(),
        phone: customer.phone.trim(),
        address: customer.address.trim(),
        city: customer.city.trim(),
        state: customer.state.trim(),
        pincode: customer.pincode.trim(),
      },
      lines: lines.map(({product, qty}) => ({
        id: product.id, name: product.name.join(' '), qty, price: product.price, image: product.image,
      })),
      ...bill,
    };
    const orders = readOrders();
    if (orders[orderId] || Object.values(orders).some((o) => o.transactionId === transactionId)) {
      return {ok: false, error: 'A duplicate order reference was detected. Please try again.'};
    }
    // Persist first. Never clear the bag or show a receipt if this write fails.
    localStorage.setItem(ORDER_KEY, JSON.stringify({...orders, [orderId]: order}));
    if (loadOrder(orderId) === null) return {ok: false, error: 'The order could not be confirmed in this browser. Your bag has been kept.'};
    bagStore.clear();
    return {ok: true, order};
  } catch {
    return {ok: false, error: 'We could not save this demo order in your browser. Check browser storage settings and try again. Your bag has been kept.'};
  }
}
