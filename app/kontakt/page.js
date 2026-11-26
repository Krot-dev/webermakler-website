import Link from 'next/link';
import { ContactForm } from '@/components/Forms';
import { site } from '@/lib/site';

export const metadata = {
  title: 'Kontakt',
  description: 'Unverbindliche Beratung zu Versicherungen und Finanzierungen in Wien – telefonisch täglich von 9 bis 20 Uhr oder per Formular.',
};

export default function Kontakt() {
  return (
    <section className="section section--soft" style={{ paddingTop: 56 }}>
      <div className="container stack" style={{ gap: 48 }}>
        <div className="stack" style={{ maxWidth: 720 }}>
          <p className="breadcrumb"><Link href="/">Startseite</Link> / Kontakt</p>
          <h1>Kontaktieren Sie mich.</h1>
          <p className="lead">Ob neue Versicherung, Finanzierung oder eine Frage zu Ihrem Vertrag – schreiben Sie mir oder rufen Sie an. Die Beratung ist unverbindlich.</p>
        </div>
        <div className="split">
          <div className="grow-2" style={{ flexBasis: 520 }}>
            <ContactForm withChoices button="Jetzt unverbindlich anfragen" />
          </div>
          <div className="grow-1 stack" style={{ flexBasis: 320 }}>
            <div className="panel-dark" style={{ borderRadius: 'var(--radius-a)', gap: 18 }}>
              <strong style={{ fontSize: 20 }}>{site.name}</strong>
              <div><span className="small" style={{ color: 'var(--on-dark)', fontSize: 13 }}>Telefon</span><br /><a href={site.phoneHref} style={{ color: 'var(--white)', fontSize: 22, fontWeight: 600, textDecoration: 'none' }}>{site.phone}</a><br /><span style={{ color: 'var(--on-dark)', fontSize: 14 }}>{site.hours}</span></div>
              <div><span className="small" style={{ color: 'var(--on-dark)', fontSize: 13 }}>E-Mail</span><br /><a href={`mailto:${site.email}`} style={{ color: 'var(--white)', fontWeight: 600 }}>{site.email}</a></div>
              <div><span className="small" style={{ color: 'var(--on-dark)', fontSize: 13 }}>Büro</span><br /><strong>{site.street}<br />{site.city}</strong></div>
            </div>
            <a
              className="placeholder"
              href="https://www.openstreetmap.org/search?query=Webgasse%2043%2C%201060%20Wien"
              target="_blank"
              rel="noopener noreferrer"
            >
              Webgasse 43, 1060 Wien – Karte öffnen ↗
            </a>
            <Link href="/schaden-melden" className="download">
              <span className="row" style={{ gap: 12 }}><span className="marker marker--orange" aria-hidden="true" /><span><strong>Schaden melden?</strong><span>Formulare und Online-Meldung</span></span></span>
              <em aria-hidden="true">→</em>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
