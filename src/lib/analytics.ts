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
  | 'pricing_calculator_start'
  | 'pricing_package_selected'
  | 'pricing_addon_selected'
  | 'pricing_estimate_generated'
  | 'quote_request_started'
  | 'demo_open'
  | 'utm_landing'
  | 'organic_landing'
  | 'inquiry_form_start'
  | 'inquiry_submission_success'
  | 'brief_copied_or_downloaded'
  | 'google_business_cta_click'
  | 'google_review_link_click'
  | 'google_review_qr_view';

export type AnalyticsConsentState = 'accepted' | 'rejected' | 'unset';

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
  readonly addon_ids?: readonly string[];
  readonly calculator_complete?: boolean;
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
const CONSENT_STORAGE_KEY = 'wba_analytics_consent';
const LEGACY_OPT_OUT_KEY = 'wba_analytics_opt_out';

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
    __wbaGtmLoaded?: boolean;
    __wbaLoadGtm?: () => void;
  }
}

let landingTracked = false;

export function getAnalyticsConsentState(): AnalyticsConsentState {
  if (typeof window === 'undefined') return 'unset';
  try {
    const raw = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (raw === 'accepted' || raw === 'rejected') return raw;
    if (window.localStorage.getItem(LEGACY_OPT_OUT_KEY) === '1') return 'rejected';
    return 'unset';
  } catch {
    return 'unset';
  }
}

export function hasAnalyticsConsent(): boolean {
  return getAnalyticsConsentState() === 'accepted';
}

export function isAnalyticsOptedOut(): boolean {
  return !hasAnalyticsConsent();
}

function clearAnalyticsCookies(): void {
  if (typeof document === 'undefined' || typeof window === 'undefined') return;
  const host = window.location.hostname;
  const domains = ['', host, `.${host}`];
  const cookieNames = document.cookie
    .split(';')
    .map((c) => c.trim().split('=')[0] ?? '')
    .filter((name) => /^(_ga|_gid|_gat)/.test(name));

  for (const name of cookieNames) {
    for (const domain of domains) {
      const domPart = domain ? `; domain=${domain}` : '';
      document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${domPart}`;
    }
  }
}

function updateGtmConsent(granted: boolean): void {
  if (typeof window === 'undefined') return;
  window.dataLayer = window.dataLayer || [];
  const updateArgs = {
    analytics_storage: granted ? 'granted' : 'denied',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
  };
  if (typeof window.gtag === 'function') {
    window.gtag('consent', 'update', updateArgs);
  } else {
    // Push standard arguments-style consent update for GTM when gtag wrapper is absent
    window.dataLayer.push(['consent', 'update', updateArgs]);
  }
}

export function setAnalyticsConsent(choice: 'accepted' | 'rejected'): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, choice);
    window.localStorage.setItem(LEGACY_OPT_OUT_KEY, choice === 'rejected' ? '1' : '0');
  } catch {
    void 0;
  }

  const granted = choice === 'accepted';
  (window as unknown as Record<string, unknown>)['ga-disable-G-ERZLHDC689'] = !granted;
  updateGtmConsent(granted);

  if (granted) {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event: 'wba_consent_granted', consent_analytics: 'granted' });
    if (typeof window.__wbaLoadGtm === 'function') {
      window.__wbaLoadGtm();
    }
    initOptionalAnalytics();
  } else {
    clearAnalyticsCookies();
  }

  window.dispatchEvent(new CustomEvent('wba:consent-change', { detail: choice }));
}

export function setAnalyticsOptedOut(optOut: boolean): void {
  setAnalyticsConsent(optOut ? 'rejected' : 'accepted');
}

export function openConsentPreferences(): void {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(new CustomEvent('wba:open-consent'));
}

/**
 * Captures session-only non-PII UTM/organic attribution without injecting gtag.js directly.
 * Google Tag Manager (GTM-MMK6BKT5 in index.html) is the single container loader.
 * Landing events are only pushed to dataLayer after explicit visitor consent.
 */
export function initOptionalAnalytics(): void {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;
  const sessionAttr = captureSessionAttribution();
  const utm = captureSessionUtm();

  if (!hasAnalyticsConsent() || landingTracked) return;
  landingTracked = true;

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
 * Dispatches privacy-safe non-PII conversion events solely to GTM dataLayer
 * once analytics consent is explicitly accepted.
 */
export function trackEvent(eventName: ConversionEventName, details: AnalyticsEventPayload = {}): void {
  if (typeof window === 'undefined' || !hasAnalyticsConsent()) return;

  const pagePath = normalizePathname(window.location.pathname);
  const siteLocale = isEnglishPath(pagePath) ? 'en' : 'id';
  const market = details.targetMarket ?? (siteLocale === 'en' ? 'EN_USD' : 'ID_IDR');
  const pkg = details.package ?? details.service;
  const ctaLocation = details.location ?? pagePath;
  const utm = getSessionUtm();
  const sessionAttr = captureSessionAttribution();

  const payload = {
    event: eventName,
    page: pagePath,
    language: siteLocale,
    package: pkg,
    cta_location: ctaLocation,
    market,
    cta_label: details.label,
    service_track: details.service,
    brief_action: details.action,
    addon_ids: details.addon_ids,
    calculator_complete: details.calculator_complete,
    ...(sessionAttr ?? {}),
    ...(utm ?? {}),
  };

  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push(payload);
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
