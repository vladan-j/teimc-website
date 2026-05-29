import Link from 'next/link';

export const metadata = { title: 'Servis i podrška' };

const PILLARS = [
  {
    n: '01',
    title: 'Ovlašteni servis',
    desc: 'Obučeni i sertifikovani tehničari na svim našim lokacijama. Garantni i van-garantni rad — uz originalne dijelove i fabričke procedure.',
  },
  {
    n: '02',
    title: 'Terenska intervencija',
    desc: '24/7 mobilne ekipe sa vozilima opremljenim za dijagnostiku i sitne popravke na samom gradilištu — bez transporta mašine.',
  },
  {
    n: '03',
    title: 'Originalni rezervni dijelovi',
    desc: 'Sopstveni lager LiuGong, Dressta i Bell dijelova u tri zemlje. Kratki rokovi isporuke, kompletni servisni kompleti.',
  },
];

export default function ServisPage() {
  return (
    <>
      <section className="phero phero-500">
        <div className="phero-bg">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="https://teimc.rs/images/slideshow/877h_sajt.jpg" alt="" />
        </div>
        <div className="wrap">
          <nav className="crumb" aria-label="Breadcrumb">
            <Link href="/">Početna</Link>
            <span className="sep">/</span>
            <span className="here">Servis</span>
          </nav>
          <h1>
            Servis —<br />
            <em>cio životni vijek mašine</em>
          </h1>
          <p className="lead">
            Od garantnog perioda do remonta — naš servis prati vašu mašinu cijeli
            životni vijek, uz originalne dijelove i fabričke standarde.
          </p>
        </div>
      </section>

      <section className="svc-band" style={{ padding: 0 }}>
        <div className="svc-grid">
          {PILLARS.map((p) => (
            <div key={p.n} className="svc">
              <div className="seb">
                {p.n} / {p.title.toUpperCase()}
              </div>
              <h3>{p.title}</h3>
              <p>{p.desc}</p>
              <Link href="/kontakt" className="sgo">
                Zatraži ponudu →
              </Link>
            </div>
          ))}
        </div>
      </section>

      <section style={{ padding: '90px 0 110px' }}>
        <div className="wrap">
          <div className="sec-head">
            <div>
              <div className="n">02 / KONTAKT</div>
              <h2>Zakaži servis</h2>
            </div>
            <div className="lead">
              Najbrži način da rezervišete servis — pozovite centralu ili pošaljite
              zahtjev sa našeg kontakt formulara.
            </div>
            <Link href="/kontakt" className="more mono btn">
              Otvori kontakt →
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
