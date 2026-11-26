import '@fontsource-variable/dm-sans';
import './relief.css';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { site } from '@/lib/site';

export const metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: 'Rainer Weber – Versicherungsmakler in Wien',
    template: '%s | Rainer Weber Versicherungsmakler',
  },
  description:
    'Unabhängiger, staatlich geprüfter Versicherungsmakler in Wien: Vergleich aller Versicherer, Finanzierungen und persönliche Hilfe im Schadenfall.',
  openGraph: {
    type: 'website',
    locale: 'de_AT',
    siteName: 'Rainer Weber Versicherungsmakler',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'InsuranceAgency',
  name: 'Rainer Weber – Versicherungsmakler',
  url: site.url,
  telephone: '+43 699 17292654',
  email: site.email,
  image: `${site.url}/rainer-weber.jpg`,
  logo: `${site.url}/logo.png`,
  address: {
    '@type': 'PostalAddress',
    streetAddress: site.street,
    postalCode: '1060',
    addressLocality: 'Wien',
    addressCountry: 'AT',
  },
  openingHours: 'Mo-Su 09:00-20:00',
};

export default function RootLayout({ children }) {
  return (
    <html lang="de">
      <body>
        <Header />
        <main id="inhalt">{children}</main>
        <Footer />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
