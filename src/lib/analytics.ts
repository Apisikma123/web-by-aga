import { isEnglishPath, normalizePathname } from '../data/i18n';

export type ConversionEventName =
  | 'primary_cta_click'
  | 'whatsapp_click'
  | 'whatsapp_package_click'
  | 'inquiry_direct_click'
  | 'brief_builder_start'
  | 'brief_builder_submit'
  | 'brief_copy'
  | 'pricing_calculator_complete'
  | 'package_select'
  | 'portfolio_case_click'
  | 'language_switch'
  | 'service_page_view'
  | 'pricing_cta_click'
  | 'demo_open'
  | 'utm_landing'
  | 'organic_landing'
  | 'inquiry_form_start'
  | 'inquiry_submission_success'
  | 'brief_copied_or_downloaded';

export interface WhatsAppTrackPayload {
  readonly label: string;
  readonly location?: string;
  readonly packageName?: string;
  readonly eventName?: 'whatsapp_click' | 'whatsapp_package_click' | 'inquiry_direct_click';
}

export interface AnalyticsEventPayload {
  readonly label?: string;
  readonly location?: string;
  readonly package?: string;
  readonly service?: string;
  readonly action?: string;
  readonly targetMarket?: 'ID_IDR' | 'EN_USD';
}

interface UtmAttribution {
  readonly utm_source?: string;
  readonly utm_medium?: string;
  readonly utm_campaign?: string;
  readonly utm_content?: string;
}

type TrafficChannel = 'organic_search' | 'social' | 'referral' | 'direct';

interface SessionAttribution {
  readonly entry_path?: string;
  readonly traffic_channel?: TrafficChannel;
  readonly referrer_host?: string;
}

const UTM_STORAGE_KEY = 'wba_utm_attribution';
const SESSION_ATTR_KEY = 'wba_session_attribution';

const SEARCH_ENGINE_HOSTS = [
  'google.',
  'bing.com',
  'yahoo.',
  'duckduckgo.com',
  'ecosia.org',
  'yandex.',
  'baidu.com',
  'search.brave.com',
  'perplexity.ai',
  'chatgpt.com',
];

const SOCIAL_HOSTS = [
  'instagram.com',
  'l.instagram.com',
  'facebook.com',
  'l.facebook.com',
  'fb.com',
  't.co',
  'x.com',
  'twitter.com',
  'linkedin.com',
  'tiktok.com',
  'youtube.com',
  'youtu.be',
];

function classifyReferrer(): Pick<SessionAttribution, 'traffic_channel' | 'referrer_host'> {
  if (typeof document === 'undefined' || !document.referrer) {
    return { traffic_channel: 'direct' };
  }
  try {
    const refUrl = new URL(document.referrer);
    const host = refUrl.hostname.toLowerCase();
    if (!host || (typeof window !== 'undefined' && host === window.location.hostname.toLowerCase())) {
      return { traffic_channel: 'direct' };
    }
    if (SEARCH_ENGINE_HOSTS.some((prefix) => host.includes(prefix))) {
      return { traffic_channel: 'organic_search', referrer_host: host };
    }
    if (SOCIAL_HOSTS.some((domain) => host === domain || host.endsWith(`.${domain}`))) {
      return { traffic_channel: 'social', referrer_host: host };
    }
    return { traffic_channel: 'referral', referrer_host: host };
  } catch {
    return { traffic_channel: 'direct' };
  }
}

function captureSessionAttribution(): SessionAttribution | null {
  if (typeof window === 'undefined') return null;
  try {
    const existingRaw = window.sessionStorage.getItem(SESSION_ATTR_KEY);
    if (existingRaw) {
      return JSON.parse(existingRaw) as SessionAttribution;
    }
    const next: SessionAttribution = {
      entry_path: normalizePathname(window.location.pathname),
      ...classifyReferrer(),
    };
    window.sessionStorage.setItem(SESSION_ATTR_KEY, JSON.stringify(next));
    return next;
  } catch {
    return null;
  }
}

