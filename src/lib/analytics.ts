export interface WhatsAppTrackPayload {
  readonly label: string;
  readonly location?: string;
}

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

let analyticsInitialized = false;

/**
 * Mengaktifkan Google Analytics 4 secara aman hanya jika VITE_GA_MEASUREMENT_ID
 * valid disediakan melalui environment variable saat build/deploy (tanpa ID hardcode).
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
 * Mengirim event klik WhatsApp ke layer analitik bila GA4/GTM sudah aktif,
 * serta CustomEvent DOM untuk listener internal tanpa Measurement ID hardcode.
 */
export function trackWhatsAppClick({ label, location }: WhatsAppTrackPayload): void {
  if (typeof window === 'undefined') return;
  const pagePath = window.location.pathname;
  const payload = {
    event: 'whatsapp_click',
    cta_label: label,
    cta_location: location ?? pagePath,
    page_path: pagePath,
  };

  if (typeof window.gtag === 'function') {
    window.gtag('event', 'whatsapp_click', {
      cta_label: payload.cta_label,
      cta_location: payload.cta_location,
      page_path: pagePath,
    });
  } else if (Array.isArray(window.dataLayer)) {
    window.dataLayer.push(payload);
  }

  window.dispatchEvent(new CustomEvent('webbyaga:whatsapp_click', { detail: payload }));
}
