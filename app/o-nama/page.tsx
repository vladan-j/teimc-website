import Link from 'next/link';

export const metadata = { title: 'O nama' };

export default function ONamaPage() {
  return (
    <>
      <section className="phero phero-500">
        <div className="phero-bg">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="https://teimc.rs/images/slideshow/950e_sajt.jpg" alt="" />
        </div>
        <div className="wrap">
          <nav className="crumb" aria-label="Breadcrumb">
            <Link href="/">Početna</Link>
            <span className="sep">/</span>
            <span className="here">O nama</span>
          </nav>
          <h1>
            35 godina —<br />
            <em>regionalni lider</em>
          </h1>
          <p className="lead">
            TEI MC posluje od 1991. godine. Ekskluzivni distributer LiuGong, Dressta
            i Bell Equipment za teritorije Srbije, BiH, Hrvatske, Crne Gore, Sjeverne
            Makedonije i Albanije.
          </p>
        </div>
      </section>

      <section style={{ padding: '90px 0 110px' }}>
        <div className="wrap">
          <div className="about">
            <div className="about-txt">
              <div className="kicker">PARTNER OD POVJERENJA</div>
              <h2>Mi smo TEI MC</h2>
              <p>
                <strong>TEI MC</strong> je vodeća kompanija u regionu za uvoz,
                distribuciju i servis građevinske, rudarske i komunalne
                mehanizacije. Naša mreža pokriva <strong>6 zemalja</strong>, a iza
                nas su <strong>tri i po decenije</strong> isporučenih projekata na
                terenima od kamenoloma do urbanih gradilišta.
              </p>
              <p>
                Sa fabričkom sertifikacijom i kontinuiranom obukom servisera, mi smo
                jedini partner kojem morate vjerovati za cijeli životni vijek mašine
                — od konfiguracije i isporuke, preko redovnog održavanja, do
                originalnih rezervnih dijelova i remonta.
              </p>
              <ul>
                <li>
                  <span className="y">1991</span>
                  <span className="t">Osnivanje kompanije u Beogradu</span>
                </li>
                <li>
                  <span className="y">2003</span>
                  <span className="t">Otvaranje predstavništva u Banja Luci</span>
                </li>
                <li>
                  <span className="y">2008</span>
                  <span className="t">Ekskluzivna distribucija LiuGong asortimana</span>
                </li>
                <li>
                  <span className="y">2015</span>
                  <span className="t">Dressta i Bell Equipment u portfoliu</span>
                </li>
                <li>
                  <span className="y">2024</span>
                  <span className="t">Pokrivenost 6 zemalja jugoistočne Evrope</span>
                </li>
              </ul>
              <Link href="/kontakt" className="btn primary">
                Kontaktirajte nas <span className="arr" />
              </Link>
            </div>
            <div className="about-img">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="https://teimc.rs/images/slideshow/9018f_sajt.jpg" alt="TEI MC u akciji" />
              <div className="badge">
                <span className="n">35</span>
                <span>
                  godina<br />iskustva
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
