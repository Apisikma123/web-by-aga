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
