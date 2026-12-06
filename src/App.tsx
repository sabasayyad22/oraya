import {useCallback, useEffect, useState} from 'react';
import {startScroll} from './lib/scroll';
import {usePath} from './lib/router';
import {useReducedMotion} from './hooks/useReducedMotion';
import {Nav} from './components/Nav';
import {Stage} from './components/Stage';
import {Closing} from './components/Closing';
import {Footer} from './components/Footer';
import {BagDrawer} from './components/BagDrawer';
import {Preloader} from './components/Preloader';
import {AtelierPage} from './pages/AtelierPage';
import {ArchivesPage} from './pages/ArchivesPage';
import {ProductPage} from './pages/ProductPage';
import {CheckoutPage} from './pages/CheckoutPage';
import {OrderPage} from './pages/OrderPage';
import {PolicyPage} from './pages/PolicyPage';
import {NotFoundPage} from './pages/NotFoundPage';

function Home({onProgress}: {onProgress: (p: number) => void}) {
  return (
    <>
      <Stage onProgress={onProgress} />
      <Closing />
    </>
  );
}

export default function App() {
  const reduced = useReducedMotion();
  const path = usePath();
  const [progress, setProgress] = useState(0);
  const onProgress = useCallback((p: number) => setProgress((cur) => Math.max(cur, p)), []);
  // The film preloader only makes sense when the visit begins on the home page.
  const [startedHome] = useState(() => window.location.pathname === '/');

  useEffect(() => startScroll(reduced), [reduced]);

  let page;
  if (path === '/') page = <Home onProgress={onProgress} />;
  else if (path === '/atelier') page = <AtelierPage />;
  else if (path === '/archives') page = <ArchivesPage />;
  else if (path.startsWith('/product/')) page = <ProductPage id={decodeURIComponent(path.slice('/product/'.length))} />;
  else if (path === '/checkout') page = <CheckoutPage />;
  else if (path.startsWith('/order/')) page = <OrderPage id={decodeURIComponent(path.slice('/order/'.length))} />;
  else if (path.startsWith('/policy/')) page = <PolicyPage slug={path.slice('/policy/'.length)} />;
  else page = <NotFoundPage />;

  return (
    <div id="top">
      {startedHome && <Preloader progress={progress} />}
      <Nav />
      <main>{page}</main>
      <Footer />
      <BagDrawer />
      <div className="grain" aria-hidden />
    </div>
  );
}
