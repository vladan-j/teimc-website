'use client';

import { useEffect, useState } from 'react';

const SLIDES = [
  { src: 'https://teimc.rs/images/slideshow/9018f_sajt.jpg' },
  { src: 'https://teimc.rs/images/slideshow/877h_sajt.jpg' },
  { src: 'https://teimc.rs/images/slideshow/valjak_sajt.jpg' },
  { src: 'https://teimc.rs/images/slideshow/4180d_sajt.jpg' },
  { src: 'https://teimc.rs/images/slideshow/950e_sajt.jpg' },
  { src: 'https://teimc.rs/images/slideshow/bell-pocetna.jpg' },
];

export default function HeroSlider() {
  const [i, setI] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setI((c) => (c + 1) % SLIDES.length), 5500);
    return () => clearInterval(id);
  }, []);

  return (
    <>
      <div className="slides">
        {SLIDES.map((s, n) => (
          <div key={n} className={`slide${n === i ? ' on' : ''}`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={s.src} alt="" />
          </div>
        ))}
      </div>
      <div className="hero-rail">
        <div className="counter">
          <b>{String(i + 1).padStart(2, '0')}</b>
          <span style={{ color: 'var(--line-dark)', margin: '0 6px' }}>/</span>{' '}
          {String(SLIDES.length).padStart(2, '0')}
        </div>
        <div className="pag">
          {SLIDES.map((_, n) => (
            <button
              key={n}
              type="button"
              className={n === i ? 'on' : ''}
              aria-label={`Slajd ${n + 1}`}
              onClick={() => setI(n)}
            />
          ))}
        </div>
      </div>
    </>
  );
}
