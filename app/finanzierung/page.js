import PageHero from '@/components/PageHero';
import { ReliefTile } from '@/components/Relief';
import { CallbackForm } from '@/components/Forms';
import { financing, financingSteps } from '@/lib/content';
import { site } from '@/lib/site';

export const metadata = {
  title: 'Finanzierung',
  description: 'Auto- und E-Bike-Leasing, Wohnbau- und Unternehmensfinanzierung: Angebote mehrerer Banken und Leasinggesellschaften im Vergleich.',
};

export default function Finanzierung() {
  return (
    <>
      <PageHero
        crumb="Finanzierung"
        title="Ihre Finanzierung, einfach und transparent."
        lead="Ich finde die passende Lösung für Ihre Pläne – mit Angeboten aus einer Auswahl von Banken und Leasinggesellschaften."
        mark="green"
      />

      <section className="section">
        <div className="container stack" style={{ gap: 40 }}>
          <div className="stack-sm" style={{ maxWidth: 680 }}>
            <p className="eyebrow eyebrow--green">Maßgeschneiderte Finanzierungslösungen</p>
            <h2>Wofür ich Finanzierungen vermittle</h2>
          </div>
          <div className="grid">
            {financing.map((f) => (
              <article key={f.title} className="card card--b" style={{ minHeight: 230 }}>
                <ReliefTile variant="green" shape="b" aria-hidden="true" style={{ width: 48 }} />
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--dark">
        <div className="container stack" style={{ gap: 40 }}>
          <h2 style={{ maxWidth: 640 }}>In drei Schritten zum passenden Angebot</h2>
          <ol className="steps">
            {financingSteps.map((s, i) => (
              <li key={s.title}>
                <span className="steps__num" style={{ color: 'var(--c-green)' }}>{i + 1}</span>
                <strong>{s.title}</strong>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section section--soft">
        <div className="container split">
          <div className="grow-1 stack">
            <p className="eyebrow eyebrow--green">Persönliche Beratung</p>
            <h2>Am schnellsten geht es telefonisch.</h2>
            <a href={site.phoneHref} style={{ fontSize: 32, fontWeight: 600, textDecoration: 'none', letterSpacing: '-0.01em' }}>{site.phone}</a>
            <span className="small">Täglich von 9 bis 20 Uhr erreichbar</span>
          </div>
          <div className="grow-2" style={{ flexBasis: 460 }}>
            <CallbackForm />
          </div>
        </div>
      </section>
    </>
  );
}
