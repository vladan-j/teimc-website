import type { Product } from './types';

const PROD_842T: Product = {
  slug: '842t',
  brand: 'liugong',
  category: 'utovarivaci',
  categoryLabel: 'Utovarivač · Wheel Loader',
  title: '842T',
  subtitle: 'Wheel Loader · 2,3 m³ standardna kašika',
  heroImage: '/assets/842t-hero.webp',
  specLead:
    'Pokretan Cummins B6.7 Stage V motorom, 842T je projektovan za intenzivan rad u građevinarstvu, industriji, kamenolomima i poljoprivredi — uz optimizovanu potrošnju goriva i nisku emisiju.',
  keyMetrics: [
    { label: 'Operativna težina', value: '14 684 – 16 067', unit: 'kg' },
    { label: 'Standardna kašika', value: '2,3', unit: 'm³' },
    { label: 'Snaga · Stage V', value: '126', unit: 'kW · 169 hp' },
    { label: 'Nosivost', value: '4 200', unit: 'kg' },
  ],
  characteristics: [
    { text: 'Programabilna hidraulična kontrola pogodna za različite primjene i stilove rada.' },
    { text: 'Funkcija paralelnog podizanja može se aktivirati za vile ili druge priključke.' },
    { text: 'Prilagođeni motor savršeno usklađen sa pogonskim sklopom — visoka efikasnost i niska potrošnja goriva.' },
    { text: 'Hidraulični sistem ima sliv dvije pumpe sa upravljanjem koje je uvijek prioritetno, smanjujući gubitak energije.' },
    { text: 'Robusna konstrukcija rama, široko postavljen spoj i kašika otporna na habanje — maksimalna izdržljivost.', fullWidth: true },
  ],
  specVariants: [
    {
      id: 'stage-v',
      label: '842T · Stage V',
      emission: 'EU Stage V',
      rows: [
        { key: 'Operativna težina', value: '14 684 – 16 067 kg', highlighted: true },
        { key: 'Standardna kašika', value: '2,3 m³', highlighted: true },
        { key: 'Maks. snaga', value: '126 kW · 169 hp', highlighted: true },
        { key: 'Nosivost', value: '4 200 kg', highlighted: true },
        { key: 'Model motora', value: 'Cummins B6.7' },
        { key: 'Emisija', value: 'EU Stage V' },
        { key: 'Transmisija', value: 'Powershift' },
        { key: 'Ukupno vrijeme ciklusa', value: '10,5 s' },
        { key: 'Sila kidanja kašike', value: '144 kN' },
        { key: 'Visina korpe — istresanje', value: '2 950 mm' },
        { key: 'Doseg korpe — istovar', value: '1 095 mm' },
        { key: 'Sistem hlađenja', value: 'Charge air cooling' },
        { key: 'Dužina sa spuštenom kašikom', value: '7 580 mm' },
        { key: 'Širina preko guma', value: '2 510 mm' },
        { key: 'Visina kabine', value: '3 220 mm' },
        { key: 'Radijus okreta — izvan gume', value: '5 540 mm' },
        { key: 'Kapacitet kašike', value: '2,1 — 4,0 m³' },
        { key: 'Standardna kašika', value: '2,3 m³' },
        { key: 'Lagani materijal', value: '3,0 · 3,5 · 4,0 m³' },
        { key: 'Kamenje', value: '2,1 m³' },
        { key: 'Kabina', value: 'ROPS / FOPS · LED radna svjetla · 360° pregled' },
      ],
    },
  ],
  gallery: [
    { src: '/assets/842t-action-1.png', alt: 'LiuGong 842T u akciji — utovar u kamenolomu, noćni rad' },
    { src: '/assets/842t-action-2.png', alt: 'LiuGong 842T u akciji — rad na gradilištu' },
    { src: '/assets/842t-action-3.png', alt: 'LiuGong 842T u akciji — gradilište, restricted access' },
    { src: '/assets/842t-action-4.png', alt: 'LiuGong 842T u akciji — istovar materijala' },
  ],
  thumbSpecs: [
    { label: 'Snaga', value: '126 kW' },
    { label: 'Težina', value: '14,7 t' },
    { label: 'Kašika', value: '2,3 m³' },
  ],
};

