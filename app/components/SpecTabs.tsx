'use client';

import { useState } from 'react';
import type { SpecVariant } from '@/lib/types';

export default function SpecTabs({ variants }: { variants: SpecVariant[] }) {
  const [active, setActive] = useState(variants[0]?.id);
  if (!variants.length) return null;
  const activeVariant = variants.find((v) => v.id === active) ?? variants[0];

  return (
    <>
      <div className="stabs" role="tablist">
        {variants.map((v) => (
          <button
            key={v.id}
            type="button"
            className={`stab${active === v.id ? ' on' : ''}`}
            role="tab"
            aria-selected={active === v.id}
            onClick={() => setActive(v.id)}
          >
            {v.label}
            <span className="em">{v.emission}</span>
          </button>
        ))}
      </div>
      <div className="stable on" role="tabpanel">
        <div className="stable-grid">
          {activeVariant.rows.map((row, i) => (
            <div key={i} className={`stable-row${row.highlighted ? ' hi' : ''}`}>
              <span className="sk">{row.key}</span>
              <span className="sv">{row.value}</span>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
