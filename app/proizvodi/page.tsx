import Link from 'next/link';
import { CATEGORIES } from '@/lib/categories';

export const metadata = { title: 'Proizvodi — građevinske mašine' };

const CATEGORY_VISUALS: Record<
  string,
  { img: string; brands: string; meta: string }
> = {
  utovarivaci: {
    img: 'https://teimc.rs/images/slideshow/877h_sajt.jpg',
    brands: 'LIUGONG',
    meta: '11 — 31 t · 102 — 262 kW',
  },
  bageri: {
    img: 'https://teimc.rs/images/slideshow/9018f_sajt.jpg',
    brands: 'LIUGONG',
    meta: '1,8 — 95 t',
  },
  buldozeri: {
    img: 'https://teimc.rs/images/slideshow/4180d_sajt.jpg',
    brands: 'DRESSTA · LIUGONG',
    meta: 'CRAWLER · 90 — 520 hp',
  },
  'mini-utovarivaci': {
    img: 'https://teimc.rs/images/slideshow/909-ecr_sajt.jpg',
    brands: 'LIUGONG',
    meta: '0,5 — 1 t · SKID STEER',
  },
  kombinirke: {
    img: 'https://teimc.rs/images/slideshow/950e_sajt.jpg',
    brands: 'LIUGONG',
    meta: 'BACKHOE LOADER',
  },
  valjci: {
    img: 'https://teimc.rs/images/slideshow/valjak_sajt.jpg',
    brands: 'LIUGONG',
    meta: '8 — 26 t',
  },
  grejderi: {
    img: 'https://teimc.rs/images/slideshow/4180d_sajt.jpg',
    brands: 'LIUGONG',
    meta: 'MOTOR GRADER',
  },
  viljuskari: {
    img: 'https://teimc.rs/images/slideshow/viljuskar2.jpg',
    brands: 'LIUGONG',
    meta: '1 — 25 t',
  },
  'zglobni-damperi': {
    img: 'https://teimc.rs/images/slideshow/bell-pocetna.jpg',
    brands: 'BELL',
    meta: '25 — 50 t · ADT',
  },
  'hidraulicni-cekici': {
    img: 'https://teimc.rs/images/slideshow/909-ecr_sajt.jpg',
    brands: 'POQUTEC · NOAHTECH',
    meta: '100 — 7 500 kg',
  },
  'drobilice-sita': {
    img: 'https://teimc.rs/images/2020/08/08/sbm1.png',
    brands: 'SBM',
    meta: 'JAW · IMPACT · SCREEN',
  },
  'betonski-finiseri': {
    img: 'https://teimc.rs/images/slideshow/950e_sajt.jpg',
    brands: 'GOMACO',
    meta: 'SLIPFORM · PAVERS',
  },
};

export default function ProizvodiPage() {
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
            <span className="here">Proizvodi</span>
          </nav>
          <h1>
            Proizvodi —<br />
            <em>građevinske mašine</em>
          </h1>
          <p className="lead">
            Kompletan asortiman teške mehanizacije sedam svjetskih proizvođača —
            od kompaktnih utovarivača do bagera od 95 tona, raspoređen u dvanaest
            familija mašina za sve primjene u regionu.
          </p>
        </div>
      </section>

      <section style={{ padding: '100px 0 110px' }}>
        <div className="wrap">
          <div className="sec-head">
            <div>
              <div className="n">01 / ASORTIMAN</div>
              <h2>
                Dvanaest familija
                <br />
                jedan partner.
              </h2>
            </div>
            <div className="lead">
              Izaberite kategoriju mašine da vidite sve modele i njihove tehničke
              karakteristike. Svaka mašina dolazi sa kompletnom regionalnom
              podrškom — ovlašteni servis, originalni rezervni dijelovi i terenska
              intervencija.
            </div>
            <Link
              className="more mono btn"
              href="/brendovi"
              style={{ color: 'var(--ink)', padding: '12px 18px' }}
            >
              Pregled po brendu →
            </Link>
          </div>

          <div className="cgrid">
            {CATEGORIES.map((c, i) => {
              const v = CATEGORY_VISUALS[c.slug];
              return (
                <Link key={c.slug} className="ccell" href={`/kategorije/${c.slug}`}>
                  <div className="ctop">
                    <span>
                      {String(i + 1).padStart(2, '0')} / {String(CATEGORIES.length).padStart(2, '0')}
                    </span>
                    <span>{v?.brands ?? ''}</span>
                  </div>
                  <div className="cimgwrap">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    {v?.img ? <img src={v.img} alt={c.name} /> : null}
                  </div>
                  <div className="cbody">
                    <h3>
                      {c.name} <span className="arr" aria-hidden="true"></span>
                    </h3>
                    <div className="cmeta">
                      <span className="ck">{c.productCount} modela</span>
                      <span className="cv">{v?.meta}</span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <ServiceBand />
    </>
  );
}

function ServiceBand() {
  return (
    <section className="svc-band" style={{ padding: 0 }}>
      <div className="svc-grid">
        <Link className="svc" href="/servis">
          <div className="seb">01 / SERVIS</div>
          <h3>Ovlašteni servis</h3>
          <p>
            Obučeni tehničari, terenska intervencija i redovno održavanje na celoj
            teritoriji regiona — Beograd, Banja Luka, Zagreb, Skoplje.
          </p>
          <div className="sgo">Zakaži servis →</div>
        </Link>
        <Link className="svc" href="/lager">
          <div className="seb">02 / DIJELOVI</div>
          <h3>Originalni rezervni dijelovi</h3>
          <p>
            Sopstveni lager LiuGong, Dressta i Bell dijelova u tri zemlje — kratki
            rokovi isporuke i kompletni servisni kompleti.
          </p>
          <div className="sgo">Pretraži katalog →</div>
        </Link>
        <Link className="svc" href="/kontakt">
          <div className="seb">03 / OBUKA</div>
          <h3>Obuka operatera</h3>
          <p>
            Praktične radionice na realnim mašinama i fabričke sertifikacije — od
            osnovne obuke do specijalističkih programa.
          </p>
          <div className="sgo">Prijavi se →</div>
        </Link>
      </div>
    </section>
  );
}
