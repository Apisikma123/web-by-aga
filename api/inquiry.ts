/**
 * Vercel Serverless Function for /api/inquiry.
 * Validates inputs, applies server-side anti-spam checks, and delivers inquiry briefs
 * via Resend ONLY when RESEND_API_KEY, INQUIRY_TO_EMAIL, and INQUIRY_FROM_EMAIL are configured.
 */

interface InquiryPayload {
  name?: unknown;
  businessName?: unknown;
  email?: unknown;
  country?: unknown;
  service?: unknown;
  description?: unknown;
  budget?: unknown;
  timeline?: unknown;
  website_url?: unknown; // honeypot
  submittedAtMs?: unknown;
}

const VALID_SERVICES = new Set([
  'business-websites',
  'industrial-product-catalogs',
  'equipment-rental-websites',
  'custom-business-web-applications',
  'unsure',
]);

// Best-effort in-memory rate limiter per warm serverless instance (5 requests / 10 min per IP)
const ipHits = new Map<string, number[]>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_HITS_PER_WINDOW = 5;

function readEnv(key: string): string {
  const proc = (globalThis as { process?: { env?: Record<string, string | undefined> } }).process;
  return (proc?.env?.[key] ?? '').trim();
}

function cleanText(val: unknown, maxLen: number): string {
  if (typeof val !== 'string') return '';
  let out = '';
  for (let i = 0; i < val.length; i++) {
    const code = val.charCodeAt(i);
    if (code >= 32 && code !== 127 || code === 9 || code === 10 || code === 13) {
      out += val[i];
    }
  }
  return out.trim().slice(0, maxLen);
}

function jsonResponse(body: Record<string, unknown>, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
    },
  });
}

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const prev = (ipHits.get(ip) ?? []).filter((ts) => now - ts < WINDOW_MS);
  if (prev.length >= MAX_HITS_PER_WINDOW) {
    ipHits.set(ip, prev);
    return false;
  }
  prev.push(now);
  ipHits.set(ip, prev);
  return true;
}

export async function POST(request: Request): Promise<Response> {
  const clientIp =
    request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    request.headers.get('x-real-ip') ||
    'unknown';

  if (!checkRateLimit(clientIp)) {
    return jsonResponse(
      {
        ok: false,
        delivered: false,
        configured: true,
        error: 'Too many requests from this network. Please wait a few minutes and try again.',
      },
      429
    );
  }

  let body: InquiryPayload;
  try {
    body = (await request.json()) as InquiryPayload;
  } catch {
    return jsonResponse({ ok: false, delivered: false, error: 'Invalid JSON request payload.' }, 400);
  }

  // Honeypot anti-spam check
  if (cleanText(body.website_url, 200).length > 0) {
    return jsonResponse({ ok: false, delivered: false, error: 'Spam protection triggered.' }, 400);
  }

  // Timing anti-bot sanity check (< 1200ms likely automated)
  if (typeof body.submittedAtMs === 'number' && body.submittedAtMs > 0 && body.submittedAtMs < 1200) {
    return jsonResponse({ ok: false, delivered: false, error: 'Submission occurred too quickly. Please review and retry.' }, 400);
  }

  const name = cleanText(body.name, 120);
  const businessName = cleanText(body.businessName, 160);
  const email = cleanText(body.email, 160);
  const country = cleanText(body.country, 100);
  const service = cleanText(body.service, 80);
  const description = cleanText(body.description, 3000);
  const budget = cleanText(body.budget, 120);
  const timeline = cleanText(body.timeline, 120);

  if (name.length < 2) {
    return jsonResponse({ ok: false, delivered: false, error: 'Name is required (at least 2 characters).' }, 400);
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    return jsonResponse({ ok: false, delivered: false, error: 'Valid email address is required.' }, 400);
  }
  if (country.length < 2) {
    return jsonResponse({ ok: false, delivered: false, error: 'Country is required.' }, 400);
  }
  if (!VALID_SERVICES.has(service)) {
    return jsonResponse({ ok: false, delivered: false, error: 'Please choose a valid service track.' }, 400);
  }
  if (description.length < 20) {
    return jsonResponse(
      { ok: false, delivered: false, error: 'Project description must be at least 20 characters.' },
      400
    );
  }

  const resendKey = readEnv('RESEND_API_KEY');
  const toEmail = readEnv('INQUIRY_TO_EMAIL');
  const fromEmail = readEnv('INQUIRY_FROM_EMAIL');

  if (!resendKey || !toEmail || !fromEmail) {
    return jsonResponse(
      {
        ok: false,
        delivered: false,
        configured: false,
        reason: 'EMAIL_NOT_CONFIGURED',
        message: 'Automated server email delivery is not configured yet. Please copy or download your prepared brief.',
      },
      200
    );
  }

  const emailText = [
    'NEW INTERNATIONAL INQUIRY — WEB BY AGA',
    '========================================',
    `Name: ${name}`,
    `Email: ${email}`,
    `Country: ${country}`,
    `Business Name: ${businessName || 'Not specified'}`,
    `Service Track: ${service}`,
    `Budget: ${budget || 'Not specified'}`,
    `Timeline: ${timeline || 'Not specified'}`,
    '',
    'Project Description:',
    description,
  ].join('\n');

  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resendKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: email,
        subject: `[Web by Aga Inquiry] ${name}${businessName ? ` — ${businessName}` : ''} (${service})`,
        text: emailText,
      }),
    });

    if (!res.ok) {
      return jsonResponse(
        {
          ok: false,
          delivered: false,
          configured: true,
          error: 'Email delivery service rejected the request. Please copy or download your brief.',
        },
        502
      );
    }

    return jsonResponse({ ok: true, delivered: true, configured: true }, 200);
  } catch {
    return jsonResponse(
      {
        ok: false,
        delivered: false,
        configured: true,
        error: 'Unable to reach email delivery service. Your brief has been kept locally for copy/download.',
      },
      502
    );
  }
}
