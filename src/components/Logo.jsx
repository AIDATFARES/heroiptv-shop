'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

/** H monogram whose crossbar is a play triangle, on a scarlet tile (same drawing as public/brand/heroiptv-mark.svg). */
export function LogoMark({ size = 42 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" className="mi-logo__mark">
      <rect width="64" height="64" rx="10" fill="#d92b3d" />
      <path d="M19 16v32M45 16v32" fill="none" stroke="#fff" strokeWidth="7" strokeLinecap="round" />
      <path d="M27 25l12 7-12 7z" fill="#bcd8f0" />
    </svg>
  );
}

/** Hero IPTV logo → homepage (on the homepage it scrolls back to the top). */
export default function Logo({ onNavigate }) {
  const pathname = usePathname();
  const onClick = (e) => {
    onNavigate?.();
    if (pathname === '/') {
      e.preventDefault();
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    }
  };
  return (
    <Link href="/" className="mi-logo" aria-label="Hero IPTV home" onClick={onClick}>
      <LogoMark />
      <span className="mi-logo__text">
        <span className="mi-logo__name">Hero</span>
        <span className="mi-logo__sub">IPTV</span>
      </span>
    </Link>
  );
}
