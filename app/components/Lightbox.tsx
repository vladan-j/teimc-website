'use client';

import { useCallback, useEffect, useState } from 'react';
import type { GalleryImage } from '@/lib/types';

export default function Lightbox({
  images,
  title,
}: {
  images: GalleryImage[];
  title: string;
}) {
  const [open, setOpen] = useState<number | null>(null);

  const close = useCallback(() => setOpen(null), []);
  const prev = useCallback(
    () => setOpen((i) => (i == null ? null : (i - 1 + images.length) % images.length)),
    [images.length],
  );
  const next = useCallback(
    () => setOpen((i) => (i == null ? null : (i + 1) % images.length)),
    [images.length],
  );

  useEffect(() => {
    if (open == null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
      else if (e.key === 'ArrowLeft') prev();
      else if (e.key === 'ArrowRight') next();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, close, prev, next]);

  return (
    <>
      <div className="bgal">
        {images.map((img, i) => (
          <button
            key={i}
            type="button"
            className="bg"
            onClick={() => setOpen(i)}
            aria-label={img.alt}
          >
            <span className="gi">{String(i + 1).padStart(2, '0')}</span>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={img.src} alt={img.alt} />
          </button>
        ))}
      </div>

      {open != null ? (
        <div className="lbx" role="dialog" aria-modal="true" aria-label={`Galerija — ${title}`}>
          <button className="lbx-close" aria-label="Zatvori" onClick={close}>
            ×
          </button>
          <button className="lbx-nav prev" aria-label="Prethodna" onClick={prev}>
            ‹
          </button>
          <button className="lbx-nav next" aria-label="Sljedeća" onClick={next}>
            ›
          </button>
          <div className="lbx-stage">
            <div className="lbx-frame">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={images[open].src} alt={images[open].alt} />
            </div>
            <div className="lbx-meta">
              <span className="mono">
                {String(open + 1).padStart(2, '0')} / {String(images.length).padStart(2, '0')}
              </span>
              <span className="mono">{title}</span>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
