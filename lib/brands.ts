import type { Brand } from './types';

export const BRANDS: Brand[] = [
  {
    slug: 'liugong',
    name: 'LiuGong',
    logo: '/uploads/LIUGONG-logo.png',
    tagline: 'Bageri · Utovarivači · Buldožeri · Kombinirke · Valjci · Grejderi · Viljuškari',
    description:
      'Globalni proizvođač građevinske mehanizacije sa kompletnom paletom mašina za sve primjene — od kompaktnih utovarivača do teških rudarskih bagera.',
    established: '1958',
  },
  {
    slug: 'dressta',
    name: 'Dressta',
    logo: '/uploads/teimc-logo-03.png',
    tagline: 'Buldožeri · Cijevolagači',
    description:
      'Specijalizovani proizvođač buldožera i cijevolagača sa preko 80 godina iskustva — pouzdanost u najtežim uslovima rada.',
    established: '1944',
  },
  {
    slug: 'bell',
    name: 'Bell Equipment',
    logo: '/uploads/teimc-logo-03.png',
    tagline: 'Zglobni damperi',
    description:
      'Vodeći svjetski proizvođač zglobnih dampera sa fokusom na produktivnost, pouzdanost i nisku potrošnju goriva.',
    established: '1954',
  },
];

export const getBrand = (slug: string) => BRANDS.find((b) => b.slug === slug);
