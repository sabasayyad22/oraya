import {Link, usePageTitle} from '../lib/router';

export function NotFoundPage() {
  usePageTitle('Not found');
  return (
    <div className="grid min-h-[80svh] place-items-center px-5 text-center">
      <div>
        <p className="label text-paraiba">404</p>
        <h1 className="display mt-4 text-[clamp(52px,9vw,140px)]">
          Lost in the <em className="text-paraiba">deep.</em>
        </h1>
        <p className="mt-5 text-[15px] text-bone/55">That page doesn't exist — but the atelier does.</p>
        <Link to="/atelier" className="label mt-8 inline-block rounded-full bg-paraiba px-8 py-4 text-ink">
          Browse the atelier
        </Link>
      </div>
    </div>
  );
}
