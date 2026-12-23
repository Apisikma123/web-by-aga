export type ConversionEventName =
  | 'primary_cta_click'
  | 'whatsapp_click'
  | 'service_page_view'
  | 'pricing_cta_click'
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

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

let analyticsInitialized = false;

/**
 * Mengaktifkan Google Analytics 4 secara aman hanya bila VITE_GA_MEASUREMENT_ID
 * disediakan saat build/deploy (tanpa ID hardcode dan tanpa mengumpulkan PII).
 */
export function initOptionalAnalytics(): void {
  if (typeof window === 'undefined' || typeof document === 'undefined' || analyticsInitialized) return;
  const rawId = ((import.meta.env.VITE_GA_MEASUREMENT_ID as string | undefined) ?? '').trim();
  if (!/^G-[A-Z0-9]{6,14}$/i.test(rawId)) return;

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
}

/**
 * Dispatches privacy-safe conversion measurement events without PII.
 */
export function trackEvent(eventName: ConversionEventName, details: AnalyticsEventPayload = {}): void {
  if (typeof window === 'undefined') return;
  const pagePath = window.location.pathname;
  const payload = {
    event: eventName,
    page_path: pagePath,
    cta_label: details.label,
    cta_location: details.location ?? pagePath,
    service_track: details.service,
    brief_action: details.action,
  };

  if (typeof window.gtag === 'function') {
    window.gtag('event', eventName, {
      cta_label: payload.cta_label,
      cta_location: payload.cta_location,
      service_track: payload.service_track,
      brief_action: payload.brief_action,
      page_path: pagePath,
    });
  } else if (Array.isArray(window.dataLayer)) {
    window.dataLayer.push(payload);
  }

  window.dispatchEvent(new CustomEvent(`webbyaga:${eventName}`, { detail: payload }));
}

export function trackWhatsAppClick({ label, location }: WhatsAppTrackPayload): void {
  trackEvent('whatsapp_click', { label, location });
}