export function getSessionAttribution(): SessionAttribution | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.sessionStorage.getItem(SESSION_ATTR_KEY);
    return raw ? (JSON.parse(raw) as SessionAttribution) : null;
  } catch {
    return null;
  }
}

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

export function isAnalyticsOptedOut(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    return window.localStorage.getItem('wba_analytics_opt_out') === '1';
  } catch {
    return false;
  }
}

export function setAnalyticsOptedOut(optOut: boolean): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem('wba_analytics_opt_out', optOut ? '1' : '0');
  } catch {
    void 0;
  }
  const rawId = ((import.meta.env.VITE_GA_MEASUREMENT_ID as string | undefined) ?? '').trim();
  if (/^G-[A-Z0-9]{6,14}$/i.test(rawId)) {
    (window as unknown as Record<string, unknown>)[`ga-disable-${rawId}`] = optOut;
  }
}

/**
 * Captures session-only non-PII UTM/organic attribution and initializes optional GA4
 * only when VITE_GA_MEASUREMENT_ID is explicitly provided at build time and not opted out.
 */
export function initOptionalAnalytics(): void {
  if (typeof window === 'undefined' || typeof document === 'undefined' || analyticsInitialized) return;
  const sessionAttr = captureSessionAttribution();
  const utm = captureSessionUtm();

  const rawId = ((import.meta.env.VITE_GA_MEASUREMENT_ID as string | undefined) ?? '').trim();
  if (/^G-[A-Z0-9]{6,14}$/i.test(rawId) && !isAnalyticsOptedOut()) {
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
  } else if (sessionAttr?.traffic_channel === 'organic_search') {
    trackEvent('organic_landing', {
      label: sessionAttr.referrer_host ?? 'search',
      location: sessionAttr.entry_path ?? window.location.pathname,
    });
  }
}

/**
 * Dispatches privacy-safe conversion measurement events without PII.
 */
export function trackEvent(eventName: ConversionEventName, details: AnalyticsEventPayload = {}): void {
  if (typeof window === 'undefined' || isAnalyticsOptedOut()) return;
  const pagePath = normalizePathname(window.location.pathname);
  const siteLocale = isEnglishPath(pagePath) ? 'en' : 'id';
  const market = details.targetMarket ?? (siteLocale === 'en' ? 'EN_USD' : 'ID_IDR');
  const pkg = details.package ?? details.service;
  const ctaLocation = details.location ?? pagePath;
  const utm = getSessionUtm();
  const sessionAttr = getSessionAttribution();
  const payload = {
    event: eventName,
    page: pagePath,
    language: siteLocale,
    package: pkg,
    cta_location: ctaLocation,
    market,
    page_path: pagePath,
    site_locale: siteLocale,
    cta_label: details.label,
    service_track: details.service,
    brief_action: details.action,
    ...(sessionAttr ?? {}),
    ...(utm ?? {}),
  };

  if (typeof window.gtag === 'function') {
    window.gtag('event', eventName, {
      page: pagePath,
      language: siteLocale,
      package: pkg,
      cta_location: ctaLocation,
      market,
      cta_label: payload.cta_label,
      service_track: payload.service_track,
      brief_action: payload.brief_action,
      page_path: pagePath,
      site_locale: siteLocale,
      ...(sessionAttr ?? {}),
      ...(utm ?? {}),
    });
  } else if (Array.isArray(window.dataLayer)) {
    window.dataLayer.push(payload);
  }

  window.dispatchEvent(new CustomEvent(`webbyaga:${eventName}`, { detail: payload }));
}

export function trackWhatsAppClick({
  label,
  location,
  packageName,
  eventName = 'whatsapp_click',
}: WhatsAppTrackPayload): void {
  trackEvent(eventName, { label, location, package: packageName });
}
