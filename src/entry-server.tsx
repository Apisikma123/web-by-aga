import { StrictMode, Suspense } from 'react';
import { renderToString } from 'react-dom/server';
import { Navigate, Route, Routes, StaticRouter } from 'react-router-dom';
import { RootLayout } from './components/layout/RootLayout';
import { Home } from './pages/Home';
import Booking from './pages/demos/Booking';
import Catalog from './pages/demos/Catalog';
import Contractor from './pages/demos/Contractor';
import CustomApp from './pages/demos/CustomApp';
import Interior from './pages/demos/Interior';
import Lengkap from './pages/demos/Lengkap';
import MenuQr from './pages/demos/MenuQr';
import Mini from './pages/demos/Mini';
import Photography from './pages/demos/Photography';
import Rental from './pages/demos/Rental';
import Wedding from './pages/demos/Wedding';

export function render(url: string): string {
  return renderToString(
    <StrictMode>
      <StaticRouter location={url}>
        <Suspense fallback={<div className="min-h-[100dvh]" />}>
          <Routes>
            <Route element={<RootLayout />}>
              <Route index element={<Home />} />
            </Route>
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
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </StaticRouter>
    </StrictMode>
  );
}
