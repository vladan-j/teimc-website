import Link from 'next/link';
import { notFound } from 'next/navigation';
import { BRANDS, getBrand } from '@/lib/brands';
import { productsByBrand } from '@/lib/products';
import { getCategory, CATEGORIES } from '@/lib/categories';

export function generateStaticParams() {
  return BRANDS.map((b) => ({ slug: b.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata(props: Props) {
  const { slug } = await props.params;
  const b = getBrand(slug);
  return b
    ? { title: `${b.name} — modeli i specifikacije`, description: b.description }
    : { title: 'Brend nije pronađen' };
}

export default async function BrandPage(props: Props) {
  const { slug } = await props.params;
  const brand = getBrand(slug);
  if (!brand) notFound();

  const products = productsByBrand(slug);
  const categoriesForBrand = CATEGORIES.filter((c) =>
    products.some((p) => p.category === c.slug),
  );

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
            <Link href="/brendovi">Brendovi</Link>
            <span className="sep">/</span>
            <span className="here">{brand.name}</span>
          </nav>
          <h1>
            {brand.name}{' '}
            {brand.established ? <em>· EST. {brand.established}</em> : null}
          </h1>
          {brand.description ? <p className="lead">{brand.description}</p> : null}
        </div>
      </section>

      <section style={{ padding: '90px 0 110px' }}>
        <div className="wrap">
          <div className="sec-head">
            <div>
              <div className="n">01 / KATEGORIJE</div>
              <h2>
                {brand.name}
                <br />
                asortiman
              </h2>
            </div>
            {brand.tagline ? <div className="lead">{brand.tagline}</div> : <div />}
            <div />
          </div>

          {categoriesForBrand.length === 0 ? (
            <div
              style={{
                padding: '60px 40px',
                border: '1px dashed var(--line)',
                color: 'var(--ink-muted)',
                textAlign: 'center',
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: 13,
              }}
            >
              Asortiman u pripremi — kontaktirajte nas za detalje.
            </div>
          ) : (
            <div className="brands">
              {categoriesForBrand.map((c) => (
                <Link key={c.slug} href={`/kategorije/${c.slug}`} className="brand">
                  <div className="logo-slot">
                    <span
                      style={{
                        fontFamily: "'Barlow Condensed', sans-serif",
                        fontWeight: 800,
                        fontSize: 28,
                        textTransform: 'uppercase',
                        letterSpacing: '-.005em',
                      }}
                    >
                      {c.name}
                    </span>
                  </div>
                  <div className="b-desc">{c.description}</div>
                  <div className="b-bot">
                    <span className="yr">{c.productCount} modela</span>
                    <span className="lnk">Pregledaj →</span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {products.length > 0 ? (
        <section style={{ padding: '0 0 110px' }}>
          <div className="wrap">
            <div className="sec-head">
              <div>
                <div className="n">02 / MODELI</div>
                <h2>Istakni model</h2>
              </div>
              <div className="lead">Najtraženiji modeli iz {brand.name} asortimana.</div>
              <div />
            </div>
            <div className="kc-grid">
              {products.map((p) => (
                <Link key={p.slug} href={`/proizvodi/${p.slug}`} className="kprod">
                  <div className="kimg">
                    <span className="ktag">
                      {getCategory(p.category)?.name ?? ''}
                    </span>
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
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </>
  );
}
