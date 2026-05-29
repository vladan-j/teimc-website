import Link from 'next/link';
import { NAV_ITEMS } from '@/lib/nav';

export default function Footer() {
  return (
    <footer className="site">
      <div className="wrap">
        <div className="contacts">
          <div className="fblock fbrand">
            <Link className="logo logo-wrap" href="/" aria-label="TEI MC">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                className="logo-img"
                src="/assets/teimc-logo-02.png"
                alt="TEI MC"
                style={{ height: 48 }}
              />
              <span className="logo-sub">MINING &amp; CONSTRUCTION</span>
            </Link>
            <p>
              Regionalni lider u prodaji i servisu građevinskih mašina — u 6 država
              jugoistočne Evrope od 1991.
            </p>
            <form className="newsl" action="/api/subscribe" method="post">
              <input type="email" name="email" placeholder="E-mail adresa" required />
              <button type="submit">Prijavi se</button>
            </form>
          </div>

          <div className="fblock">
            <h4>SRBIJA</h4>
            <div className="ofs">Beograd</div>
            <p className="addr">Aleksandra Sandića 16</p>
            <div className="tel">
              <a href="tel:+381112714498">+381 11 2714 498</a>
              <a href="tel:+381648228372">+381 64 8228 372</a>
            </div>
            <div className="ofs" style={{ marginTop: 22 }}>
              Kruševac
            </div>
            <p className="addr">Paranovačka 2/B</p>
            <div className="tel">
              <a href="tel:+38137442777">+381 37 442 777</a>
            </div>
          </div>

          <div className="fblock">
            <h4>BIH</h4>
            <div className="ofs">Banja Luka</div>
            <p className="addr">Vujinovići bb</p>
            <div className="tel">
              <a href="tel:+38751388360">+387 51 388 360</a>
            </div>
            <div className="ofs" style={{ marginTop: 22 }}>
              Sarajevo
            </div>
            <p className="addr">Krivoglavci I 6</p>
            <div className="tel">
              <a href="tel:+38766803639">+387 66 803 639</a>
              <a href="tel:+38765248026">+387 65 248 026</a>
            </div>
          </div>

          <div className="fblock">
            <h4>HRVATSKA</h4>
            <div className="ofs">Zagreb</div>
            <p className="addr">Drenovac 13</p>
            <div className="tel">
              <a href="tel:+385914900004">+385 91 490 0004</a>
            </div>
            <h4 style={{ marginTop: 30 }}>S. MAKEDONIJA</h4>
            <div className="ofs">Skoplje</div>
            <p className="addr">8-mi septemvri 42</p>
            <div className="tel">
              <a href="tel:+38923097193">+389 2 3097 193</a>
            </div>
          </div>

          <div className="fblock">
            <h4>NAVIGACIJA</h4>
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: 8,
                fontSize: 13,
              }}
            >
              {NAV_ITEMS.filter((i) => i.href !== '/').map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  style={{ color: 'var(--ink-on-dark-dim)' }}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div className="bottombar">
          <div>© {new Date().getFullYear()} TEI MC · Mining &amp; Construction d.o.o.</div>
          <div style={{ display: 'flex', gap: 24 }}>
            <Link href="/politika-privatnosti">Politika privatnosti</Link>
            <Link href="/kolacici">Kolačići</Link>
            <Link href="/karijera">Karijera</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
