import Link from 'next/link';
import { notFound } from 'next/navigation';
import { CATEGORIES, getCategory } from '@/lib/categories';
import { productsByCategory } from '@/lib/products';
import { getBrand } from '@/lib/brands';

export function generateStaticParams() {
  return CATEGORIES.map((c) => ({ slug: c.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata(props: Props) {
  const { slug } = await props.params;
  const c = getCategory(slug);
  return c
    ? { title: c.name, description: c.description }
    : { title: 'Kategorija nije pronađena' };
}

export default async function CategoryPage(props: Props) {
  const { slug } = await props.params;
  const category = getCategory(slug);
  if (!category) notFound();

  const products = productsByCategory(slug);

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
            <Link href="/proizvodi">Proizvodi</Link>
            <span className="sep">/</span>
            <span className="here">{category.name}</span>
          </nav>
          <h1>{category.name}</h1>
          {category.description ? <p className="lead">{category.description}</p> : null}
        </div>
      </section>

      <section style={{ padding: '90px 0 110px' }}>
        <div className="wrap">
          <div className="kc-layout">
            <aside className="kc-side" aria-label="Kategorije">
              <div className="ksh">Sve kategorije</div>
              {CATEGORIES.map((c) => (
                <Link
                  key={c.slug}
                  href={`/kategorije/${c.slug}`}
                  className={c.slug === category.slug ? 'active' : ''}
                >
                  {c.name} <span className="ct">{String(c.productCount).padStart(2, '0')}</span>
                </Link>
              ))}
            </aside>

            <div>
              <div className="kc-toolbar">
                <span className="kc-lbl">Filter</span>
                <button className="on">Svi</button>
                <button>LiuGong</button>
                <button>Dressta</button>
                <button>Bell</button>
                <span className="kc-count">
                  {products.length} {products.length === 1 ? 'model' : 'modela'}
                </span>
              </div>

              {products.length === 0 ? (
                <div
                  style={{
                    padding: '60px 40px',
                    border: '1px dashed var(--line)',
                    color: 'var(--ink-muted)',
                    textAlign: 'center',
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: 13,
                    letterSpacing: '.1em',
                  }}
                >
                  Modeli za ovu kategoriju biće uskoro dostupni.
                  <br />
                  <Link
                    href="/kontakt"
                    style={{ color: 'var(--accent)', marginTop: 12, display: 'inline-block' }}
                  >
                    Kontaktirajte nas za ponudu →
                  </Link>
                </div>
              ) : (
                <div className="kc-grid">
                  {products.map((p) => {
                    const brand = getBrand(p.brand);
                    return (
                      <Link key={p.slug} href={`/proizvodi/${p.slug}`} className="kprod">
                        <div className="kimg">
                          <span className="ktag">{brand?.name ?? ''}</span>
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src={p.heroImage} alt={p.title} />
                        </div>
                        <div className="khead">
                          <h3>{p.title}</h3>
                          <span className="karr" />
                        </div>
                        <div className="kspecs">
                          {(p.thumbSpecs ?? []).map((s, i) => (
                            <div key={i} className="kspec">
                              <div className="kk">{s.label}</div>
                              <div className="kv">{s.value}</div>
                            </div>
                          ))}
                        </div>
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
