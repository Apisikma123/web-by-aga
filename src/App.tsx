import { lazy, Suspense, useEffect, useRef } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { RootLayout } from './components/layout/RootLayout';
import { Home } from './pages/Home';

const demos = {
  servis: lazy(() => import('./pages/demos/Servis')),
  laundry: lazy(() => import('./pages/demos/Laundry')),
  bengkel: lazy(() => import('./pages/demos/Bengkel')),
  salon: lazy(() => import('./pages/demos/Salon')),
  petcare: lazy(() => import('./pages/demos/PetCare')),
  percetakan: lazy(() => import('./pages/demos/Percetakan')),
  mini: lazy(() => import('./pages/demos/Mini')),
  'menu-qr': lazy(() => import('./pages/demos/MenuQr')),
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
      <ScrollManager />
      <Suspense fallback={<div className="min-h-[100dvh]" />}>
        <Routes>
          <Route element={<RootLayout />}>
            <Route index element={<Home />} />
          </Route>
          {Object.entries(demos).map(([slug, Demo]) => (
            <Route key={slug} path={`demo/${slug}`} element={<Demo />} />
          ))}
          <Route path="*" element={<Navigate to="/" replace />} />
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
