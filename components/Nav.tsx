'use client';

import Link from 'next/link';
import { useState } from 'react';
import { SOFTWARE_URL, STUDIOS_NAV_LINKS } from '@/lib/constants';

/* Eén wereld: de donkere Studios-identiteit met Work en About. Rechts een
   gewone externe link terug naar de Software-hoofdsite. */
export default function Nav() {
  const [menuOpen, setMenuOpen] = useState(false);
  const sluit = () => setMenuOpen(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-border bg-bg">
      <div className="mx-auto max-w-5xl px-6 flex items-center justify-between h-16">
        {/* Logo, het tweede woord in goud */}
        <Link
          href="/"
          onClick={sluit}
          className="text-text font-semibold tracking-tight text-lg select-none"
        >
          JVT <span className="text-gold">Studios</span>
        </Link>

        {/* Desktop navigatie */}
        <div className="hidden md:flex items-center gap-8">
          {STUDIOS_NAV_LINKS.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="text-sm text-text-muted hover:text-text transition-colors duration-150"
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Terug naar de Software-hoofdsite */}
        <div className="hidden md:flex">
          <a
            href={SOFTWARE_URL}
            className="text-sm text-text-muted hover:text-text transition-colors duration-150"
          >
            ← Software
          </a>
        </div>

        {/* Mobiele menu-knop */}
        <button
          className="md:hidden text-text-muted hover:text-text transition-colors"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? 'Menu sluiten' : 'Menu openen'}
          aria-expanded={menuOpen}
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            {menuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobiel uitklapmenu */}
      {menuOpen && (
        <div className="md:hidden border-t border-border bg-bg px-6 py-4 flex flex-col gap-1">
          {STUDIOS_NAV_LINKS.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="text-sm text-text-muted hover:text-text transition-colors py-2"
              onClick={sluit}
            >
              {link.label}
            </Link>
          ))}
          <a
            href={SOFTWARE_URL}
            className="text-sm text-text-muted hover:text-text transition-colors py-2"
            onClick={sluit}
          >
            ← Software
          </a>
        </div>
      )}
    </nav>
  );
}
