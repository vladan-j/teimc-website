'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { NAV_ITEMS, activeNav } from '@/lib/nav';
import ThemeToggle from './ThemeToggle';

export default function Header() {
  const pathname = usePathname() || '/';
  const active = activeNav(pathname);
  const [drawerOpen, setDrawerOpen] = useState(false);

  // Lock body scroll when drawer is open
  useEffect(() => {
    document.body.style.overflow = drawerOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [drawerOpen]);

  // Close drawer on route change
  useEffect(() => {
    setDrawerOpen(false);
  }, [pathname]);

  return (
    <>
      <div className="topstrip">
        <div className="wrap">
          <div>
            Ovlašteni distributer i serviser{' '}
            <b style={{ color: 'var(--ink-on-dark)' }}>LIUGONG · DRESSTA · BELL</b>
          </div>
          <div className="langs">
            <span className="lang active">SR</span>
            <span className="lang">BS</span>
            <span className="lang">HR</span>
            <span style={{ color: 'var(--line-dark)' }}>|</span>
            <a href="tel:+381112714498">+381 11 2714 498</a>
            <span style={{ color: 'var(--line-dark)' }}>|</span>
            <ThemeToggle />
          </div>
        </div>
      </div>

      <header className="nav">
        <div className="wrap">
          <Link className="logo logo-wrap" href="/" aria-label="TEI MC">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="logo-img" src="/assets/teimc-logo-01.png" alt="TEI MC" />
          </Link>
          <nav className="main">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={active?.href === item.href ? 'active' : ''}
                style={{ fontSize: 14 }}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="cta">
            <Link href="/kontakt" className="btn primary" style={{ fontSize: 15 }}>
              Ponuda <span className="arr" />
            </Link>
            <button
              className={`hamburger${drawerOpen ? ' open' : ''}`}
              aria-label="Meni"
              aria-expanded={drawerOpen}
              onClick={() => setDrawerOpen((v) => !v)}
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      <div
        className={`mdrawer${drawerOpen ? ' on' : ''}`}
        onClick={(e) => {
          if (e.target === e.currentTarget) setDrawerOpen(false);
        }}
      >
        <div className="mdrawer-panel">
          <div className="mdrawer-head">
            <Link href="/" onClick={() => setDrawerOpen(false)}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/assets/teimc-logo-01.png" alt="TEI MC" style={{ height: 34 }} />
            </Link>
            <button
              className="mclose"
              aria-label="Zatvori meni"
              onClick={() => setDrawerOpen(false)}
            >
              ×
            </button>
          </div>
          <nav className="mnav">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={active?.href === item.href ? 'active' : ''}
                onClick={() => setDrawerOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="mlangs">
            <span className="active">SR</span>
            <span>BS</span>
            <span>HR</span>
          </div>
          <div className="mdrawer-foot">
            <Link href="/kontakt" className="btn primary" onClick={() => setDrawerOpen(false)}>
              Zatraži ponudu <span className="arr" />
            </Link>
            <ThemeToggle />
            <div className="mphone">
              Centrala
              <a href="tel:+381112714498">+381 11 2714 498</a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
