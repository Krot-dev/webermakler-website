// Inhalte der Website – als Daten gepflegt, damit später ein CMS andocken kann.

export const services = [
  { href: '/versicherungen', color: 'blue', shape: 'a', icon: 'shield', title: 'Versichern', text: 'Auto, Haushalt, Gesundheit' },
  { href: '/finanzierung', color: 'green', shape: 'b', icon: 'euro', title: 'Finanzieren', text: 'Leasing, Wohnraum, Betrieb' },
  { href: '/schaden-melden', color: 'orange', shape: 'b', icon: 'alert', title: 'Schaden melden', text: 'In drei Schritten erledigt' },
  { href: '/kontakt', color: 'purple', shape: 'a', icon: 'sprout', title: 'Vorsorgen', text: 'Alter und Unfall absichern' },
];

export const insurances = [
  { title: 'Autoversicherung', tag: 'KFZ', short: 'Vergleich aller Anbieter. Noch nicht in Bonusstufe 0? Fragen Sie nach.', text: 'Ich vergleiche alle Autoversicherungen nach dem besten Preis-Leistungs-Verhältnis. Sie haben noch nicht Bonusstufe 0? Dann fragen Sie mich.' },
  { title: 'Haushaltsversicherung', short: 'Inklusive privater Haftpflicht. Sind Sie richtig versichert?', tag: 'Wohnen', text: 'Zur Haushaltsversicherung gehört auch die private Haftpflicht. Sind Sie richtig versichert?' },
  { title: 'Private Krankenversicherung', tag: 'Spezialgebiet', short: 'Sonderklasse, Wahlarzt oder Kombination. Zahnzusatz auch einzeln.', text: 'Sonderklasse, Wunscharzt oder eine Kombination. Zahnzusatzversicherungen gibt es auch als Einzelprodukt – ab 18 € im Monat.' },
  { title: 'Private Unfallversicherung', tag: 'Freizeit', short: '75 % der Unfälle passieren in der Freizeit – dort greift die gesetzliche Versicherung nicht.', text: '75 % der Unfälle passieren in der Freizeit. Gesetzlich sind Sie nur bei der Arbeit und auf dem Arbeitsweg versichert.' },
  { title: 'Rechtsschutzversicherung', price: 'ab 5 € / Monat', short: 'Übernimmt Anwalts- und Gerichtskosten. Ab 5 € im Monat.', text: 'Übernimmt teure Anwalts- und Gerichtskosten – ein Muss für alle, die ein Fahrzeug lenken.' },
  { title: 'Haustierversicherung', tag: 'Hund · Katze · Pferd', short: 'Hundehaftpflicht und Krankenversicherung für Hund, Katze und Pferd.', text: 'Ob verpflichtende Hundehaftpflicht oder Krankenversicherung für Ihren Vierbeiner – ich kenne die besten Anbieter.' },
  { title: 'Reiseversicherung', price: '29 € / Jahr', short: 'Weltweit versichert um 29 € im Jahr.', text: 'Egal wohin Sie reisen: für 29 € im Jahr sind Sie weltweit versichert.' },
  { title: 'Fahrradversicherung', price: 'ab 3 € / Monat', short: 'E-Bike, Lastenrad oder klassisch – weltweit, ab 3 € im Monat.', text: 'Weltweiter Schutz für E-Bike, Lastenrad oder klassisches Fahrrad.' },
  { title: 'Altersvorsorge', tag: 'Vorsorge', short: 'Private Pensionsvorsorge, abgestimmt auf Einkommen und Ziele.', text: 'Altersvorsorge heißt nicht nur Versicherung. Auch andere Produkte können sinnvoll sein – ich finde die passende Mischung.' },
];

export const businessInsurances = [
  { letter: 'A', title: 'Agrarversicherung', text: 'Für landwirtschaftliche Betriebe' },
  { letter: 'B', title: 'Betriebshaftpflicht', text: 'Schutz bei Schäden an Dritten' },
  { letter: 'I', title: 'Inhaltsversicherung', text: 'Einrichtung, Waren und Geräte' },
  { letter: 'M', title: 'Maschinenbruchversicherung', text: 'Wenn Maschinen und Anlagen ausfallen' },
];

export const process = [
  { color: 'blue', title: 'Bestand prüfen', text: 'Ich sehe mir gemeinsam mit Ihnen Ihre bestehenden Polizzen an – Lücken und Doppelversicherungen inklusive.' },
  { color: 'green', title: 'Vergleichen', text: 'Ich hole Angebote der passenden Versicherer ein und erkläre die Unterschiede verständlich.' },
  { color: 'orange', title: 'Abschließen', text: 'Sie entscheiden. Ich kümmere mich um Antrag, Kündigung alter Verträge und Unterlagen.' },
  { color: 'purple', title: 'Betreuen', text: 'Im Schadenfall und bei Änderungen bin ich Ihr Ansprechpartner – nicht die Hotline.' },
];

