import Link from 'next/link';
import { ReliefMark } from '@/components/Relief';

export default function PageHero({ crumb, title, lead, mark, children }) {
  return (
    <section className="page-hero">
      <div className="container">
        <div className="page-hero__text">
          <p className="breadcrumb"><Link href="/">Startseite</Link> / {crumb}</p>
          <h1>{title}</h1>
          {lead && <p className="lead">{lead}</p>}
          {children}
        </div>
        {mark && <ReliefMark active={mark} />}
      </div>
    </section>
  );
}
