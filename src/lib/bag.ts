import {useSyncExternalStore} from 'react';
import {LIMITS, findProduct} from '../../shared/catalog';

/** Shopping bag: product id → quantity. Persisted so a refresh never empties it. */

type Bag = Record<string, number>;

const KEY = 'naiade:bag:v1';

function load(): Bag {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) ?? '{}') as Record<string, unknown>;
    const out: Bag = {};
    for (const [id, q] of Object.entries(raw)) {
      if (findProduct(id) && typeof q === 'number' && q > 0) out[id] = Math.min(LIMITS.maxQtyPerLine, Math.floor(q));
    }
    return out;
  } catch {
    return {};
  }
}

let bag: Bag = load();
let open = false;
let flash: {id: string; at: number} | null = null;
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());

const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => {
    listeners.delete(l);
  };
};

const commit = (next: Bag) => {
  bag = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(bag));
  } catch {
    // Private mode: the bag still works for this visit.
  }
  emit();
};

export const bagStore = {
  add(id: string, qty = 1) {
    commit({...bag, [id]: Math.min(LIMITS.maxQtyPerLine, (bag[id] ?? 0) + qty)});
  },
  set(id: string, qty: number) {
    const next = {...bag};
    if (qty <= 0) delete next[id];
    else next[id] = Math.min(LIMITS.maxQtyPerLine, qty);
    commit(next);
  },
  clear() {
    commit({});
  },
  setOpen(v: boolean) {
    open = v;
    emit();
  },
  /** Announce the last add, for the toast and the bag-count bump. */
  flash(id: string) {
    flash = {id, at: Date.now()};
    emit();
  },
};

export const useBag = () => useSyncExternalStore(subscribe, () => bag);
export const useBagOpen = () => useSyncExternalStore(subscribe, () => open);
export const useFlash = () => useSyncExternalStore(subscribe, () => flash);
export const bagCount = (b: Bag) => Object.values(b).reduce((a, n) => a + n, 0);

export const bagLines = (b: Bag) =>
  Object.entries(b)
    .map(([id, qty]) => ({product: findProduct(id)!, qty}))
    .filter((l) => l.product);

export const bagTotal = (b: Bag) => bagLines(b).reduce((a, l) => a + l.product.price * l.qty, 0);
