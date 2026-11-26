import Link from 'next/link';
import { site } from '@/lib/site';

export const metadata = {
  title: 'Impressum',
  robots: { index: true, follow: true },
};

const rows = [
  ['Name', site.name],
  ['Anschrift', `${site.street}, ${site.city}`],
  ['Telefon', site.phone],
  ['E-Mail', site.email],
  ['Unternehmensgegenstand', 'Versicherungsmakler'],
  ['Berufsbezeichnung', 'Versicherungsmakler'],
  ['GISA-Zahl', site.gisa],
  ['Gewerbebehörde', site.authority],
  ['In Kooperation mit', '„der-finanzberater GmbH“ / wefox-Partner'],
  ['Informationspflicht gemäß', '§ 5 E-Commerce-Gesetz · § 14 Firmenbuchgesetz · § 63 Gewerbeordnung · Offenlegungspflicht nach § 25 Mediengesetz'],
];

export default function Impressum() {
  return (
    <section className="section" style={{ paddingTop: 56 }}>
      <div className="container stack" style={{ gap: 48 }}>
        <div className="stack-sm" style={{ gap: 16 }}>
          <p className="breadcrumb"><Link href="/">Startseite</Link> / Impressum</p>
          <h1>Impressum</h1>
          <p className="lead">Informationen und Offenlegung</p>
        </div>
        <dl className="dl dl--table" style={{ maxWidth: 860 }}>
          {rows.map(([k, v]) => (
            <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
          ))}
        </dl>
      </div>
    </section>
  );
}
