import Link from 'next/link';
import HeroSlider from './components/HeroSlider';
import { CATEGORIES } from '@/lib/categories';
import { BRANDS } from '@/lib/brands';
import { PRODUCTS } from '@/lib/products';

const APPLICATIONS = [
  'Građevinarstvo',
  'Rudarstvo',
  'Kamenolomi',
  'Putevi i infrastruktura',
  'Komunalije',
  'Poljoprivreda',
  'Šumarstvo',
  'Luke i logistika',
  'Uređenje terena',
  'Rušenje',
];

const STATS = [
  { sm: '01 / ISKUSTVO', val: '35', sfx: 'godina', lbl: 'iskustva u regionu od 1991.' },
  { sm: '02 / TRŽIŠTA', val: '6', sfx: 'zemalja', lbl: 'jugoistočne Evrope' },
  { sm: '03 / ASORTIMAN', val: '12', sfx: 'familija', lbl: 'mašina u asortimanu' },
  { sm: '04 / PODRŠKA', val: '24/7', sfx: '', lbl: 'terenska podrška i servis' },
];

export default function Home() {
  return (
    <>
      <section className="hero" id="hero">
        <HeroSlider />
        <div className="slide-label">REGIONALNI LIDER · 1991 — 2026</div>
        <div className="hero-inner">
          <div className="wrap">
            <div className="eyebrow">
              <span className="dot" />
              <span className="tag">35 godina iskustva · 6 tržišta</span>
            </div>
            <h1 className="hero-t">
              Regionalni lider
              <br />
              na tržištu <em>građevinskih</em> mašina
            </h1>
            <p className="hero-sub">
              Ekskluzivni zastupnik i distributer svjetski poznatih proizvođača
              građevinske i rudarske mehanizacije — LiuGong, Dressta, Bell — za
              teritorije Srbije, BiH, Hrvatske, Sjeverne Makedonije, Crne Gore i
              Albanije.
            </p>
            <div className="hero-cta">
              <Link href="/proizvodi" className="btn primary">
                Istraži proizvode <span className="arr" />
              </Link>
              <Link href="/servis" className="btn">
                Zakaži servis
              </Link>
            </div>
          </div>
        </div>
        <div className="scroll-hint">
          <span>Skroluj</span>
          <span className="ln" />
        </div>
      </section>

      <section style={{ paddingTop: 0, paddingBottom: 0, background: 'var(--bg)' }}>
        <div className="pillars-wrap">
          <div className="pillars">
            <Link href="/proizvodi" className="pillar">
              <div>
                <div className="num">01 / PONUDA</div>
                <h3>Proizvodi</h3>
                <p>
                  Kompletna linija bagera, utovarivača, buldožera, dampera i opreme
                  za rudarstvo i građevinarstvo.
                </p>
              </div>
              <div className="p-arr">↗</div>
              <div className="pillar-art">
                {[30, 55, 40, 70, 50, 85, 60, 95, 75, 100].map((h, i) => (
                  <div key={i} className="bar" style={{ height: `${h}%` }} />
                ))}
              </div>
            </Link>
            <Link href="/lager" className="pillar">
              <div>
                <div className="num">02 / DOSTUPNO</div>
                <h3>Lager</h3>
                <p>
                  Mašine i rezervni dijelovi na zalihi — spremni za isporuku u
                  najkraćem roku.
                </p>
              </div>
              <div className="p-arr">↗</div>
              <div className="pillar-art">
                {[90, 60, 100, 45, 80, 70, 95, 55, 85, 40].map((h, i) => (
                  <div key={i} className="bar" style={{ height: `${h}%` }} />
                ))}
              </div>
            </Link>
            <Link href="/servis" className="pillar">
              <div>
                <div className="num">03 / PODRŠKA</div>
                <h3>Servis</h3>
                <p>
                  Ovlašteni servis, originalni rezervni dijelovi i terenska
                  intervencija na čitavom regionu.
                </p>
              </div>
              <div className="p-arr">↗</div>
              <div className="pillar-art">
                {[50, 75, 60, 90, 65, 80, 100, 70, 85, 95].map((h, i) => (
                  <div key={i} className="bar" style={{ height: `${h}%` }} />
                ))}
              </div>
            </Link>
          </div>
        </div>
      </section>

      <section className="apps">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <div className="n">02 / PRIMJENE</div>
              <h2>
                Za sve industrije.<br />Za svaki teren.
              </h2>
            </div>
            <div className="lead">
              Od kamenoloma i rudnika do urbanih gradilišta i komunalnih projekata —
              naše mašine rade u svim uslovima jugoistočne Evrope.
            </div>
            <Link className="more mono" href="/proizvodi" style={{ color: 'var(--accent)' }}>
              Sve primjene →
            </Link>
          </div>
        </div>
        <div className="apps-grid">
          {APPLICATIONS.map((name, i) => (
            <div key={name} className="app">
              <div className="ic" aria-hidden="true">◆</div>
              <div className="nm">{name}</div>
              <div className="idx">{String(i + 1).padStart(2, '0')}</div>
            </div>
          ))}
        </div>
      </section>

      <section>
        <div className="wrap">
          <div className="sec-head">
            <div>
              <div className="n">03 / ASORTIMAN</div>
              <h2>
                Najtraženiji<br />modeli
              </h2>
            </div>
            <div className="lead">
              Izaberite kategoriju ili konkretan model — kompletne specifikacije,
              brošure i ponuda dostupni su odmah.
            </div>
            <Link className="more mono" href="/proizvodi" style={{ color: 'var(--accent)' }}>
              Cio asortiman →
            </Link>
          </div>

          <div className="machines">
            {PRODUCTS.map((p) => (
              <Link key={p.slug} href={`/proizvodi/${p.slug}`} className="mcard">
                <div className="img">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.heroImage} alt={p.title} />
                </div>
                <div className="info">
                  <div className="top-row">
                    <span className="cat">{p.categoryLabel}</span>
                  </div>
                  <div>
                    <h3>{p.title}</h3>
                    <div className="mdet">
                      <span className="sp">{p.subtitle}</span>
                      <span className="go" />
                    </div>
                  </div>
                </div>
              </Link>
            ))}
            {CATEGORIES.slice(0, Math.max(0, 4 - PRODUCTS.length)).map((c) => (
              <Link key={c.slug} href={`/kategorije/${c.slug}`} className="mcard">
                <div className="img">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="https://teimc.rs/images/slideshow/9018f_sajt.jpg" alt="" />
                </div>
                <div className="info">
                  <div className="top-row">
                    <span className="cat">{c.name}</span>
                  </div>
                  <div>
                    <h3>{c.name}</h3>
                    <div className="mdet">
                      <span className="sp">{c.productCount} modela</span>
                      <span className="go" />
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="brands-sec">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <div className="n">04 / BRENDOVI</div>
              <h2>
                Brendovi koje<br />zastupamo.
              </h2>
            </div>
            <div className="lead">
              Sertifikovani distributer i serviser svjetskih proizvođača
              građevinske i rudarske mehanizacije.
            </div>
            <Link className="more mono" href="/brendovi" style={{ color: 'var(--accent)' }}>
              Svi brendovi →
            </Link>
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
                  <span className="yr">EST. {b.established}</span>
                  <span className="lnk">Pregledaj →</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="stats-sec">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <div className="n">05 / BROJKE</div>
              <h2>Cifrom rečeno.</h2>
            </div>
            <div className="lead">
              Tri i po decenije, šest tržišta, dvanaest familija mašina — i tim koji
              radi 24/7 da to sve drži u pogonu.
            </div>
            <div />
          </div>
          <div className="stats">
            {STATS.map((s, i) => (
              <div key={i} className="stat">
                <div className="sm">{s.sm}</div>
                <div className="val">
                  {s.val}
                  {s.sfx ? <span className="sfx">{s.sfx}</span> : null}
                </div>
                <div className="lbl">{s.lbl}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="support">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <div className="n">06 / PODRŠKA</div>
              <h2>
                Cio životni vijek<br />vaše mašine.
              </h2>
            </div>
            <div className="lead">
              Od prve isporuke do remonta — naš tim je uz vas svaki kilometar i sat
              rada mašine.
            </div>
            <div />
          </div>

          <div className="sup-grid">
            <Link href="/servis" className="sup">
              <div className="sn">01 / SERVIS</div>
              <h3>Ovlašteni servis</h3>
              <p>
                Obučeni tehničari, fabrička sertifikacija i terenska intervencija u
                cijelom regionu.
              </p>
              <div className="sup-go">Zakaži →</div>
            </Link>
            <Link href="/lager" className="sup">
              <div className="sn">02 / DIJELOVI</div>
              <h3>Originalni dijelovi</h3>
              <p>
                Sopstveni lager u tri zemlje. Kratki rokovi isporuke, kompletni
                servisni kompleti.
              </p>
              <div className="sup-go">Katalog →</div>
            </Link>
            <Link href="/kontakt" className="sup">
              <div className="sn">03 / SAVJET</div>
              <h3>Stručni izbor</h3>
              <p>
                Konfiguracija mašine, izbor priključaka, finansiranje — savjetujemo
                vas prije i poslije kupovine.
              </p>
              <div className="sup-go">Kontakt →</div>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
