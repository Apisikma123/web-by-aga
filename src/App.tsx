import { lazy, Suspense, useEffect, useRef } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { EnLayout } from './components/layout/EnLayout';
import { RootLayout } from './components/layout/RootLayout';
import {
  buildJsonLd,
  DEFAULT_SITE_URL,
  getHreflangLinks,
  getRouteSeo,
  normalizeRoutePath,
} from './data/seo';
import { Home } from './pages/Home';
import { PUBLIC_LEGAL_PAGES_ENABLED } from './config/site';

const AboutPage = lazy(() => import('./pages/AboutPage'));
const DemosCatalogPage = lazy(() => import('./pages/DemosCatalogPage'));
const GuideDetailPage = lazy(() => import('./pages/GuideDetailPage'));
const GuidesIndexPage = lazy(() => import('./pages/GuidesIndexPage'));
const NotFound = lazy(() => import('./pages/NotFound'));
const PricingOverviewPage = lazy(() => import('./pages/PricingOverviewPage'));
const ServiceLandingPage = lazy(() => import('./pages/ServiceLandingPage'));
const LegalDocumentPage = lazy(() => import('./pages/LegalDocumentPage'));
const EnAboutPage = lazy(() => import('./pages/en/EnAboutPage'));
const EnHomePage = lazy(() => import('./pages/en/EnHomePage'));
const EnInquiryPage = lazy(() => import('./pages/en/EnInquiryPage'));
const EnNotFound = lazy(() => import('./pages/en/EnNotFound'));
const EnPricingPage = lazy(() => import('./pages/en/EnPricingPage'));
const EnProcessPage = lazy(() => import('./pages/en/EnProcessPage'));
const EnServiceDetailPage = lazy(() => import('./pages/en/EnServiceDetailPage'));
const EnServicesPage = lazy(() => import('./pages/en/EnServicesPage'));
const EnWorkPage = lazy(() => import('./pages/en/EnWorkPage'));

const enDemos = {
  'industrial-catalog': lazy(() => import('./pages/en/demos/EnIndustrialCatalogDemo')),
  'equipment-rental': lazy(() => import('./pages/en/demos/EnEquipmentRentalDemo')),
  contractor: lazy(() => import('./pages/en/demos/EnContractorDemo')),
  'restaurant-bistro': lazy(() => import('./pages/en/demos/EnRestaurantBistroDemo')),
  'retail-catalog': lazy(() => import('./pages/en/demos/EnRetailCatalogDemo')),
};

const IdInquiryPage = lazy(() => import('./pages/IdInquiryPage'));

const demos = {
  servis: lazy(() => import('./pages/demos/Servis')),
  laundry: lazy(() => import('./pages/demos/Laundry')),
  bengkel: lazy(() => import('./pages/demos/Bengkel')),
  salon: lazy(() => import('./pages/demos/Salon')),
  petcare: lazy(() => import('./pages/demos/PetCare')),
  percetakan: lazy(() => import('./pages/demos/Percetakan')),
  mini: lazy(() => import('./pages/demos/Mini')),
  'menu-qr': lazy(() => import('./pages/demos/MenuQr')),
  catering: lazy(() => import('./pages/demos/Catering')),
  interior: lazy(() => import('./pages/demos/Interior')),
  photography: lazy(() => import('./pages/demos/Photography')),
  wedding: lazy(() => import('./pages/demos/Wedding')),
  contractor: lazy(() => import('./pages/demos/Contractor')),
  catalog: lazy(() => import('./pages/demos/Catalog')),
  rental: lazy(() => import('./pages/demos/Rental')),
  booking: lazy(() => import('./pages/demos/Booking')),
  lengkap: lazy(() => import('./pages/demos/Lengkap')),
  'custom-app': lazy(() => import('./pages/demos/CustomApp')),
  cargo: lazy(() => import('./pages/demos/Cargo')),
  'alat-berat': lazy(() => import('./pages/demos/AlatBerat')),
  'industrial-catalog': lazy(() => import('./pages/demos/IndustrialCatalog')),
};

