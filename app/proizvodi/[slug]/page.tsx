import Link from 'next/link';
import { notFound } from 'next/navigation';
import { PRODUCTS, getProduct } from '@/lib/products';
import { getBrand } from '@/lib/brands';
import { getCategory } from '@/lib/categories';
import SpecTabs from '@/app/components/SpecTabs';
import Lightbox from '@/app/components/Lightbox';
import InquiryForm from '@/app/components/InquiryForm';

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

type Props = { params: Promise<{ slug: string }>; searchParams: Promise<{ inquiry?: string }> };

export async function generateMetadata(props: Props) {
  const { slug } = await props.params;
  const product = getProduct(slug);
  if (!product) return { title: 'Proizvod nije pronađen' };
  const brand = getBrand(product.brand);
  return {
    title: `${product.title} — ${product.categoryLabel}`,
    description: `${brand?.name ?? ''} ${product.title}. ${product.subtitle}. Zatražite ponudu, brošuru i konfiguraciju kod TEI MC.`,
  };
}

export default async function ProductPage(props: Props) {
  const { slug } = await props.params;
  const { inquiry } = await props.searchParams;
  const product = getProduct(slug);
  if (!product) notFound();

  const brand = getBrand(product.brand);
  const category = getCategory(product.category);

  return (
    <>
      <section className="prod-hero2">
        <span className="ph2-wm" aria-hidden="true">
          {product.title}
        </span>
        <div className="ph2-wrap">
          <div className="ph2-l">
            <nav className="crumb" aria-label="Breadcrumb">
              <Link href="/">Teimc</Link>
              <span className="sep">/</span>
              {brand ? (
                <Link href={`/brendovi/${brand.slug}`}>{brand.name}</Link>
              ) : (
                <span>—</span>
              )}
              <span className="sep">/</span>
              {category ? (
                <Link href={`/kategorije/${category.slug}`}>{category.name}</Link>
              ) : (
                <span>—</span>
              )}
              <span className="sep">/</span>
              <span className="here">{product.title}</span>
            </nav>

            <div className="ph2-mid">
              <div className="ph2-eyebrow">
                {brand ? <span className="ph2-brand">{brand.name}</span> : null}
                <span className="ph2-cat">{product.categoryLabel}</span>
              </div>
              <h1>
                {product.title}
                <span className="sub">{product.subtitle}</span>
              </h1>
              <div className="ph2-cta">
                <a href="#upit" className="btn primary">
                  Zatraži ponudu <span className="arr" />
                </a>
                {product.brochureUrl ? (
                  <a className="btn" href={product.brochureUrl} target="_blank" rel="noopener">
                    Preuzmi brošuru ↓
                  </a>
                ) : null}
              </div>
            </div>
          </div>
          <div className="ph2-r">
            <div className="photo">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={product.heroImage}
                alt={`${brand?.name ?? ''} ${product.title}`}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Key metrics strip */}
      <section className="km" style={{ padding: 0 }}>
        <div className="km-grid">
          {product.keyMetrics.map((m, i) => (
            <div key={i} className="km-cell">
              <div className="kmk">{m.label}</div>
              <div className="kmv">
                {m.value}
                {m.unit ? <span className="u">{m.unit}</span> : null}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Characteristics */}
      <section style={{ padding: '90px 0 70px' }}>
        <div className="wrap">
          <div className="sec-head">
            <div>
              <div className="n">01 / KARAKTERISTIKE PROIZVODA</div>
              <h2>
                Karakteristike
                <br />
                proizvoda
              </h2>
            </div>
            <div />
            <div />
          </div>

          <div className="charlist">
            {product.characteristics.map((c, i) => (
              <div
                key={i}
                className="ci"
                style={c.fullWidth ? { gridColumn: 'span 2' } : undefined}
              >
                <div className="n">{String(i + 1).padStart(2, '0')}</div>
                <p>{c.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Specification */}
      <section style={{ padding: '0 0 90px' }}>
        <div className="wrap">
          <div className="sec-head">
            <div>
              <div className="n">02 / SPECIFIKACIJA</div>
              <h2>Specifikacija</h2>
            </div>
            {product.specLead ? <div className="lead">{product.specLead}</div> : <div />}
            {product.brochureUrl ? (
              <a
                className="more mono btn"
                href={product.brochureUrl}
                target="_blank"
                rel="noopener"
                style={{ color: 'var(--accent)', padding: '12px 18px', fontWeight: 600 }}
              >
                PDF brošura ↓
              </a>
            ) : (
              <div />
            )}
          </div>

          <SpecTabs variants={product.specVariants} />
        </div>
      </section>

      {/* Gallery */}
      {product.gallery.length ? (
        <section style={{ padding: '0 0 90px' }}>
          <div className="wrap">
            <div className="sec-head">
              <div>
                <div className="n">03 / GALERIJA</div>
                <h2>U akciji</h2>
              </div>
              <div />
              <div />
            </div>
            <Lightbox
              images={product.gallery}
              title={`${brand?.name ?? ''} ${product.title} · U AKCIJI`}
            />
          </div>
        </section>
      ) : null}

      {/* Inquiry form */}
      <section style={{ padding: '0 0 110px' }} id="upit">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <div className="n">04 / UPIT</div>
              <h2>Zatraži ponudu</h2>
            </div>
            <div className="lead">
              Pošaljite upit i kontaktiraćemo vas sa konfiguracijom, terminima
              isporuke i mogućim opcijama finansiranja — odgovor u roku od jednog
              radnog dana.
            </div>
            <div />
          </div>
          {inquiry === 'sent' ? (
            <div
              className="iform-ok"
              style={{ maxWidth: 760, marginBottom: 18 }}
              role="status"
            >
              Hvala — vaš upit je primljen. Kontaktiraćemo vas u roku od jednog
              radnog dana.
            </div>
          ) : null}
          <InquiryForm
            productSlug={product.slug}
            productTitle={`${brand?.name ?? ''} ${product.title}`.trim()}
          />
        </div>
      </section>
    </>
  );
}
