# webermakler-website

Website für **Rainer Weber – Versicherungsmakler in Wien** (webermakler4u.at). Umsetzung: Krot OG.

Next.js (App Router, JavaScript), ohne UI-Framework. Schrift DM Sans selbst gehostet über `@fontsource-variable/dm-sans` (keine Google-Fonts-Anfragen → DSGVO-freundlich).

## Entwicklung

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # Produktions-Build prüfen
```

## Struktur

| Pfad | Inhalt |
| --- | --- |
| `lib/site.js` | Stammdaten (Telefon, E-Mail, Adresse, GISA, Navigation) |
| `lib/content.js` | Inhalte: Versicherungen, Finanzierung, Kundenstimmen, Ratgeber |
| `app/relief.css` | Relief-Komponenten (aus dem Logo abgeleitet) – Farben zentral als CSS-Variablen |
| `app/globals.css` | Layout, Typografie, Formulare |
| `components/Relief.js` | `ReliefButton`, `ReliefTile`, `ReliefGrid`, `ReliefMark` |
| `components/Forms.js` | Kontakt-, Rückruf- und Schadenformular (Client Components) |

## Offen

- **Formulare:** derzeit nur Oberfläche (zeigen nach dem Absenden einen Hinweis). Versand später per Server Action, z. B. mit Resend (`RESEND_API_KEY` in Vercel).
- **Downloads:** PDFs für Unfallbericht, Schadenmeldung, Buchungslinks fehlen noch (`lib/content.js` → `downloads`, Dateien nach `public/downloads/`).
- **Datenschutzerklärung:** Text fehlt (`app/datenschutz/page.js`).
- **Ratgeber:** Nur der Zahnzusatz-Artikel hat Volltext; die anderen zwei erscheinen als Teaser.
- **Domain:** in Vercel `webermakler4u.at` + `www.` verbinden; `lib/site.js → url` ggf. anpassen.

## Deployment

GitHub `Krot-dev/webermakler-website` → in Vercel importieren (Framework: Next.js, keine Env-Variablen nötig). Alte `.html`-URLs werden in `next.config.mjs` weitergeleitet.
