import Link from 'next/link';
import { ReliefButton } from '@/components/Relief';
import { posts } from '@/lib/content';

const post = posts.find((p) => p.slug === 'zahnzusatzversicherung-einzelprodukt');
const others = posts.filter((p) => p.slug !== post.slug);
const textColor = { purple: 'var(--t-purple)', orange: 'var(--t-orange)', blue: 'var(--t-blue)' };

export const metadata = {
  title: post.title,
  description: 'Die Zahnzusatzversicherung gibt es ab 18 € im Monat auch als Einzelprodukt – ohne teures Wahlarzt-Paket. Was versichert ist.',
  openGraph: { type: 'article', publishedTime: post.date },
};

export default function Artikel() {
  return (
    <>
      <section className="section--border" style={{ borderBottom: '1px solid var(--line)' }}>
        <div className="container stack" style={{ maxWidth: 960, paddingTop: 56, paddingBottom: 56, gap: 24 }}>
          <p className="breadcrumb"><Link href="/">Startseite</Link> / <Link href="/ratgeber">Ratgeber</Link> / {post.category}</p>
          <p className="row" style={{ gap: '12px 20px', fontSize: 14 }}>
            <span className="row" style={{ gap: 8, fontWeight: 600, color: 'var(--t-blue)' }}><span className="marker marker--blue" aria-hidden="true" />{post.category}</span>
            <span className="small">16. September 2023 · 2 Min. Lesezeit</span>
          </p>
          <h1>{post.title}</h1>
          <p className="lead" style={{ fontSize: 21, lineHeight: 1.5, maxWidth: 'none' }}>{post.lead}</p>
          <p className="row" style={{ gap: 14 }}>
            <span aria-hidden="true" style={{ width: 44, height: 44, borderRadius: '16px 4px 16px 4px', background: 'var(--panel)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontWeight: 600, fontSize: 15 }}>RW</span>
            <span><strong style={{ display: 'block', fontSize: 15 }}>Rainer Weber</strong><span className="small" style={{ fontSize: 13 }}>Versicherungsmakler, Wien</span></span>
          </p>
        </div>
      </section>

      <section style={{ paddingTop: 64, paddingBottom: 88 }}>
        <div className="container split">
          <article className="article grow-2">
            <p>Lange Zeit war die Zahnzusatzversicherung nur als Teil einer umfassenden Zusatzversicherung für den Wahlarzt und/oder den Spitalsaufenthalt erhältlich – teuer und für viele unnötig.</p>
            <p>Das hat nun ein Ende: Bei mir können Sie die Zahnzusatzversicherung ab 18 € im Monat auch als Einzelprodukt abschließen.</p>
            <h2>Was ist versichert?</h2>
            <p>Ersetzt werden medizinisch notwendige Zahnersatzmaßnahmen im Rahmen der vereinbarten Versicherungssumme, zum Beispiel:</p>
            <ul className="tiles-list">
              <li>Kronen</li><li>Brücken</li><li>Prothesen</li><li>Implantate</li>
            </ul>
            <aside className="cta-box" style={{ marginTop: 16 }}>
              <span><strong>Interesse an einer Zahnzusatzversicherung?</strong><p>Ich berechne Ihnen gerne ein Angebot.</p></span>
              <ReliefButton href="/kontakt" variant="blue">Angebot anfragen</ReliefButton>
            </aside>
          </article>
          <aside className="grow-1 stack" style={{ gap: 32, flexBasis: 300 }}>
            <div className="stack-sm" style={{ background: 'var(--soft)', borderRadius: 'var(--radius-a)', padding: 28, gap: 14 }}>
              <p className="small" style={{ fontSize: 13 }}>Auf einen Blick</p>
              <dl className="dl" style={{ borderTop: 0 }}>
                <div><dt>Abschluss</dt><dd>Einzeln möglich</dd></div>
                <div><dt>Prämie</dt><dd>ab 18 € / Monat</dd></div>
                <div style={{ borderBottom: 0 }}><dt>Leistung</dt><dd>Zahnersatz bis zur Versicherungssumme</dd></div>
              </dl>
            </div>
            <div className="stack-sm" style={{ gap: 4 }}>
              <p className="small" style={{ fontSize: 13, marginBottom: 8 }}>Weitere Beiträge</p>
              {others.map((o) => (
                <div key={o.slug} style={{ padding: '18px 0', borderTop: '1px solid var(--line)', display: 'flex', flexDirection: 'column', gap: 6 }}>
                  <span style={{ fontSize: 13, fontWeight: 600, color: textColor[o.color] }}>{o.category}</span>
                  <strong style={{ fontWeight: 600, fontSize: 17, lineHeight: 1.35 }}>{o.title}</strong>
                </div>
              ))}
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
