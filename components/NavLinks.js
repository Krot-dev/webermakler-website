'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { nav } from '@/lib/site';

const activeColor = {
  blue: 'var(--c-blue)',
  green: 'var(--c-green)',
  orange: 'var(--c-orange)',
  purple: 'var(--c-purple)',
  ink: 'var(--ink)',
};

export default function NavLinks() {
  const pathname = usePathname();
  return nav.map((item) => {
    const current = pathname === item.href || pathname.startsWith(`${item.href}/`);
    return (
      <Link
        key={item.href}
        href={item.href}
        className="nav__link"
        aria-current={current ? 'page' : undefined}
        style={current ? { '--active': activeColor[item.color] } : undefined}
      >
        {item.label}
      </Link>
    );
  });
}
