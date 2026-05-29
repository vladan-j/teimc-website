import Link from 'next/link';

export const metadata = { title: 'Vijesti' };

export default function VijestiPage() {
  return (
    <>
      <section className="phero phero-500">
        <div className="phero-bg">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="https://teimc.rs/images/slideshow/valjak_sajt.jpg" alt="" />
        </div>
        <div className="wrap">
          <nav className="crumb" aria-label="Breadcrumb">
            <Link href="/">Početna</Link>
            <span className="sep">/</span>
            <span className="here">Vijesti</span>
          </nav>
          <h1>
            Vijesti —<br />
            <em>regionalno tržište</em>
          </h1>
          <p className="lead">
            Najave novih modela, izvještaji sa sajmova, isporuke i servisne akcije —
            sve što se događa u TEI MC mreži.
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
            Vijesti su u pripremi. Pratite nas uskoro.
            <br />
            <Link
              href="/kontakt"
              style={{ color: 'var(--accent)', display: 'inline-block', marginTop: 12 }}
            >
              Prijavite se na newsletter →
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
