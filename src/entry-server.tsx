import { StrictMode, Suspense } from 'react';
import { renderToString } from 'react-dom/server';
import { Navigate, Route, Routes, StaticRouter } from 'react-router-dom';
import { EnLayout } from './components/layout/EnLayout';
import { RootLayout } from './components/layout/RootLayout';
import { buildJsonLd, getHreflangLinks, prerenderRoutes } from './data/seo';
import AboutPage from './pages/AboutPage';
import DemosCatalogPage from './pages/DemosCatalogPage';
import GuideDetailPage from './pages/GuideDetailPage';
import GuidesIndexPage from './pages/GuidesIndexPage';
import { Home } from './pages/Home';
import NotFound from './pages/NotFound';
import PricingOverviewPage from './pages/PricingOverviewPage';
import ServiceLandingPage from './pages/ServiceLandingPage';
import EnAboutPage from './pages/en/EnAboutPage';
import EnHomePage from './pages/en/EnHomePage';
import EnInquiryPage from './pages/en/EnInquiryPage';
import EnNotFound from './pages/en/EnNotFound';
import EnPricingPage from './pages/en/EnPricingPage';
import EnProcessPage from './pages/en/EnProcessPage';
import EnServiceDetailPage from './pages/en/EnServiceDetailPage';
import EnServicesPage from './pages/en/EnServicesPage';
import EnWorkPage from './pages/en/EnWorkPage';
import { PUBLIC_LEGAL_PAGES_ENABLED } from './config/site';
import LegalDocumentPage from './pages/LegalDocumentPage';
import EnContractorDemo from './pages/en/demos/EnContractorDemo';
import EnEquipmentRentalDemo from './pages/en/demos/EnEquipmentRentalDemo';
import EnIndustrialCatalogDemo from './pages/en/demos/EnIndustrialCatalogDemo';
import EnRestaurantBistroDemo from './pages/en/demos/EnRestaurantBistroDemo';
import EnRetailCatalogDemo from './pages/en/demos/EnRetailCatalogDemo';
import IdInquiryPage from './pages/IdInquiryPage';
import AlatBerat from './pages/demos/AlatBerat';
import Bengkel from './pages/demos/Bengkel';
import Booking from './pages/demos/Booking';
import Cargo from './pages/demos/Cargo';
import Catalog from './pages/demos/Catalog';
import Contractor from './pages/demos/Contractor';
import CustomApp from './pages/demos/CustomApp';
import IndustrialCatalog from './pages/demos/IndustrialCatalog';
import Interior from './pages/demos/Interior';
import Laundry from './pages/demos/Laundry';
import Lengkap from './pages/demos/Lengkap';
import MenuQr from './pages/demos/MenuQr';
import Catering from './pages/demos/Catering';
import Mini from './pages/demos/Mini';
import Percetakan from './pages/demos/Percetakan';
import PetCare from './pages/demos/PetCare';
import Photography from './pages/demos/Photography';
import Rental from './pages/demos/Rental';
import Salon from './pages/demos/Salon';
import Servis from './pages/demos/Servis';
import Wedding from './pages/demos/Wedding';

export { buildJsonLd, getHreflangLinks, prerenderRoutes };

export function render(url: string): string {
  return renderToString(
    <StrictMode>
      <StaticRouter location={url}>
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
            <Route path="en/demos/industrial-catalog" element={<EnIndustrialCatalogDemo />} />
            <Route path="en/demos/equipment-rental" element={<EnEquipmentRentalDemo />} />
            <Route path="en/demos/contractor" element={<EnContractorDemo />} />
            <Route path="en/demos/restaurant-bistro" element={<EnRestaurantBistroDemo />} />
            <Route path="en/demos/retail-catalog" element={<EnRetailCatalogDemo />} />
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
              <Route path="panduan/:slug" element={<GuideDetailPage />} />
              <Route path="404" element={<NotFound />} />
              <Route path="*" element={<NotFound />} />
            </Route>
            <Route path="demo/servis" element={<Servis />} />
            <Route path="demo/laundry" element={<Laundry />} />
            <Route path="demo/bengkel" element={<Bengkel />} />
            <Route path="demo/salon" element={<Salon />} />
            <Route path="demo/petcare" element={<PetCare />} />
            <Route path="demo/percetakan" element={<Percetakan />} />
            <Route path="demo/mini" element={<Mini />} />
            <Route path="demo/menu-qr" element={<MenuQr />} />
            <Route path="demo/catering" element={<Catering />} />
            <Route path="demo/interior" element={<Interior />} />
            <Route path="demo/photography" element={<Photography />} />
            <Route path="demo/wedding" element={<Wedding />} />
            <Route path="demo/contractor" element={<Contractor />} />
            <Route path="demo/catalog" element={<Catalog />} />
            <Route path="demo/rental" element={<Rental />} />
            <Route path="demo/booking" element={<Booking />} />
            <Route path="demo/lengkap" element={<Lengkap />} />
            <Route path="demo/custom-app" element={<CustomApp />} />
            <Route path="demo/cargo" element={<Cargo />} />
            <Route path="demo/alat-berat" element={<AlatBerat />} />
            <Route path="demo/industrial-catalog" element={<IndustrialCatalog />} />
          </Routes>
        </Suspense>
      </StaticRouter>
    </StrictMode>
  );
}
