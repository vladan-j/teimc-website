'use server';

import { redirect } from 'next/navigation';
import { getProduct } from '@/lib/products';

const TARGET_EMAIL = process.env.INQUIRY_TO_EMAIL || 'bojansavic@ad-kraft.com';
const FROM_EMAIL = process.env.INQUIRY_FROM_EMAIL || 'TEI MC <onboarding@resend.dev>';
const RESEND_API_KEY = process.env.RESEND_API_KEY;

export type InquiryResult = {
  ok: boolean;
  message: string;
};

export async function submitInquiry(
  _prev: InquiryResult | null,
  formData: FormData,
): Promise<InquiryResult> {
  // Honeypot — bots fill hidden fields, real users don't.
  if (formData.get('website')) {
    return { ok: true, message: 'Hvala — kontaktiraćemo vas uskoro.' };
  }

  const productSlug = String(formData.get('product') || '').trim();
  const name = String(formData.get('name') || '').trim();
  const email = String(formData.get('email') || '').trim();
  const phone = String(formData.get('phone') || '').trim();
  const company = String(formData.get('company') || '').trim();
  const message = String(formData.get('message') || '').trim();

  if (!name || !email || !message) {
    return {
      ok: false,
      message: 'Molimo popunite ime, e-mail i poruku.',
    };
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { ok: false, message: 'Unesite ispravnu e-mail adresu.' };
  }

  const product = productSlug ? getProduct(productSlug) : undefined;
  const subject = product
    ? `Upit za ${product.title} (${product.categoryLabel})`
    : 'Upit sa sajta TEI MC';

  const html = `
    <h2 style="font-family:Inter,Arial,sans-serif">${subject}</h2>
    <table style="font-family:Inter,Arial,sans-serif;font-size:14px;border-collapse:collapse">
      <tr><td style="padding:6px 10px;color:#666">Ime</td><td style="padding:6px 10px"><b>${escapeHtml(name)}</b></td></tr>
      <tr><td style="padding:6px 10px;color:#666">E-mail</td><td style="padding:6px 10px">${escapeHtml(email)}</td></tr>
      <tr><td style="padding:6px 10px;color:#666">Telefon</td><td style="padding:6px 10px">${escapeHtml(phone) || '—'}</td></tr>
      <tr><td style="padding:6px 10px;color:#666">Firma</td><td style="padding:6px 10px">${escapeHtml(company) || '—'}</td></tr>
      ${product ? `<tr><td style="padding:6px 10px;color:#666">Proizvod</td><td style="padding:6px 10px"><b>${escapeHtml(product.title)}</b> — ${escapeHtml(product.categoryLabel)}</td></tr>` : ''}
    </table>
    <h3 style="font-family:Inter,Arial,sans-serif;margin-top:24px">Poruka</h3>
    <p style="font-family:Inter,Arial,sans-serif;white-space:pre-wrap;font-size:14px;line-height:1.55">${escapeHtml(message)}</p>
  `;

  try {
    if (RESEND_API_KEY) {
      const res = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${RESEND_API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: FROM_EMAIL,
          to: [TARGET_EMAIL],
          reply_to: email,
          subject,
          html,
        }),
      });
      if (!res.ok) {
        const body = await res.text();
        console.error('Resend send failed', res.status, body);
        return {
          ok: false,
          message: 'Slanje trenutno nije moguće. Pokušajte ponovo ili nas pozovite.',
        };
      }
    } else {
      // No email provider configured — log so admin can grab from Vercel Logs.
      console.log('[INQUIRY]', JSON.stringify({ subject, name, email, phone, company, productSlug, message }, null, 2));
    }
  } catch (err) {
    console.error('Inquiry submission error', err);
    return {
      ok: false,
      message: 'Greška pri slanju. Pokušajte ponovo za nekoliko minuta.',
    };
  }

  if (productSlug) {
    redirect(`/proizvodi/${productSlug}?inquiry=sent`);
  }
  return { ok: true, message: 'Hvala — kontaktiraćemo vas u roku od jednog radnog dana.' };
}

function escapeHtml(s: string) {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}
