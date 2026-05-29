export type NavItem = { label: string; href: string };

export const NAV_ITEMS: NavItem[] = [
  { label: 'Početna', href: '/' },
  { label: 'O nama', href: '/o-nama' },
  { label: 'Proizvodi', href: '/proizvodi' },
  { label: 'Lager', href: '/lager' },
  { label: 'Servis', href: '/servis' },
  { label: 'Vijesti', href: '/vijesti' },
  { label: 'Kontakt', href: '/kontakt' },
];

export function activeNav(pathname: string): NavItem | null {
  let best: NavItem | null = null;
  for (const item of NAV_ITEMS) {
    const matches = item.href === '/' ? pathname === '/' : pathname.startsWith(item.href);
    if (matches && (!best || item.href.length > best.href.length)) best = item;
  }
  return best;
}
