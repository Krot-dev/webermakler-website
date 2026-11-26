import { ReliefButton, ReliefMark } from '@/components/Relief';

export default function NotFound() {
  return (
    <section className="section">
      <div className="container split split--center">
        <div className="grow-2 stack">
          <p className="eyebrow">Fehler 404</p>
          <h1>Diese Seite gibt es nicht.</h1>
          <p className="lead">Vielleicht wurde sie verschoben. Auf der Startseite finden Sie alle Bereiche.</p>
          <div><ReliefButton href="/" variant="blue">Zur Startseite</ReliefButton></div>
        </div>
        <ReliefMark active="blue" />
      </div>
    </section>
  );
}
