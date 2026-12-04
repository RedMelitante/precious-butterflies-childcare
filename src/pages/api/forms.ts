// Receives the Enrollment, Contact and Employment forms and emails each lead
// to the center. Runs on the Cloudflare Worker (everything else is static).
//
// Worker settings (wrangler secret put / dashboard):
//   RESEND_API_KEY        secret: API key for https://resend.com (email delivery)
//   FORM_TO_EMAIL         where leads go (set in wrangler.jsonc: digitalservicesmaster@gmail.com)
//   FORM_FROM_EMAIL       verified sender, e.g. "Website <forms@preciousbutterflieschildcare.com>"
//   TURNSTILE_SECRET_KEY  optional secret: enables Cloudflare Turnstile checks
//                         (set PUBLIC_TURNSTILE_SITE_KEY at build time to show the widget)
import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';

export const prerender = false;

type FormKey = 'enroll' | 'contact' | 'employment';

const FORMS: Record<
  FormKey,
  { subject: string; thanks: string; required: string[]; replyTo: string; fields: [string, string][] }
> = {
  enroll: {
    subject: 'New enrollment form',
    thanks: '/thank-you/',
    required: ['cname', 'p1name', 'p1email'],
    replyTo: 'p1email',
    fields: [
      ['kids', 'Number of children enrolling'],
      ['cname', 'Child’s name'], ['dob', 'Date of birth'], ['cage', 'Age'], ['gender', 'Gender'],
      ['cname_2', 'Second child’s name'], ['dob_2', 'Second child: date of birth'], ['cage_2', 'Second child: age'], ['gender_2', 'Second child: gender'],
      ['cname_3', 'Third child’s name'], ['dob_3', 'Third child: date of birth'], ['cage_3', 'Third child: age'], ['gender_3', 'Third child: gender'],
      ['p1name', 'First parent: name'], ['p1street', 'First parent: street address'], ['p1city', 'First parent: city'],
      ['p1state', 'First parent: state'], ['p1zip', 'First parent: zip code'], ['p1email', 'First parent: email'],
      ['p1hphone', 'First parent: home phone'], ['p1wphone', 'First parent: work phone'],
      ['p2name', 'Second parent: name'], ['p2street', 'Second parent: street address'], ['p2city', 'Second parent: city'],
      ['p2state', 'Second parent: state'], ['p2zip', 'Second parent: zip code'], ['p2email', 'Second parent: email'],
      ['p2hphone', 'Second parent: home phone'], ['p2wphone', 'Second parent: work phone'],
      ['cmt', 'Comments'], ['tour', 'Would also like to schedule a tour'],
    ],
  },
  contact: {
    subject: 'New message from the website',
    thanks: '/thank-you-contact/',
    required: ['cname', 'cphone', 'cemail'],
    replyTo: 'cemail',
    fields: [['cname', 'Name'], ['cphone', 'Phone'], ['cemail', 'Email'], ['cmsg', 'Message']],
  },
  employment: {
    subject: 'New job application',
    thanks: '/thank-you-application/',
    required: ['aname', 'aemail', 'aphone'],
    replyTo: 'aemail',
    fields: [
      ['aname', 'Full name'], ['aemail', 'Email'], ['aphone', 'Phone'], ['arole', 'Position of interest'],
      ['aavail', 'Availability'], ['aexp', 'Experience and certifications'],
    ],
  },
};

const MAX_RESUME_BYTES = 5 * 1024 * 1024;
const RESUME_TYPES = /\.(pdf|docx?)$/i;

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

