import Link from 'next/link';
import InquiryForm from '@/app/components/InquiryForm';

export const metadata = { title: 'Kontakt — TEI MC' };

const OFFICES = [
  {
    country: 'SRBIJA',
    city: 'Beograd',
    address: 'Aleksandra Sandića 16',
    phones: ['+381 11 2714 498', '+381 64 8228 372'],
  },
  {
    country: 'SRBIJA',
    city: 'Kruševac',
    address: 'Paranovačka 2/B',
    phones: ['+381 37 442 777'],
  },
  {
    country: 'BIH',
    city: 'Banja Luka',
    address: 'Vujinovići bb',
    phones: ['+387 51 388 360'],
  },
  {
    country: 'BIH',
    city: 'Sarajevo',
    address: 'Krivoglavci I 6',
    phones: ['+387 66 803 639', '+387 65 248 026'],
  },
  {
    country: 'HRVATSKA',
    city: 'Zagreb',
    address: 'Drenovac 13',
    phones: ['+385 91 490 0004'],
  },
  {
    country: 'S. MAKEDONIJA',
    city: 'Skoplje',
    address: '8-mi septemvri 42',
    phones: ['+389 2 3097 193'],
  },
];

export default function KontaktPage(props: { searchParams: Promise<{ inquiry?: string }> }) {
  return (
    <>
      <section className="phero phero-500">
        <div className="phero-bg">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="https://teimc.rs/images/slideshow/4180d_sajt.jpg" alt="" />
        </div>
        <div className="wrap">
          <nav className="crumb" aria-label="Breadcrumb">
            <Link href="/">Početna</Link>
            <span className="sep">/</span>
            <span className="here">Kontakt</span>
          </nav>
          <h1>
            Kontakt —<br /><em>šest kancelarija</em>
          </h1>
          <p className="lead">
            Stručni timovi za prodaju, servis i rezervne dijelove u šest gradova
            jugoistočne Evrope. Odgovor na upite u roku od jednog radnog dana.
          </p>
        </div>
      </section>

      <section style={{ padding: '90px 0 60px' }}>
        <div className="wrap">
          <div className="sec-head">
            <div>
              <div className="n">01 / KANCELARIJE</div>
              <h2>Gdje smo</h2>
            </div>
            <div />
            <div />
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
              gap: 2,
              background: 'var(--line)',
              border: '1px solid var(--line)',
            }}
          >
            {OFFICES.map((o, i) => (
              <div
                key={i}
                style={{
                  background: 'var(--bg)',
                  padding: '28px 26px',
                  minHeight: 180,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 8,
                }}
              >
                <h4
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: 10,
                    color: 'var(--accent)',
                    letterSpacing: '.16em',
                    margin: 0,
                  }}
                >
                  {o.country}
                </h4>
                <div
                  style={{
                    fontFamily: "'Barlow Condensed', sans-serif",
                    fontWeight: 700,
                    fontSize: 24,
                    textTransform: 'uppercase',
                  }}
                >
                  {o.city}
                </div>
                <p style={{ color: 'var(--ink-dim)', fontSize: 13, margin: 0 }}>
                  {o.address}
                </p>
                <div
                  style={{
                    marginTop: 'auto',
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: 13,
                  }}
                >
                  {o.phones.map((p) => (
                    <a
                      key={p}
                      href={`tel:${p.replace(/\s/g, '')}`}
                      style={{ display: 'block', color: 'var(--ink)' }}
                    >
                      {p}
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ padding: '60px 0 110px' }}>
        <div className="wrap">
          <div className="sec-head">
            <div>
              <div className="n">02 / UPIT</div>
              <h2>Pošaljite poruku</h2>
            </div>
            <div className="lead">
              Opišite vaš projekat, model koji vas zanima ili tip servisa — naš tim
              će vam odgovoriti sa konkretnom ponudom.
            </div>
            <div />
          </div>
          <InquiryForm />
        </div>
      </section>
    </>
  );
}
