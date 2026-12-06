import {useEffect, useSyncExternalStore, type AnchorHTMLAttributes, type MouseEvent} from 'react';
import {scrollToHash, scrollToY} from './scroll';

/** A minimal History-API router: real URLs, no dependency. */

const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());
const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => {
    listeners.delete(l);
  };
};

if (typeof window !== 'undefined') {
  window.addEventListener('popstate', () => {
    emit();
    scrollToY(0);
  });
}

export const usePath = () =>
  useSyncExternalStore(
    subscribe,
    () => window.location.pathname.replace(/\/+$/, '') || '/',
    () => '/',
  );

export function navigate(to: string) {
  const [target, hash = ''] = to.split('#');
  const path = target || window.location.pathname;
  const changed = path !== window.location.pathname;
  if (changed) {
    history.pushState(null, '', path);
    emit();
    scrollToY(0);
  }
  if (hash) window.setTimeout(() => scrollToHash(`#${hash}`), changed ? 120 : 0);
  else if (!changed) scrollToY(0, false);
}

type LinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> & {to: string};

export function Link({to, onClick, children, ...rest}: LinkProps) {
  const handle = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    navigate(to);
  };
  return (
    <a href={to} onClick={handle} {...rest}>
      {children}
    </a>
  );
}

export function usePageTitle(title: string) {
  useEffect(() => {
    document.title = title ? `${title} — ORAYA` : 'ORAYA — The Deep End';
  }, [title]);
}
