import Link from 'next/link';

export const metadata = { title: 'Lager — dostupne mašine' };

export default function LagerPage() {
  return (
    <>
      <section className="phero phero-500">
        <div className="phero-bg">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="https://teimc.rs/images/slideshow/9018f_sajt.jpg" alt="" />
        </div>
        <div className="wrap">
          <nav className="crumb" aria-label="Breadcrumb">
            <Link href="/">Početna</Link>
            <span className="sep">/</span>
            <span className="here">Lager</span>
          </nav>
          <h1>
            Lager —<br />
            <em>mašine spremne za isporuku</em>
          </h1>
          <p className="lead">
            Mašine, priključci i originalni rezervni dijelovi na zalihi — spremni za
            isporuku u najkraćem roku, bez dugih čekanja na uvoz.
          </p>
        </div>
      </section>

      <section style={{ padding: '90px 0 110px' }}>
        <div className="wrap">
          <div
            style={{
              padding: '60px 40px',
              border: '1px dashed var(--line)',
              textAlign: 'center',
              color: 'var(--ink-muted)',
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 13,
              letterSpacing: '.1em',
            }}
          >
            Lager pregled u pripremi.
            <br />
            <Link
              href="/kontakt"
              style={{ color: 'var(--accent)', display: 'inline-block', marginTop: 12 }}
            >
              Provjerite trenutnu dostupnost →
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
