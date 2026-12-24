export type ConversionEventName =
  | 'primary_cta_click'
  | 'whatsapp_click'
  | 'service_page_view'
  | 'pricing_cta_click'
  | 'demo_open'
  | 'utm_landing'
  | 'inquiry_form_start'
  | 'inquiry_submission_success'
  | 'brief_copied_or_downloaded';

export interface WhatsAppTrackPayload {
  readonly label: string;
  readonly location?: string;
}

export interface AnalyticsEventPayload {
  readonly label?: string;
  readonly location?: string;
  readonly service?: string;
  readonly action?: string;
}

interface UtmAttribution {
  readonly utm_source?: string;
  readonly utm_medium?: string;
  readonly utm_campaign?: string;
  readonly utm_content?: string;
}

const UTM_STORAGE_KEY = 'wba_utm_attribution';

function captureSessionUtm(): UtmAttribution | null {
  if (typeof window === 'undefined') return null;
  try {
    const params = new URLSearchParams(window.location.search);
    const keys = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content'] as const;
    const found: Record<string, string> = {};
    for (const k of keys) {
      const v = params.get(k)?.trim();
      if (v) found[k] = v.slice(0, 80);
    }
    if (Object.keys(found).length > 0) {
      window.sessionStorage.setItem(UTM_STORAGE_KEY, JSON.stringify(found));
      return found;
    }
    const existing = window.sessionStorage.getItem(UTM_STORAGE_KEY);
    return existing ? (JSON.parse(existing) as UtmAttribution) : null;
  } catch {
    return null;
  }
}

export function getSessionUtm(): UtmAttribution | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.sessionStorage.getItem(UTM_STORAGE_KEY);
    return raw ? (JSON.parse(raw) as UtmAttribution) : null;
  } catch {
    return null;
  }
}

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

let analyticsInitialized = false;

/**
 * Captures session-only non-PII UTM campaign attribution and initializes optional GA4
 * only when VITE_GA_MEASUREMENT_ID is explicitly provided at build time.
 */
export function initOptionalAnalytics(): void {
  if (typeof window === 'undefined' || typeof document === 'undefined' || analyticsInitialized) return;
  const utm = captureSessionUtm();

  const rawId = ((import.meta.env.VITE_GA_MEASUREMENT_ID as string | undefined) ?? '').trim();
  if (/^G-[A-Z0-9]{6,14}$/i.test(rawId)) {
    analyticsInitialized = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function gtag(...args: unknown[]) {
      window.dataLayer?.push(args);
    };
    window.gtag('js', new Date());
    window.gtag('config', rawId, { anonymize_ip: true });

    const s = document.createElement('script');
    s.async = true;
    s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(rawId)}`;
    document.head.appendChild(s);
  } else {
    analyticsInitialized = true;
  }

  if (utm?.utm_source) {
    trackEvent('utm_landing', { label: utm.utm_source, location: window.location.pathname });
  }
}

/**
 * Dispatches privacy-safe conversion measurement events without PII.
 */
export function trackEvent(eventName: ConversionEventName, details: AnalyticsEventPayload = {}): void {
  if (typeof window === 'undefined') return;
  const pagePath = window.location.pathname;
  const utm = getSessionUtm();
  const payload = {
    event: eventName,
    page_path: pagePath,
    cta_label: details.label,
    cta_location: details.location ?? pagePath,
    service_track: details.service,
    brief_action: details.action,
    ...(utm ?? {}),
  };

  if (typeof window.gtag === 'function') {
    window.gtag('event', eventName, {
      cta_label: payload.cta_label,
      cta_location: payload.cta_location,
      service_track: payload.service_track,
      brief_action: payload.brief_action,
      page_path: pagePath,
      ...(utm ?? {}),
    });
  } else if (Array.isArray(window.dataLayer)) {
    window.dataLayer.push(payload);
  }

  window.dispatchEvent(new CustomEvent(`webbyaga:${eventName}`, { detail: payload }));
}

export function trackWhatsAppClick({ label, location }: WhatsAppTrackPayload): void {
  trackEvent('whatsapp_click', { label, location });
}
