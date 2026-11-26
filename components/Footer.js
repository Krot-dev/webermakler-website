import Link from 'next/link';
import { site } from '@/lib/site';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="colorbar" aria-hidden="true"><span /><span /><span /><span /></div>
      <div className="container footer__grid">
        <div className="footer__col">
          <span className="footer__title" style={{ fontSize: 17 }}>{site.name}</span>
          <span>{site.title}<br />{site.street}, {site.city}</span>
        </div>
        <div className="footer__col">
          <span className="footer__title">Leistungen</span>
          <Link href="/versicherungen">Versicherungen</Link>
          <Link href="/finanzierung">Finanzierung</Link>
          <Link href="/schaden-melden">Schaden melden</Link>
          <Link href="/ratgeber">Ratgeber</Link>
        </div>
        <div className="footer__col">
          <span className="footer__title">Kontakt</span>
          <a href={site.phoneHref}>{site.phone}</a>
          <a href={`mailto:${site.email}`}>{site.email}</a>
          <span>{site.hours}</span>
        </div>
        <div className="footer__col">
          <span className="footer__title">Rechtliches</span>
          <span>GISA-Zahl {site.gisa} · {site.authority}</span>
          <span>In Kooperation mit {site.partner}</span>
        </div>
      </div>
      <div className="container footer__bottom">
        <span>© {new Date().getFullYear()} {site.name}. Alle Rechte vorbehalten.</span>
        <nav aria-label="Rechtliches">
          <Link href="/impressum">Impressum</Link>
          <Link href="/datenschutz">Datenschutz</Link>
        </nav>
      </div>
    </footer>
  );
}
