import {Link, usePageTitle} from '../lib/router';
import {findPolicy, policies} from '../policies';
import {NotFoundPage} from './NotFoundPage';

export function PolicyPage({slug}: {slug: string}) {
  const policy = findPolicy(slug);
  usePageTitle(policy?.title ?? 'Not found');
  if (!policy) return <NotFoundPage />;

  return (
    <div className="mx-auto max-w-[1100px] px-5 pt-[clamp(110px,16vh,170px)] pb-28 md:px-10">
      <p className="label text-paraiba">Updated {policy.updated}</p>
      <h1 className="display mt-4 text-[clamp(48px,8vw,120px)]">{policy.title}</h1>

      <div className="mt-14 grid gap-12 md:grid-cols-12">
        <div className="space-y-10 md:col-span-8">
          {policy.sections.map((s) => (
            <section key={s.h}>
              <h2 className="display text-[30px]">{s.h}</h2>
              <div className="mt-3 space-y-3 text-[15px] leading-[1.7] text-bone/65">
                {s.p.map((t, i) => (
                  <p key={i}>{t}</p>
                ))}
              </div>
            </section>
          ))}
        </div>
        <aside className="md:col-span-4">
          <p className="label text-bone/40">More</p>
          <ul className="mt-4 space-y-2.5 text-[14px]">
            {policies
              .filter((p) => p.slug !== policy.slug)
              .map((p) => (
                <li key={p.slug}>
                  <Link to={`/policy/${p.slug}`} className="text-bone/70 hover:text-paraiba">
                    {p.title}
                  </Link>
                </li>
              ))}
          </ul>
        </aside>
      </div>
    </div>
  );
}
