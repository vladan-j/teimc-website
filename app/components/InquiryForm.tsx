'use client';

import { useActionState } from 'react';
import { submitInquiry, type InquiryResult } from '../actions/inquiry';

const initialState: InquiryResult | null = null;

export default function InquiryForm({
  productSlug,
  productTitle,
  presetMessage,
  compact = false,
}: {
  productSlug?: string;
  productTitle?: string;
  presetMessage?: string;
  compact?: boolean;
}) {
  const [state, formAction, isPending] = useActionState(submitInquiry, initialState);

  return (
    <form className={`iform${compact ? ' iform-compact' : ''}`} action={formAction} noValidate>
      {productSlug ? <input type="hidden" name="product" value={productSlug} /> : null}
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        style={{ position: 'absolute', left: '-9999px', width: 1, height: 1, opacity: 0 }}
        aria-hidden="true"
      />
      <div className="iform-grid">
        <label className="ifld">
          <span>Ime i prezime *</span>
          <input type="text" name="name" required autoComplete="name" />
        </label>
        <label className="ifld">
          <span>E-mail *</span>
          <input type="email" name="email" required autoComplete="email" />
        </label>
        <label className="ifld">
          <span>Telefon</span>
          <input type="tel" name="phone" autoComplete="tel" placeholder="+381 …" />
        </label>
        <label className="ifld">
          <span>Firma</span>
          <input type="text" name="company" autoComplete="organization" />
        </label>
      </div>
      <label className="ifld">
        <span>Poruka *</span>
        <textarea
          name="message"
          required
          rows={5}
          defaultValue={
            presetMessage ?? (productTitle ? `Zanima me ponuda za ${productTitle}.` : '')
          }
        />
      </label>

      <div className="iform-foot">
        <button type="submit" className="btn primary" disabled={isPending}>
          {isPending ? 'Šaljem…' : 'Pošalji upit'} <span className="arr" />
        </button>
        <span className="iform-note">Odgovor u roku od jednog radnog dana.</span>
      </div>

      {state && !state.ok ? <div className="iform-error">{state.message}</div> : null}
      {state && state.ok ? <div className="iform-ok">{state.message}</div> : null}
    </form>
  );
}
