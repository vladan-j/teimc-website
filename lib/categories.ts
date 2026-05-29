import type { Category } from './types';

export const CATEGORIES: Category[] = [
  { slug: 'utovarivaci', name: 'Utovarivači', shortName: 'Utovarivači', description: 'Točkaši i čelno-utovarni utovarivači za sve klase.', productCount: 6 },
  { slug: 'bageri', name: 'Bageri', shortName: 'Bageri', description: 'Gusjeničari i točkaši — od mini do teških rudarskih.', productCount: 18 },
  { slug: 'buldozeri', name: 'Buldožeri', shortName: 'Buldožeri', description: 'Klasični i specijalizovani — Dressta i LiuGong.', productCount: 9 },
  { slug: 'mini-utovarivaci', name: 'Mini utovarivači', shortName: 'Mini', description: 'Skid steer mašine za komunalne radove.', productCount: 6 },
  { slug: 'kombinirke', name: 'Kombinirke', shortName: 'Kombinirke', description: 'Backhoe loader — utovarivač + bager u jednom.', productCount: 4 },
  { slug: 'valjci', name: 'Valjci', shortName: 'Valjci', description: 'Vibracioni valjci za asfalt i zemlju.', productCount: 8 },
  { slug: 'grejderi', name: 'Grejderi', shortName: 'Grejderi', description: 'Motorni grejderi za izgradnju puteva.', productCount: 5 },
  { slug: 'viljuskari', name: 'Viljuškari', shortName: 'Viljuškari', description: 'Industrijski viljuškari raznih klasa.', productCount: 10 },
  { slug: 'zglobni-damperi', name: 'Zglobni damperi', shortName: 'Damperi', description: 'Bell ADT za tešku terensku eksploataciju.', productCount: 5 },
  { slug: 'hidraulicni-cekici', name: 'Hidraulični čekići', shortName: 'Čekići', description: 'Priključci za bagere — rušenje, kamenolomi.', productCount: 22 },
  { slug: 'drobilice-sita', name: 'Drobilice i sita', shortName: 'Drobilice', description: 'Mobilna postrojenja za reciklažu i kamenolome.', productCount: 12 },
  { slug: 'betonski-finiseri', name: 'Betonski finišeri', shortName: 'Finišeri', description: 'Mašine za polaganje betonskih površina.', productCount: 7 },
];

export const getCategory = (slug: string) => CATEGORIES.find((c) => c.slug === slug);
