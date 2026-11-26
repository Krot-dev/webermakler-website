import Image from 'next/image';
import Link from 'next/link';
import { ReliefButton } from '@/components/Relief';
import { specialties, testimonials } from '@/lib/content';
import { site } from '@/lib/site';

export const metadata = {
  title: 'Über mich',
  description: 'Rainer Weber – staatlich geprüfter, unabhängiger Versicherungsmakler in Wien. Spezialgebiete: private Krankenversicherung, gewerbliche Versicherung, englischsprachige Kunden.',
};

const top = { blue: 'var(--c-blue)', green: 'var(--c-green)', purple: 'var(--c-purple)' };
const linkColor = { blue: 'var(--t-blue)', green: 'var(--t-green)', purple: 'var(--t-purple)' };

export default function UeberMich() {
  return (
    <>
      <section className="page-hero">
        <div className="container" style={{ alignItems: 'flex-end', paddingBottom: 0 }}>
          <div className="page-hero__text" style={{ paddingBottom: 72 }}>
            <p className="breadcrumb"><Link href="/">Startseite</Link> / Über mich</p>
            <h1>Rainer Weber</h1>
            <p className="lead" style={{ fontSize: 22, lineHeight: 1.4 }}>Ihr verlässlicher Partner für Versicherungen und Finanzen.</p>
            <dl className="facts" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))' }}>
              <div><dt>Ausbildung</dt><dd>BWL, Universität Innsbruck</dd></div>
              <div><dt>Berufsbezeichnung</dt><dd>Versicherungsmakler</dd></div>
              <div><dt>Sprachen</dt><dd>Deutsch, Englisch</dd></div>
            </dl>
          </div>
          <div style={{ flex: '1 1 420px', minWidth: 0, alignSelf: 'flex-end' }}>
            <Image src="/rainer-weber.jpg" alt="Rainer Weber am Schreibtisch" width={860} height={695} priority sizes="(max-width: 900px) 100vw, 560px" style={{ borderRadius: '72px 14px 0 0' }} />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <div className="grow-1" style={{ flexBasis: 300 }}>
            <p className="eyebrow eyebrow--purple">Werdegang</p>
          </div>
          <div className="grow-2 stack" style={{ fontSize: 19, lineHeight: 1.65, color: 'var(--text-strong)' }}>
            <p>Nach meinem Studium der Betriebswirtschaftslehre an der Universität Innsbruck konnte ich langjährige und vielfältige Erfahrungen in der Versicherungsbranche im In- und Ausland sammeln.</p>
            <p>Heute arbeite ich als staatlich geprüfter, unabhängiger Versicherungsmakler in Wien – in Kooperation mit der der-finanzberater GmbH und als wefox-Partner. Das heißt für Sie: Ich bin an keinen Versicherer gebunden und vergleiche frei.</p>
            <p>Ich freue mich darauf, von Ihnen zu hören und die beste Lösung für Sie zu finden.</p>
          </div>
        </div>
      </section>

      <section className="section section--border">
        <div className="container stack" style={{ gap: 40 }}>
          <h2>Meine Spezialgebiete</h2>
          <div className="grid" style={{ '--min': '280px' }}>
            {specialties.map((s) => (
              <div key={s.title} className="stack-sm" style={{ borderTop: `3px solid ${top[s.color]}`, background: 'var(--soft)', padding: 28, gap: 10 }}>
                <strong style={{ fontSize: 20, fontWeight: 600 }}>{s.title}</strong>
                <span className="body" style={{ fontSize: 15 }}>{s.text}</span>
                <Link href={s.href} className="link-strong" style={{ fontSize: 14, color: linkColor[s.color], marginTop: 6 }}>{s.link} →</Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--dark">
        <div className="container stack" style={{ gap: 40 }}>
          <h2>Das sagen meine Kunden</h2>
          <div className="quotes">
            {testimonials.map((t) => (
              <figure key={t.name}>
                <blockquote>„{t.quote}“</blockquote>
                <figcaption>{t.name}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="section--soft section--border section--tight">
        <div className="container row" style={{ justifyContent: 'space-between', gap: 24 }}>
          <h2 style={{ fontSize: 30 }}>Lernen wir uns kennen.</h2>
          <div className="row">
            <ReliefButton href="/kontakt" variant="purple">Termin vereinbaren</ReliefButton>
            <a href={site.phoneHref} className="btn-line">{site.phone}</a>
          </div>
        </div>
      </section>
    </>
  );
}
