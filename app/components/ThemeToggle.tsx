'use client';

import { useEffect, useState } from 'react';

type Theme = 'light' | 'dark';

export default function ThemeToggle({ className }: { className?: string }) {
  const [theme, setTheme] = useState<Theme>('light');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const t = (document.documentElement.getAttribute('data-theme') as Theme) || 'light';
    setTheme(t);
    setMounted(true);
  }, []);

  const toggle = () => {
    const next: Theme = theme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    try {
      localStorage.setItem('teimc-theme', next);
    } catch {}
    setTheme(next);
  };

  // Render a stable button shell pre-mount so layout doesn't jump.
  const label = mounted ? (theme === 'dark' ? 'Light' : 'Dark') : 'Theme';
  return (
    <button
      type="button"
      onClick={toggle}
      className={className ?? 'theme-toggle'}
      aria-label="Promijeni temu"
      title="Tamna / svijetla tema"
    >
      <span aria-hidden="true">{mounted && theme === 'dark' ? '☀' : '☾'}</span>
      <span>{label}</span>
    </button>
  );
}
