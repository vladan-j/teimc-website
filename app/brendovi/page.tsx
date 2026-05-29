import Link from 'next/link';
import { BRANDS } from '@/lib/brands';

export const metadata = { title: 'Brendovi — partnerski proizvođači' };

export default function BrendoviPage() {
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
            <span className="here">Brendovi</span>
          </nav>
          <h1>
            Brendovi koje<br />
            <em>zastupamo</em>
          </h1>
          <p className="lead">
            Ekskluzivni regionalni distributer LiuGong, Dressta i Bell Equipment, uz
            dodatnu paletu specijalizovanih partnera za priključke, drobilice i
            finišere.
          </p>
        </div>
      </section>

      <section style={{ padding: '90px 0 110px' }}>
        <div className="wrap">
          <div className="sec-head">
            <div>
              <div className="n">01 / PARTNERI</div>
              <h2>Naši brendovi</h2>
            </div>
            <div className="lead">
              Sertifikovani prodajni i servisni partner — fabrička obuka, originalni
              rezervni dijelovi i tehnička podrška.
            </div>
            <div />
          </div>

          <div className="brands">
            {BRANDS.map((b, i) => (
              <Link
                key={b.slug}
                href={`/brendovi/${b.slug}`}
                className={`brand${i === 0 ? ' featured' : ''}`}
              >
                <div className="logo-slot">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={b.logo} alt={b.name} />
                </div>
                <div className="b-desc">{b.description}</div>
                <div className="b-bot">
                  <span className="yr">{b.established ? `EST. ${b.established}` : ''}</span>
                  <span className="lnk">Pregledaj →</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
