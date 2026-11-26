import Image from 'next/image';
import Link from 'next/link';
import { site } from '@/lib/site';
import { services, insurances, testimonials, posts } from '@/lib/content';
import { ReliefButton, ReliefGrid, ReliefTile } from '@/components/Relief';
import Icon from '@/components/Icon';
import { ContactForm } from '@/components/Forms';

export const metadata = {
  title: { absolute: 'Rainer Weber – Versicherungsmakler in Wien' },
};

const accent = {
  blue: { '--accent': 'var(--c-blue)', '--accent-text': 'var(--t-blue)' },
  purple: { '--accent': 'var(--c-purple)', '--accent-text': 'var(--t-purple)' },
  orange: { '--accent': 'var(--c-orange)', '--accent-text': 'var(--t-orange)' },
};

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="hero">
        <div className="container">
          <div className="hero__text">
            <p className="eyebrow eyebrow--blue">Unabhängiger Versicherungsmakler in Wien</p>
            <h1>Ich mache Ihre Versicherungs&shy;polizze verständlich.</h1>
            <p className="lead">
              Ich vergleiche die Angebote aller relevanten Versicherer, erkläre Ihnen Klausel für Klausel, was Sie
              unterschreiben – und bin da, wenn ein Schaden passiert.
            </p>
            <div className="row">
              <ReliefButton href="/kontakt" variant="purple" size="lg">Kostenlose Beratung anfragen</ReliefButton>
              <ReliefButton href="/schaden-melden" variant="orange" shape="b" size="lg">Schaden melden</ReliefButton>
            </div>
            <dl className="facts">
              <div><dt>Vergleich</dt><dd>Alle Versicherer</dd></div>
              <div><dt>Erreichbar</dt><dd>{site.hours}</dd></div>
              <div><dt>Betreuung</dt><dd>Deutsch &amp; Englisch</dd></div>
            </dl>
          </div>
          <figure className="hero__figure">
            <div className="hero__photo">
              <Image src="/rainer-weber.jpg" alt="Rainer Weber am Schreibtisch" width={860} height={695} priority sizes="(max-width: 900px) 100vw, 560px" />
            </div>
            <figcaption className="hero__badge">
              <Image src="/logo.png" alt="" width={28} height={28} />
              <span><strong>{site.name}</strong><span>{site.title}</span></span>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Leistungen – ReliefGrid */}
      <section className="section section--soft" aria-labelledby="leistungen">
        <div className="container split split--center">
          <div className="grow-1 stack">
            <p className="eyebrow">Leistungen</p>
            <h2 id="leistungen">Wobei kann ich Ihnen helfen?</h2>
            <p className="body">Vier Bereiche, ein Ansprechpartner. Wählen Sie Ihr Anliegen – ich kümmere mich um den Rest.</p>
          </div>
          <ReliefGrid style={{ flex: '0 1 600px', minWidth: 0 }}>
            {services.map((s) => (
              <ReliefTile key={s.title} variant={s.color} href={s.href} title={s.title} icon={<Icon name={s.icon} />}>{s.text}</ReliefTile>
            ))}
          </ReliefGrid>
        </div>
      </section>

      {/* Versicherungen */}
      <section className="section">
        <div className="container split">
          <div className="grow-1 stack">
            <p className="eyebrow eyebrow--blue">Private Versicherungen</p>
            <h2>Der richtige Schutz für jede Lebenslage.</h2>
            <p className="body">Als Makler arbeite ich für Sie, nicht für eine Versicherung. Ich vergleiche Preis und Leistung und empfehle nur, was Sie wirklich brauchen.</p>
            <Link href="/versicherungen" className="link-strong">Alle Versicherungen ansehen</Link>
          </div>
          <ul className="rows grow-2">
            {insurances.map((i) => (
              <li key={i.title}>
                <Link href="/versicherungen"><strong>{i.title}</strong><span>{i.short}</span><span aria-hidden="true">→</span></Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Finanzierung */}
      <section className="section section--soft section--border">
        <div className="container split">
          <div className="grow-1 stack">
            <p className="eyebrow eyebrow--green">Finanzierung</p>
            <h2>Ihre Finanzierung, einfach und transparent.</h2>
            <p className="body">Ich hole Angebote einer Auswahl von Banken und Leasinggesellschaften ein und stelle Ihnen das passende zusammen – verständlich aufbereitet, ohne Kleingedrucktes-Überraschungen.</p>
            <div className="row">
              <ReliefButton href={site.phoneHref} variant="green" shape="b">{site.phone} anrufen</ReliefButton>
              <span className="small">Täglich von 9 bis 20 Uhr</span>
            </div>
          </div>
          <div className="grid grow-1" style={{ '--min': '200px', gap: 16 }}>
            {['Auto- & E-Bike-Leasing', 'Wohnraum', 'Unternehmen', 'Einrichtung'].map((t) => (
              <Link key={t} href="/finanzierung" className="card card--b" style={{ textDecoration: 'none', padding: 24 }}>
                <ReliefTile variant="green" shape="b" aria-hidden="true" style={{ width: 40 }} />
                <strong style={{ fontSize: 18 }}>{t}</strong>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Schaden */}
      <section className="section section--dark on-dark">
        <div className="container stack" style={{ gap: 48 }}>
          <div className="split split--center" style={{ justifyContent: 'space-between', gap: 24 }}>
            <div className="stack-sm" style={{ maxWidth: 620 }}>
              <p className="eyebrow eyebrow--orange">Schaden melden</p>
              <h2>Ein Schaden ist passiert? In drei Schritten erledigt.</h2>
            </div>
            <ReliefButton href="/schaden-melden" variant="orange" shape="b">Zur Schadenmeldung</ReliefButton>
          </div>
          <ol className="steps">
            <li><span className="steps__num" style={{ color: 'var(--c-orange)' }}>1</span><strong>Formular herunterladen</strong><p>Unfallbericht oder Schadenmeldung als PDF – oder direkt online melden.</p></li>
            <li><span className="steps__num" style={{ color: 'var(--c-orange)' }}>2</span><strong>Ausfüllen</strong><p>Möglichst vollständig, mit Datum, Ort und Beteiligten. Fotos vom Schaden helfen bei der Abwicklung.</p></li>
            <li><span className="steps__num" style={{ color: 'var(--c-orange)' }}>3</span><strong>Per E-Mail senden</strong><p>Direkt an mich – ich übernehme die Kommunikation mit der Versicherung.</p><a href={`mailto:${site.email}`} className="link-strong">{site.email}</a></li>
          </ol>
        </div>
      </section>

      {/* Über mich + Stimmen */}
      <section className="section">
        <div className="container split">
          <div className="grow-1 stack" style={{ flexBasis: 460 }}>
            <p className="eyebrow eyebrow--purple">Über mich</p>
            <h2>Ihr verlässlicher Partner für Versicherungen und Finanzen.</h2>
            <p className="body">Nach meinem Studium der Betriebswirtschaftslehre an der Universität Innsbruck habe ich langjährige Erfahrung in der Versicherungsbranche im In- und Ausland gesammelt. Heute betreue ich meine Kundinnen und Kunden als unabhängiger Makler in Wien.</p>
            <ul className="list-lines">
              <li><span className="marker marker--blue" />Private Krankenversicherung</li>
              <li><span className="marker marker--green" />Gewerbliche Versicherung</li>
              <li><span className="marker marker--purple" />Betreuung englischsprachiger Kundinnen und Kunden</li>
            </ul>
            <Link href="/ueber-mich" className="link-strong">Mehr über mich</Link>
          </div>
          <div className="grow-1 stack" style={{ gap: 16 }}>
            <p className="small">Das sagen meine Kunden</p>
            {testimonials.map((t) => (
              <figure key={t.name} className="quote-soft">
                <blockquote>„{t.quote}“</blockquote>
                <figcaption>{t.name}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Ratgeber */}
      <section className="section section--border">
        <div className="container stack" style={{ gap: 40 }}>
          <div className="row" style={{ justifyContent: 'space-between', alignItems: 'flex-end' }}>
            <h2>Ratgeber</h2>
            <Link href="/ratgeber" className="link-strong">Alle Beiträge</Link>
          </div>
          <div className="grid" style={{ '--min': '280px', gap: 32 }}>
            {posts.map((p) => {
              const inner = (
                <>
                  <span className="teaser__cat">{p.category}</span>
                  <strong>{p.title}</strong>
                  <p>{p.excerpt}</p>
                  {p.hasPage && <span className="teaser__more">Weiterlesen →</span>}
                </>
              );
              return p.hasPage ? (
                <Link key={p.slug} href={`/ratgeber/${p.slug}`} className="teaser" style={accent[p.color]}>{inner}</Link>
              ) : (
                <div key={p.slug} className="teaser" style={accent[p.color]}>{inner}</div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Kontakt */}
      <section className="section section--soft section--border" id="kontakt">
        <div className="container split">
          <div className="grow-1 stack">
            <p className="eyebrow eyebrow--blue">Kontakt</p>
            <h2>Sprechen wir über Ihre Situation.</h2>
            <p className="body">Unverbindlich und kostenlos.</p>
            <dl className="dl">
              <div><dt>Telefon</dt><dd><a href={site.phoneHref}>{site.phone}</a></dd></div>
              <div><dt>E-Mail</dt><dd><a href={`mailto:${site.email}`}>{site.email}</a></dd></div>
              <div><dt>Büro</dt><dd>{site.street}, {site.city}</dd></div>
              <div><dt>Erreichbar</dt><dd>{site.hours}</dd></div>
            </dl>
          </div>
          <div className="grow-2" style={{ flexBasis: 480 }}>
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