function errorPage(message: string, status = 400) {
  const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex"><title>We couldn’t send your form | Precious Butterflies Child Care</title></head>
<body style="margin:0;font-family:Nunito,system-ui,sans-serif;background:#fffdf5;color:#2d2640;display:grid;place-items:center;min-height:100vh;padding:24px">
<main style="max-width:560px;background:#fff;border:1px solid #ece5d3;border-radius:28px;padding:40px;text-align:center">
<h1 style="font-family:Fredoka,Nunito,sans-serif;font-weight:600;margin:0 0 12px">Sorry, we couldn’t send your form</h1>
<p style="line-height:1.6;margin:0 0 24px">${esc(message)} Please go back and try again, or call us at <a href="tel:7323390021" style="color:#c2501f;font-weight:800">732-339-0021</a>.</p>
<a href="javascript:history.back()" style="display:inline-flex;align-items:center;min-height:52px;padding:0 26px;border-radius:999px;background:#c2501f;color:#fff;font-weight:800;text-decoration:none">Go back</a>
</main></body></html>`;
  return new Response(html, { status, headers: { 'content-type': 'text/html; charset=utf-8' } });
}

async function verifyTurnstile(token: string, ip: string | null, secret: string) {
  const body = new FormData();
  body.append('secret', secret);
  body.append('response', token);
  if (ip) body.append('remoteip', ip);
  const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', { method: 'POST', body });
  const data = (await res.json()) as { success?: boolean };
  return !!data.success;
}

export const POST: APIRoute = async ({ request, redirect }) => {
  let data: FormData;
  try {
    data = await request.formData();
  } catch {
    return errorPage('The form data could not be read.');
  }

  const key = String(data.get('_form') ?? '') as FormKey;
  const form = FORMS[key];
  if (!form) return errorPage('Unknown form.');

  // Bots: filled the hidden honeypot field, or submitted within 2 seconds of loading the page.
  const t = Number(data.get('_t') ?? 0);
  if (String(data.get('website') ?? '').trim() !== '' || (t > 0 && Date.now() - t < 2000)) {
    return redirect(form.thanks, 303);
  }

  const cfg = env as unknown as Record<string, string | undefined>;
  if (cfg.TURNSTILE_SECRET_KEY) {
    const ok = await verifyTurnstile(
      String(data.get('cf-turnstile-response') ?? ''),
      request.headers.get('CF-Connecting-IP'),
      cfg.TURNSTILE_SECRET_KEY,
    );
    if (!ok) return errorPage('The spam check did not pass.');
  }

  const value = (name: string) => String(data.get(name) ?? '').trim();
  const missing = form.required.filter((f) => !value(f));
  if (missing.length) return errorPage('Please fill in all fields marked *.');
  const email = value(form.replyTo);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return errorPage('Please enter a valid email address.');

  const attachments: { filename: string; content: string }[] = [];
  if (key === 'employment') {
    const file = data.get('aresume');
    if (file instanceof File && file.size > 0) {
      if (!RESUME_TYPES.test(file.name)) return errorPage('Please attach your resume as a PDF or Word file.');
      if (file.size > MAX_RESUME_BYTES) return errorPage('Your resume file is larger than 5 MB.');
      const bytes = new Uint8Array(await file.arrayBuffer());
      let bin = '';
      for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
      attachments.push({ filename: file.name.replace(/[^\w.() -]/g, '_'), content: btoa(bin) });
    }
  }

  const rows = form.fields
    .map(([name, label]) => [label, value(name)] as const)
    .filter(([, v]) => v !== '');
  const text = rows.map(([l, v]) => `${l}: ${v}`).join('\n');
  const html =
    `<h2 style="font-family:sans-serif">${esc(form.subject)}</h2><table cellpadding="6" style="font-family:sans-serif;border-collapse:collapse">` +
    rows
      .map(
        ([l, v]) =>
          `<tr><th align="left" valign="top" style="border-bottom:1px solid #eee">${esc(l)}</th><td style="border-bottom:1px solid #eee;white-space:pre-wrap">${esc(v)}</td></tr>`,
      )
      .join('') +
    '</table>';

  if (!cfg.RESEND_API_KEY || !cfg.FORM_TO_EMAIL || !cfg.FORM_FROM_EMAIL) {
    console.error('[forms] Email delivery is not configured (RESEND_API_KEY, FORM_TO_EMAIL, FORM_FROM_EMAIL).');
    return errorPage('Our online form is temporarily unavailable.', 503);
  }

  const name = value('cname') || value('p1name') || value('aname');
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${cfg.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: cfg.FORM_FROM_EMAIL,
      to: cfg.FORM_TO_EMAIL.split(',').map((s) => s.trim()),
      reply_to: email,
      subject: `${form.subject}${name ? `: ${name}` : ''}`,
      text,
      html,
      attachments: attachments.length ? attachments : undefined,
    }),
  });
  if (!res.ok) {
    console.error('[forms] Resend error', res.status, await res.text());
    return errorPage('Something went wrong on our side.', 502);
  }

  return redirect(form.thanks, 303);
};

export const ALL: APIRoute = ({ redirect }) => redirect('/', 302);
