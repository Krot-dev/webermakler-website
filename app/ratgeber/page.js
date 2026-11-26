import Link from 'next/link';
import PageHero from '@/components/PageHero';
import { posts } from '@/lib/content';

export const metadata = {
  title: 'Ratgeber',
  description: 'Verständliche Antworten auf Versicherungsfragen – von der Zahnzusatzversicherung bis zur Bonusstufe in der KFZ-Versicherung.',
};

const accent = {
  blue: { '--accent': 'var(--c-blue)', '--accent-text': 'var(--t-blue)' },
  purple: { '--accent': 'var(--c-purple)', '--accent-text': 'var(--t-purple)' },
  orange: { '--accent': 'var(--c-orange)', '--accent-text': 'var(--t-orange)' },
};

const fmt = (d) => new Date(d).toLocaleDateString('de-AT', { day: 'numeric', month: 'long', year: 'numeric' });

export default function Ratgeber() {
  return (
    <>
      <PageHero crumb="Ratgeber" title="Ratgeber" lead="Verständliche Antworten auf Versicherungsfragen." />
      <section className="section">
        <div className="container grid" style={{ '--min': '280px', gap: 32 }}>
          {posts.map((p) => {
            const inner = (
              <>
                <span className="teaser__cat">{p.category} · {fmt(p.date)}</span>
                <strong>{p.title}</strong>
                <p>{p.excerpt}</p>
                {p.hasPage ? <span className="teaser__more">Weiterlesen →</span> : <span className="small">Beitrag folgt</span>}
              </>
            );
            return p.hasPage ? (
              <Link key={p.slug} href={`/ratgeber/${p.slug}`} className="teaser" style={accent[p.color]}>{inner}</Link>
            ) : (
              <div key={p.slug} className="teaser" style={accent[p.color]}>{inner}</div>
            );
          })}
        </div>
      </section>
    </>
  );
}
