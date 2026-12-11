import { StrictMode, Suspense } from 'react';
import { renderToString } from 'react-dom/server';
import { Navigate, Route, Routes, StaticRouter } from 'react-router-dom';
import { RootLayout } from './components/layout/RootLayout';
import { Home } from './pages/Home';
import Bengkel from './pages/demos/Bengkel';
import Booking from './pages/demos/Booking';
import Catalog from './pages/demos/Catalog';
import Contractor from './pages/demos/Contractor';
import CustomApp from './pages/demos/CustomApp';
import Interior from './pages/demos/Interior';
import Laundry from './pages/demos/Laundry';
import Lengkap from './pages/demos/Lengkap';
import MenuQr from './pages/demos/MenuQr';
import Mini from './pages/demos/Mini';
import Percetakan from './pages/demos/Percetakan';
import PetCare from './pages/demos/PetCare';
import Photography from './pages/demos/Photography';
import Rental from './pages/demos/Rental';
import Salon from './pages/demos/Salon';
import Servis from './pages/demos/Servis';
import Wedding from './pages/demos/Wedding';
import Cargo from './pages/demos/Cargo';
import AlatBerat from './pages/demos/AlatBerat';
import IndustrialCatalog from './pages/demos/IndustrialCatalog';

export function render(url: string): string {
  return renderToString(
    <StrictMode>
      <StaticRouter location={url}>
        <Suspense fallback={<div className="min-h-[100dvh]" />}>
          <Routes>
            <Route element={<RootLayout />}>
              <Route index element={<Home />} />
            </Route>
            <Route path="demo/servis" element={<Servis />} />
            <Route path="demo/laundry" element={<Laundry />} />
            <Route path="demo/bengkel" element={<Bengkel />} />
            <Route path="demo/salon" element={<Salon />} />
            <Route path="demo/petcare" element={<PetCare />} />
            <Route path="demo/percetakan" element={<Percetakan />} />
            <Route path="demo/mini" element={<Mini />} />
            <Route path="demo/menu-qr" element={<MenuQr />} />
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
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </StaticRouter>
    </StrictMode>
  );
}