const PROD_856H: Product = {
  slug: '856h',
  brand: 'liugong',
  category: 'utovarivaci',
  categoryLabel: 'Utovarivač · Wheel Loader',
  title: '856H',
  subtitle: 'Wheel Loader · 3,0 m³ standardna kašika',
  heroImage: 'https://teimc.rs/images/proizvodi/utovarivaci/856h/856H.png',
  brochureUrl:
    'https://teimc.rs/images/proizvodi/utovarivaci/856h/Utovarivac_LG_856H_Tier_3_rs_ekatalog.pdf',
  specLead:
    'Tri varijante motora pokrivaju sva regionalna tržišta — Stage IIIA za jugoistočnu Evropu, Stage IV / Tier 4F za tranzicione zemlje i Stage V za EU.',
  keyMetrics: [
    { label: 'Operativna težina', value: '17 000 – 19 300', unit: 'kg' },
    { label: 'Standardna kašika', value: '3,0', unit: 'm³' },
    { label: 'Snaga · Stage V', value: '168', unit: 'kW · 225 hp' },
    { label: 'Nosivost', value: '5 000', unit: 'kg' },
  ],
  characteristics: [
    { text: 'Hidraulični sistem ima slivnik sa dve pumpe sa upravljanjem koje je uvek prioritetno, smanjujući gubitak energije.' },
    { text: 'Sertifikovane kabine ROPS / FOPS za sigurnost operatera i pouzdan rad u teškim uslovima rada.' },
    { text: 'Sistem hermetički zatvorene kabine kao i sistem mikropritiska osiguravaju da kabina bude čista i bez buke.' },
    { text: 'Jednoslojni radijator i razmak između peraja za veliku efikasnost i lako održavanje.' },
    { text: 'Vrste opcionih višestrukih priključaka: kašike za višestruke namjene, vile za palete, grajfere, plugove za snijeg — znatno proširuju primjenu utovarivača.', fullWidth: true },
  ],
  specVariants: [
    {
      id: 'stage-iiia',
      label: '856H · Stage IIIA',
      emission: 'EPA Tier 3 / EU Stage IIIA',
      rows: [
        { key: 'Operativna težina', value: '17 000 — 19 300 kg', highlighted: true },
        { key: 'Standardna kašika', value: '3,0 m³', highlighted: true },
        { key: 'Bruto snaga', value: '162 kW · 220 hp', highlighted: true },
        { key: 'Neto snaga', value: '154 kW · 209 hp', highlighted: true },
        { key: 'Nosivost', value: '5 000 kg' },
        { key: 'Ukupno vrijeme ciklusa', value: '10 s' },
        { key: 'Nosivost — pun zaokret', value: '10 800 kg' },
        { key: 'Sila kidanja kašike', value: '179 kN' },
        { key: 'Visina korpe — istresanje', value: '3 100 mm' },
        { key: 'Doseg korpe — istovar', value: '1 126 mm' },
        { key: 'Model motora', value: 'Cummins QSL9.3' },
        { key: 'Emisija', value: 'EPA Tier 3 / EU Stage IIIA' },
        { key: 'Sistem hlađenja', value: 'Charge air cooling' },
        { key: 'Dužina sa spuštenom kašikom', value: '8 357 mm' },
        { key: 'Širina preko guma', value: '2 750 mm' },
        { key: 'Visina kabine', value: '3 450 mm' },
        { key: 'Radijus okreta — izvan gume', value: '6 205 mm' },
        { key: 'Kapacitet kašike', value: '2,6 — 5,6 m³' },
        { key: 'Opšta upotreba', value: '3,0 m³' },
        { key: 'Lagani materijal', value: '4,2 · 5,2 · 5,6 m³' },
        { key: 'Kamenje', value: '2,7 m³' },
      ],
    },
    {
      id: 'stage-iv',
      label: '856H · Stage IV',
      emission: 'EPA Tier 4F / EU Stage IV',
      rows: [
        { key: 'Operativna težina', value: '17 000 — 19 300 kg', highlighted: true },
        { key: 'Standardna kašika', value: '3,0 m³', highlighted: true },
        { key: 'Bruto snaga', value: '162 kW · 220 hp', highlighted: true },
        { key: 'Nosivost', value: '5 000 kg', highlighted: true },
        { key: 'Model motora', value: 'Cummins QSL9.3' },
        { key: 'Emisija', value: 'EPA Tier 4F / EU Stage IV' },
        { key: 'Transmisija', value: 'Powershift' },
        { key: 'Sila kidanja kašike', value: '179 kN' },
      ],
    },
    {
      id: 'stage-v',
      label: '856H · Stage V',
      emission: 'EU Stage V',
      rows: [
        { key: 'Operativna težina', value: '17 000 — 19 300 kg', highlighted: true },
        { key: 'Standardna kašika', value: '3,0 m³', highlighted: true },
        { key: 'Bruto snaga', value: '168 kW · 225 hp', highlighted: true },
        { key: 'Nosivost', value: '5 000 kg', highlighted: true },
        { key: 'Model motora', value: 'Cummins B6.7' },
        { key: 'Emisija', value: 'EU Stage V' },
      ],
    },
  ],
  gallery: [
    { src: 'https://teimc.rs/images/proizvodi/utovarivaci/856h/856H-1-1170X585.jpg', alt: 'LiuGong 856H — pogled 1' },
    { src: 'https://teimc.rs/images/proizvodi/utovarivaci/856h/856H-4-1170X585.jpg', alt: 'LiuGong 856H — pogled 2' },
    { src: 'https://teimc.rs/images/proizvodi/utovarivaci/856h/856h_1.jpg', alt: 'LiuGong 856H — pogled 3' },
    { src: 'https://teimc.rs/images/proizvodi/utovarivaci/856h/856h_2.jpg', alt: 'LiuGong 856H — pogled 4' },
  ],
  thumbSpecs: [
    { label: 'Snaga', value: '168 kW' },
    { label: 'Težina', value: '17,0 t' },
    { label: 'Kašika', value: '3,0 m³' },
  ],
};

export const PRODUCTS: Product[] = [PROD_842T, PROD_856H];

export const getProduct = (slug: string) => PRODUCTS.find((p) => p.slug === slug);

export const productsByCategory = (categorySlug: string) =>
  PRODUCTS.filter((p) => p.category === categorySlug);

export const productsByBrand = (brandSlug: string) =>
  PRODUCTS.filter((p) => p.brand === brandSlug);
