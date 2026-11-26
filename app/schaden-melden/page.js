import PageHero from '@/components/PageHero';
import { ClaimForm } from '@/components/Forms';
import { downloads, checklist } from '@/lib/content';
import { site } from '@/lib/site';

export const metadata = {
  title: 'Schaden melden',
  description: 'Schaden melden in drei Schritten: Formular herunterladen, ausfüllen, per E-Mail senden – oder direkt online melden. Ich übernehme die Abwicklung mit der Versicherung.',
};

export default function SchadenMelden() {
  return (
    <>
      <PageHero
        crumb="Schaden melden"
        title="Schaden melden – ich kümmere mich darum."
        lead="Bei KFZ-Schäden und allgemeinen Schäden verwenden Sie bitte die Formulare unten. Ausfüllen, per E-Mail an mich senden – die Abwicklung mit der Versicherung übernehme ich."
        mark="orange"
      >
        <p className="notice">
          <span className="marker marker--orange" aria-hidden="true" />
          <span><strong>Bei Verletzten zuerst:</strong> Rettung 144 · Polizei 133 · Euro-Notruf 112</span>
        </p>
      </PageHero>

      <section className="section">
        <div className="container split">
          <div className="grow-1 stack" style={{ gap: 32, flexBasis: 420 }}>
            <div className="stack-sm">
              <p className="eyebrow eyebrow--orange">Schritt 1</p>
              <h2 style={{ fontSize: 32 }}>Formular herunterladen</h2>
            </div>
            <div className="stack-sm">
              {downloads.map((d) => (
                <a key={d.title} href={d.href} className="download">
                  <span><strong>{d.title}</strong><span>{d.text}</span></span>
                  <em>PDF ↓</em>
                </a>
              ))}
            </div>
            <div className="stack-sm">
              <p className="eyebrow eyebrow--orange">Schritt 2 &amp; 3</p>
              <h2 style={{ fontSize: 32 }}>Ausfüllen und per E-Mail senden</h2>
              <p className="body">
                Schicken Sie das ausgefüllte Formular samt Fotos an <a href={`mailto:${site.email}`} className="link-strong">{site.email}</a>.
                Alternativ können Sie den Schaden direkt online melden.
              </p>
            </div>
          </div>
          <div className="grow-1 panel-dark" style={{ flexBasis: 380 }}>
            <h2 style={{ fontSize: 22 }}>Was Sie bereithalten sollten</h2>
            <ul>
              {checklist.map((c, i) => (
                <li key={c}><span>{String(i + 1).padStart(2, '0')}</span>{c}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section section--soft section--border" id="online">
        <div className="container stack" style={{ gap: 32 }}>
          <div className="stack-sm" style={{ maxWidth: 640 }}>
            <p className="eyebrow eyebrow--orange">Online melden</p>
            <h2>Schaden direkt online melden</h2>
          </div>
          <ClaimForm />
        </div>
      </section>
    </>
  );
}