function scrollToHashTarget(hash: string, smooth: boolean) {
  const id = hash.replace(/^#/, '');
  const target = document.getElementById(id);
  if (!target) return;
  const header = document.querySelector('header');
  const offset = header ? header.getBoundingClientRect().height : window.innerWidth >= 1024 ? 72 : 64;
  const top = Math.max(0, Math.round(target.getBoundingClientRect().top + window.scrollY - offset));
  window.scrollTo({ top, behavior: smooth ? 'smooth' : 'auto' });
}

function SeoSync() {
  const { pathname } = useLocation();

  useEffect(() => {
    const cleanPath = normalizeRoutePath(pathname);
    const meta = getRouteSeo(cleanPath);
    const origin = window.location.origin.startsWith('http') ? window.location.origin : DEFAULT_SITE_URL;
    const absUrl = `${origin}${meta.path === '/' ? '/' : meta.path}`;
    const absOg = `${origin}${meta.ogImage}`;
    const isNotFound = meta.path === '/404' || meta.path === '/en/404';

    document.documentElement.lang = meta.lang;
    document.title = meta.title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', meta.description);
    document.querySelector('meta[name="robots"]')?.setAttribute('content', meta.robots);
    document.querySelector('meta[property="og:locale"]')?.setAttribute('content', meta.ogLocale);
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', meta.title);
    document.querySelector('meta[property="og:description"]')?.setAttribute('content', meta.description);
    document.querySelector('meta[property="og:image"]')?.setAttribute('content', absOg);
    document.querySelector('meta[property="og:image:secure_url"]')?.setAttribute('content', absOg);
    document.querySelector('meta[property="og:image:alt"]')?.setAttribute('content', meta.ogImageAlt);
    document.querySelector('meta[property="og:url"]')?.setAttribute('content', absUrl);
    document.querySelector('meta[name="twitter:title"]')?.setAttribute('content', meta.title);
    document.querySelector('meta[name="twitter:description"]')?.setAttribute('content', meta.description);
    document.querySelector('meta[name="twitter:image"]')?.setAttribute('content', absOg);

    let canon = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (isNotFound) {
      canon?.remove();
    } else {
      if (!canon) {
        canon = document.createElement('link');
        canon.rel = 'canonical';
        document.head.appendChild(canon);
      }
      canon.setAttribute('href', absUrl);
    }

    document.querySelectorAll('link[rel="alternate"][hreflang]').forEach((el) => el.remove());
    if (!isNotFound) {
      const alternates = getHreflangLinks(meta.path);
      for (const alt of alternates) {
        const linkEl = document.createElement('link');
        linkEl.rel = 'alternate';
        linkEl.hreflang = alt.hrefLang;
        linkEl.href = `${origin}${alt.path === '/' ? '/' : alt.path}`;
        document.head.appendChild(linkEl);
      }
    }

    const ldScript = document.querySelector('script[type="application/ld+json"]');
    if (ldScript) {
      ldScript.textContent = buildJsonLd(cleanPath, origin);
    }
  }, [pathname]);

  return null;
}

function ScrollManager() {
  const location = useLocation();
  const isFirst = useRef(true);

  useEffect(() => {
    if (location.hash) {
      const smooth = !isFirst.current;
      window.requestAnimationFrame(() => scrollToHashTarget(location.hash, smooth));
      isFirst.current = false;
      return;
    }
    if (isFirst.current) {
      isFirst.current = false;
      return;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [location.pathname, location.hash, location.key]);

  return null;
}

export function AppRoutes() {
  return (
    <>
      <SeoSync />
      <ScrollManager />
      <Suspense fallback={<div className="min-h-[100dvh]" />}>
        <Routes>
          <Route path="/" element={<EnLayout />}>
            <Route index element={<EnHomePage />} />
          </Route>
          <Route path="en" element={<EnLayout />}>
            <Route index element={<Navigate to="/" replace />} />
            <Route path="work" element={<EnWorkPage />} />
            <Route path="about" element={<EnAboutPage />} />
            <Route path="services" element={<EnServicesPage />} />
            <Route path="services/:slug" element={<EnServiceDetailPage />} />
            <Route path="pricing" element={<EnPricingPage />} />
            <Route path="process" element={<EnProcessPage />} />
            <Route path="inquiry" element={<EnInquiryPage />} />
            {PUBLIC_LEGAL_PAGES_ENABLED && (
              <>
                <Route path="terms" element={<LegalDocumentPage docKey="en-terms" />} />
                <Route path="privacy" element={<LegalDocumentPage docKey="en-privacy" />} />
              </>
            )}
            <Route path="404" element={<EnNotFound />} />
            <Route path="*" element={<EnNotFound />} />
          </Route>
          {Object.entries(enDemos).map(([slug, EnDemo]) => (
            <Route key={`en-${slug}`} path={`en/demos/${slug}`} element={<EnDemo />} />
          ))}
          <Route element={<RootLayout />}>
            <Route path="id" element={<Home />} />
            <Route path="id/inquiry" element={<IdInquiryPage />} />
            {PUBLIC_LEGAL_PAGES_ENABLED && (
              <>
                <Route path="id/terms" element={<LegalDocumentPage docKey="id-terms" />} />
                <Route path="id/privacy" element={<LegalDocumentPage docKey="id-privacy" />} />
              </>
            )}
            <Route path="jasa-website-umkm" element={<ServiceLandingPage />} />
            <Route path="jasa-website-company-profile" element={<ServiceLandingPage />} />
            <Route path="jasa-website-katalog-produk" element={<ServiceLandingPage />} />
            <Route path="jasa-landing-page" element={<ServiceLandingPage />} />
            <Route path="jasa-website-custom" element={<ServiceLandingPage />} />
            <Route path="harga-pembuatan-website" element={<PricingOverviewPage />} />
            <Route path="tentang" element={<AboutPage />} />
            <Route path="demo" element={<DemosCatalogPage />} />
            <Route path="panduan" element={<GuidesIndexPage />} />
            <Route path="panduan/website-mini-200rb" element={<Navigate to="/panduan/website-mini" replace />} />
            <Route path="panduan/:slug" element={<GuideDetailPage />} />
            <Route path="404" element={<NotFound />} />
            <Route path="*" element={<NotFound />} />
          </Route>
          {Object.entries(demos).map(([slug, Demo]) => (
            <Route key={slug} path={`demo/${slug}`} element={<Demo />} />
          ))}
        </Routes>
      </Suspense>
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}
