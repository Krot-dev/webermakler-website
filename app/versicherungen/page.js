import PageHero from '@/components/PageHero';
import { ReliefButton } from '@/components/Relief';
import { insurances, businessInsurances, process } from '@/lib/content';
import { site } from '@/lib/site';

export const metadata = {
  title: 'Versicherungen',
  description: 'Auto, Haushalt, Krankenversicherung, Unfall, Rechtsschutz und Firmenversicherungen – unabhängig verglichen von Ihrem Versicherungsmakler in Wien.',
};

const numColor = { blue: 'var(--t-blue)', green: 'var(--t-green)', orange: 'var(--t-orange)', purple: 'var(--t-purple)' };

export default function Versicherungen() {
  return (
    <>
      <PageHero
        crumb="Versicherungen"
        title="Der richtige Schutz für jede Lebenslage."
        lead="Als unabhängiger Makler vergleiche ich alle relevanten Anbieter nach Preis und Leistung – für Privatpersonen ebenso wie für Unternehmen."
        mark="blue"
      >
        <div className="row" style={{ gap: 8 }}>
          <a href="#privat" className="btn-line" style={{ minHeight: 44, fontSize: 14 }}>Private Versicherungen</a>
          <a href="#firmen" className="btn-line" style={{ minHeight: 44, fontSize: 14 }}>Firmenversicherungen</a>
          <a href="#ablauf" className="btn-line" style={{ minHeight: 44, fontSize: 14 }}>So arbeite ich</a>
        </div>
      </PageHero>

      <section className="section" id="privat">
        <div className="container stack" style={{ gap: 40 }}>
          <div className="row" style={{ justifyContent: 'space-between', alignItems: 'flex-end', gap: 16 }}>
            <div className="stack-sm">
              <p className="eyebrow eyebrow--blue">Private Versicherungen</p>
              <h2>Für Sie, Ihre Familie und Ihr Zuhause</h2>
            </div>
            <p className="small">{insurances.length} Sparten · Vergleich aller Anbieter</p>
          </div>
          <div className="grid" style={{ '--min': '320px' }}>
            {insurances.map((i) => (
              <article key={i.title} className="card">
                <div className="card__head">
                  <h3>{i.title}</h3>
                  <span className={`card__tag${i.price ? ' card__tag--price' : ''}`}>{i.price ?? i.tag}</span>
                </div>
                <p>{i.text}</p>
                <a href="/kontakt" className="card__link">Angebot anfragen →</a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--dark on-dark" id="firmen">
        <div className="container split">
          <div className="grow-1 stack" style={{ flexBasis: 380 }}>
            <p className="eyebrow eyebrow--green">Firmenversicherungen</p>
            <h2>Sie sind Unternehmer? Gewerbliche Versicherung ist mein Spezialgebiet.</h2>
            <p style={{ color: 'var(--on-dark)' }}>Von A wie Agrar bis M wie Maschinenbruch: Ich stelle den Versicherungsschutz für Ihren Betrieb zusammen und halte ihn aktuell, wenn Ihr Unternehmen wächst.</p>
            <div><ReliefButton href="/kontakt" variant="green" shape="b">Betriebsberatung vereinbaren</ReliefButton></div>
          </div>
          <ul className="letters grow-1" style={{ flexBasis: 460 }}>
            {businessInsurances.map((b) => (
              <li key={b.letter}>
                <span className="letters__l">{b.letter}</span>
                <span><strong>{b.title}</strong><span>{b.text}</span></span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section" id="ablauf">
        <div className="container stack" style={{ gap: 40 }}>
          <div className="stack-sm" style={{ maxWidth: 640 }}>
            <p className="eyebrow eyebrow--purple">So arbeite ich</p>
            <h2>Vom ersten Gespräch bis zum Schadenfall</h2>
          </div>
          <ol className="process">
            {process.map((p, idx) => (
              <li key={p.title}>
                <span className="small" style={{ fontWeight: 600, color: numColor[p.color] }}>{String(idx + 1).padStart(2, '0')}</span>
                <strong>{p.title}</strong>
                <p>{p.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section--soft section--border section--tight">
        <div className="container row" style={{ justifyContent: 'space-between', gap: 24 }}>
          <h2 style={{ fontSize: 30, maxWidth: 640 }}>Unsicher, ob Sie richtig versichert sind? Ich sehe es mir an.</h2>
          <div className="row">
            <ReliefButton href="/kontakt" variant="blue">Beratung anfragen</ReliefButton>
            <a href={site.phoneHref} className="btn-line">{site.phone}</a>
          </div>
        </div>
      </section>
    </>
  );
}
