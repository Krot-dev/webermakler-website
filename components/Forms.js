'use client';

import { useState } from 'react';
import { ReliefButton } from '@/components/Relief';

/* Formulare sind vorerst reine Oberfläche: Absenden zeigt einen Hinweis.
   Für den Versand später eine Server Action (z. B. mit Resend) anbinden. */
function useDemoSubmit() {
  const [sent, setSent] = useState(false);
  const onSubmit = (e) => {
    e.preventDefault();
    setSent(true);
  };
  return { sent, onSubmit };
}

function Status({ sent }) {
  if (!sent) return null;
  return (
    <p className="form__status" role="status">
      Danke! Der Online-Versand wird gerade eingerichtet – bitte rufen Sie bis dahin an oder schreiben Sie eine E-Mail.
    </p>
  );
}

const Field = ({ label, full, children }) => (
  <label className={`field${full ? ' field--full' : ''}`}>{label}{children}</label>
);

export function ContactForm({ withChoices = false, button = 'Unverbindlich anfragen' }) {
  const { sent, onSubmit } = useDemoSubmit();
  return (
    <form className="form" onSubmit={onSubmit}>
      {withChoices ? (
        <fieldset className="field field--full" style={{ border: 0, margin: 0, padding: 0 }}>
          <legend style={{ padding: 0, marginBottom: 10 }}>Worum geht es?*</legend>
          <div className="choices">
            {['Versichern', 'Finanzierung', 'Schaden melden', 'Andere'].map((c, i) => (
              <label key={c} className="choice"><input type="radio" name="betreff" value={c} defaultChecked={i === 0} />{c}</label>
            ))}
          </div>
        </fieldset>
      ) : (
        <Field label="Anliegen*" full>
          <select className="input" name="betreff" required defaultValue="">
            <option value="" disabled>Bitte auswählen</option>
            <option>Versichern</option><option>Finanzierung</option><option>Schaden melden</option><option>Andere</option>
          </select>
        </Field>
      )}
      <Field label="Vor- und Nachname*"><input className="input" name="name" autoComplete="name" required /></Field>
      <Field label="Geburtsdatum*"><input className="input" name="geburtsdatum" placeholder="TT.MM.JJJJ" required /></Field>
      <Field label="E-Mail-Adresse*"><input className="input" type="email" name="email" autoComplete="email" required /></Field>
      <Field label="Postleitzahl*"><input className="input" name="plz" autoComplete="postal-code" inputMode="numeric" required /></Field>
      <Field label="Telefonnummer (optional)" full><input className="input" type="tel" name="telefon" autoComplete="tel" /></Field>
      <Field label="Ihre Nachricht" full><textarea className="input" name="nachricht" rows={4} /></Field>
      <label className="consent"><input type="checkbox" required /><span>Ich stimme zu, dass meine Angaben zur Bearbeitung der Anfrage verwendet werden. Details in der <a href="/datenschutz">Datenschutzerklärung</a>.</span></label>
      <Status sent={sent} />
      <div className="form__foot">
        <span className="small">* Pflichtfelder</span>
        <ReliefButton type="submit" variant="purple" shape="a" size="md">{button}</ReliefButton>
      </div>
    </form>
  );
}

export function CallbackForm() {
  const { sent, onSubmit } = useDemoSubmit();
  return (
    <form className="form" onSubmit={onSubmit} style={{ '--focus': 'var(--c-green)' }}>
      <Field label="Wofür?*">
        <select className="input" name="art" required defaultValue="">
          <option value="" disabled>Bitte auswählen</option>
          <option>Auto-Leasing</option><option>E-Bike-Leasing</option><option>Wohnraum</option><option>Unternehmen &amp; Einrichtung</option>
        </select>
      </Field>
      <Field label="Ungefährer Betrag"><input className="input" name="betrag" placeholder="z. B. 25.000 €" /></Field>
      <Field label="Vor- und Nachname*"><input className="input" name="name" autoComplete="name" required /></Field>
      <Field label="Telefon*"><input className="input" type="tel" name="telefon" autoComplete="tel" required /></Field>
      <Status sent={sent} />
      <div className="form__foot">
        <span className="small">Unverbindlich und kostenlos.</span>
        <ReliefButton type="submit" variant="green" shape="b" size="md">Rückruf anfordern</ReliefButton>
      </div>
    </form>
  );
}

export function ClaimForm() {
  const { sent, onSubmit } = useDemoSubmit();
  return (
    <form className="form" onSubmit={onSubmit} style={{ '--focus': 'var(--c-orange)' }}>
      <Field label="Art des Schadens*">
        <select className="input" name="art" required defaultValue="">
          <option value="" disabled>Bitte auswählen</option>
          <option>KFZ</option><option>Haushalt / Eigenheim</option><option>Haftpflicht</option><option>Unfall</option><option>Reise</option><option>Sonstiges</option>
        </select>
      </Field>
      <Field label="Schadendatum*"><input className="input" name="datum" placeholder="TT.MM.JJJJ" required /></Field>
      <Field label="Polizzennummer"><input className="input" name="polizze" /></Field>
      <Field label="Vor- und Nachname*"><input className="input" name="name" autoComplete="name" required /></Field>
      <Field label="E-Mail-Adresse*"><input className="input" type="email" name="email" autoComplete="email" required /></Field>
      <Field label="Telefon"><input className="input" type="tel" name="telefon" autoComplete="tel" /></Field>
      <Field label="Was ist passiert?*" full><textarea className="input" name="beschreibung" rows={5} required /></Field>
      <Field label="Fotos und Dokumente" full>
        <span className="dropzone">Dateien auswählen (JPG, PNG, PDF)<input type="file" name="dateien" multiple accept=".jpg,.jpeg,.png,.pdf" /></span>
      </Field>
      <Status sent={sent} />
      <div className="form__foot">
        <span className="small">* Pflichtfelder</span>
        <ReliefButton type="submit" variant="orange" shape="b" size="md">Schaden melden</ReliefButton>
      </div>
    </form>
  );
}