export const financing = [
  { title: 'Auto-Leasing', text: 'Neu- oder Gebrauchtwagen, privat oder für den Betrieb – mit Konditionen mehrerer Leasinggesellschaften im Vergleich.' },
  { title: 'E-Bike-Leasing', text: 'E-Bikes für Mitarbeiterinnen, Mitarbeiter und Privatpersonen – passend zur Fahrradversicherung.' },
  { title: 'Eigene vier Wände', text: 'Kauf, Bau oder Sanierung: Wohnbaufinanzierung mit Angeboten verschiedener Banken.' },
  { title: 'Unternehmen & Einrichtung', text: 'Finanzierung Ihres Unternehmens und der Einrichtung von Büro, Praxis oder Geschäftslokal.' },
];

export const financingSteps = [
  { title: 'Gespräch', text: 'Sie erzählen, was Sie vorhaben, und welche Rate für Sie realistisch ist.' },
  { title: 'Angebote einholen', text: 'Ich hole Angebote bei Banken und Leasinggesellschaften ein.' },
  { title: 'Entscheiden', text: 'Sie erhalten eine verständliche Gegenüberstellung und wählen in Ruhe.' },
];

export const downloads = [
  { title: 'Unfallbericht', text: 'Europäischer Unfallbericht für KFZ-Schäden', href: '#' },
  { title: 'Schadenmeldung', text: 'Für Haushalt, Haftpflicht und allgemeine Schäden', href: '#' },
  { title: 'Buchungslinks', text: 'Übersicht der Links zu den Versicherern', href: '#' },
];

export const checklist = [
  'Polizzennummer bzw. Name der Versicherung',
  'Datum, Uhrzeit und Ort des Schadens',
  'Beteiligte Personen und Zeugen mit Kontaktdaten',
  'Fotos vom Schaden und Rechnungen',
  'Polizeiprotokoll bei Diebstahl oder Einbruch',
];

export const testimonials = [
  { quote: 'Zügig, kompetent, nett, professionell. Einfach perfekt!', name: 'Thomas W.' },
  { quote: 'Ab dem ersten Kontakt ein gutes Gefühl!', name: 'Sabine H.-K.' },
  { quote: 'Sehr kompetenter und freundlicher Berater in allen Belangen.', name: 'Stefan B.' },
];

export const specialties = [
  { color: 'blue', title: 'Private Krankenversicherung', text: 'Sonderklasse, Wahlarzt, Zahnzusatz – ich vergleiche alle Anbieter und erkläre die Unterschiede.', href: '/versicherungen', link: 'Mehr dazu' },
  { color: 'green', title: 'Gewerbliche Versicherung', text: 'Von Agrar- bis Maschinenbruchversicherung: Schutz, der zu Ihrem Betrieb passt.', href: '/versicherungen#firmen', link: 'Mehr dazu' },
  { color: 'purple', title: 'English-speaking clients', text: 'Beratung und Betreuung englischsprachiger Kundinnen und Kunden – vom Vertrag bis zum Schadenfall.', href: '/kontakt', link: 'Get in touch' },
];

// Ratgeber: nur Beiträge mit vollständigem Text bekommen eine eigene Seite.
export const posts = [
  {
    slug: 'zahnzusatzversicherung-einzelprodukt',
    color: 'blue',
    category: 'Krankenversicherung',
    date: '2023-09-16',
    title: 'Zahnzusatzversicherung auch als Einzelprodukt möglich?',
    excerpt: 'Warum Sie die Zahnzusatzversicherung nicht zwingend im teuren Wahlarzt-Paket abschließen müssen.',
    lead: 'Ja. Die teure Kopplung an die Zusatzversicherung für Wahlarzt oder Spitalsaufenthalt ist nicht mehr nötig.',
    hasPage: true,
  },
  {
    slug: 'auslandsreisekrankenversicherung-eu',
    color: 'purple',
    category: 'Reise',
    date: '2023-09-16',
    title: 'Auslandsreisekrankenversicherung auch für Urlaube in der EU notwendig?',
    excerpt: 'Was der Konsumentenschutz zu Auslandsaufenthalten innerhalb der EU empfiehlt.',
    hasPage: false,
  },
  {
    slug: 'autoversicherung-bonusstufe',
    color: 'orange',
    category: 'KFZ',
    date: '2023-09-16',
    title: 'Autoversicherung und bessere Bonusstufe',
    excerpt: 'Wie das Bonus-Malus-System Ihre Prämie beeinflusst – und was junge Fahrer tun können.',
    hasPage: false,
  },
];
