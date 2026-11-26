import Link from 'next/link';
import Image from 'next/image';
import { site } from '@/lib/site';
import { ReliefButton } from '@/components/Relief';
import NavLinks from '@/components/NavLinks';
import Icon from '@/components/Icon';

export default function Header() {
  return (
    <>
      <a href="#inhalt" className="skip-link">Zum Inhalt springen</a>
      <div className="topbar">
        <div className="container">
          <span className="topbar__legal">{site.title} · GISA-Zahl {site.gisa}</span>
          <span className="topbar__meta">
            <span className="topbar__hours">{site.hours} erreichbar</span>
            <a href={site.phoneHref}>{site.phone}</a>
            <a href={`mailto:${site.email}`}>{site.email}</a>
          </span>
        </div>
      </div>
      <header className="site-header">
        <div className="container">
          <Link href="/" className="brand" aria-label={`${site.name} – Startseite`}>
            <Image src="/logo.png" alt="" width={44} height={44} priority />
            <span>
              <span className="brand__name">{site.name}</span>
              <span className="brand__tag">{site.tagline}</span>
            </span>
          </Link>

          <nav className="nav" aria-label="Hauptnavigation">
            <NavLinks />
            <ReliefButton href="/kontakt" variant="purple" size="sm">Beratung anfragen</ReliefButton>
          </nav>

          <details className="menu">
            <summary aria-label="Menü öffnen"><Icon name="menu" size={20} /> Menü</summary>
            <nav className="menu__panel" aria-label="Mobile Navigation">
              <NavLinks />
              <ReliefButton href="/kontakt" variant="purple" size="md">Beratung anfragen</ReliefButton>
            </nav>
          </details>
        </div>
      </header>
      <div className="colorbar" aria-hidden="true"><span /><span /><span /><span /></div>
    </>
  );
}
