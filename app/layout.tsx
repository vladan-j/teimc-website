import type { Metadata } from 'next';
import './globals.css';
import Header from './components/Header';
import Footer from './components/Footer';
import ThemeScript from './components/ThemeScript';

export const metadata: Metadata = {
  metadataBase: new URL('https://teimc.example'),
  title: {
    default: 'TEI MC — Regionalni lider na tržištu građevinskih mašina',
    template: '%s · TEI MC',
  },
  description:
    'Ekskluzivni zastupnik LiuGong, Dressta i Bell za Srbiju, BiH, Hrvatsku, Crnu Goru, S. Makedoniju i Albaniju. Prodaja, lager i ovlašćeni servis građevinskih mašina.',
  openGraph: {
    siteName: 'TEI MC',
    locale: 'sr_Latn_RS',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="sr-Latn" data-theme="light" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@500;600;700;800;900&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;700&display=swap"
          rel="stylesheet"
        />
        <ThemeScript />
      </head>
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
