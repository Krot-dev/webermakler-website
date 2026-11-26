import Link from 'next/link';

export const metadata = {
  title: 'Datenschutz',
  robots: { index: false },
};

export default function Datenschutz() {
  return (
    <section className="section" style={{ paddingTop: 56 }}>
      <div className="container stack" style={{ maxWidth: 860 }}>
        <p className="breadcrumb"><Link href="/">Startseite</Link> / Datenschutz</p>
        <h1>Datenschutzerklärung</h1>
        {/* TODO: Text vom Kunden bzw. von der Rechtsberatung einfügen. */}
        <p className="placeholder" style={{ minHeight: 160 }}>[DATENSCHUTZERKLÄRUNG – Text vom Kunden bzw. von der Rechtsberatung einfügen]</p>
      </div>
    </section>
  );
}
