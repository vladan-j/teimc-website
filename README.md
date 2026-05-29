# TEI MC — Next.js sajt

Migracija statičnog HTML sajta u Next.js 16 (App Router, TypeScript).
Sve postojeće stranice su sačuvane, navigacija je povezana, dodat je toggle
tamne/svijetle teme i forma za upit na stranici proizvoda.

## Lokalni razvoj

```bash
npm install
npm run dev
# otvori http://localhost:3000
```

## Build

```bash
npm run build
npm run start
```

## Dodavanje novog proizvoda

1. Otvori `lib/products.ts`.
2. Dodaj novi `Product` objekat u `PRODUCTS` niz — `slug`, `brand`, `category`, `title`, `subtitle`, `heroImage`, `keyMetrics`, `characteristics`, `specVariants`, `gallery`.
3. Stavi sliku proizvoda u `public/assets/` ili koristi URL na CDN.
4. Stranica je automatski generisana na `/proizvodi/<slug>` zahvaljujući `generateStaticParams`.

## Tema (light / dark)

Tema se prebacuje dugmetom u topstripu i mobilnom meniju. Preferenca se čuva u
`localStorage` pod ključem `teimc-theme`. Inline skript u `app/components/ThemeScript.tsx`
sprečava blic pogrešne teme pri prvom učitavanju.

Light je default. Dark se aktivira preko `[data-theme="dark"]` na `<html>` elementu
i prepisuje sve CSS varijable u `app/globals.css` (vidi vrh fajla).

## Forma za upit

Komponenta: `app/components/InquiryForm.tsx`.
Server Action: `app/actions/inquiry.ts`.

Bez `RESEND_API_KEY`, server action samo loguje upit u konzolu (vidljiv u Vercel
Logs). Sa `RESEND_API_KEY`, šalje pravi mail na `INQUIRY_TO_EMAIL` (default
`bojansavic@ad-kraft.com`).

Vidi `.env.example` za sve varijable.

## Deploy na Vercel

1. Push repo na GitHub.
2. Na Vercel dashboardu klikni "New Project" → importuj repo → odaberi
   `next-app/` kao Root Directory.
3. Framework Preset: Next.js (auto-detektovano).
4. U **Environment Variables** dodaj (opcionalno za email):
   - `RESEND_API_KEY` — sa https://resend.com/api-keys
   - `INQUIRY_TO_EMAIL` (default `bojansavic@ad-kraft.com`)
   - `INQUIRY_FROM_EMAIL` (mora biti verifikovan u Resend-u)
5. Klikni Deploy. Build traje ~1 minut.

### Custom domena

Settings → Domains → Add. Vercel će dati DNS uputstva.

## Struktura

```
app/
  layout.tsx           Root layout (header + footer + theme script)
  page.tsx             Početna
  globals.css          Svi stilovi (light + dark override + form + lightbox)
  components/          Shared React komponente
  actions/             Server Actions (inquiry.ts)
  proizvodi/
    page.tsx           Listing kategorija
    [slug]/page.tsx    Detalj proizvoda (sa formom)
  kategorije/[slug]/   Listing modela u kategoriji
  brendovi/
    page.tsx           Listing brendova
    [slug]/page.tsx    Detalj brenda
  kontakt/             Kontakt + globalna forma
  o-nama/              O kompaniji
  servis/              Servis stranica
  vijesti/             Vijesti (placeholder)
  lager/               Lager (placeholder)
lib/
  types.ts             TS tipovi
  products.ts          Podaci o proizvodima
  categories.ts        Kategorije
  brands.ts            Brendovi
  nav.ts               Glavna navigacija
public/
  assets/              Sve slike i ikone iz originalnog sajta
```
