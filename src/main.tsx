import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import './styles/globals.css';
import App from './App';
import { initOptionalAnalytics } from './lib/analytics';
import { normalizeRoutePath } from './data/seo';

const rootElement = document.getElementById('root');

if (!rootElement) {
  throw new Error('Root element #root tidak ditemukan.');
}

initOptionalAnalytics();

const app = (
  <StrictMode>
    <App />
  </StrictMode>
);

const currentPath = normalizeRoutePath(window.location.pathname);
const prerenderedPath = rootElement.dataset.prerendered;

if (
  prerenderedPath &&
  prerenderedPath === currentPath &&
  !currentPath.startsWith('/demo/') &&
  rootElement.hasChildNodes()
) {
  hydrateRoot(rootElement, app);
} else {
  rootElement.innerHTML = '';
  createRoot(rootElement).render(app);
}
