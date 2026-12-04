import { StrictMode, Suspense } from 'react';
import { renderToString } from 'react-dom/server';
import { Navigate, Route, Routes, StaticRouter } from 'react-router-dom';
import { RootLayout } from './components/layout/RootLayout';
import { Home } from './pages/Home';
import Catalog from './pages/demos/Catalog';
import Contractor from './pages/demos/Contractor';
import Interior from './pages/demos/Interior';
import Photography from './pages/demos/Photography';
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
            <Route path="demo/interior" element={<Interior />} />
            <Route path="demo/photography" element={<Photography />} />
            <Route path="demo/wedding" element={<Wedding />} />
            <Route path="demo/contractor" element={<Contractor />} />
            <Route path="demo/catalog" element={<Catalog />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </StaticRouter>
    </StrictMode>
  );
}
