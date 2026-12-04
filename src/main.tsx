import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import './styles/globals.css';
import App from './App';

const rootElement = document.getElementById('root');

if (!rootElement) {
  throw new Error('Root element #root tidak ditemukan.');
}

const app = (
  <StrictMode>
    <App />
  </StrictMode>
);

if (
  rootElement.dataset.prerendered === '/' &&
  window.location.pathname === '/' &&
  rootElement.hasChildNodes()
) {
  hydrateRoot(rootElement, app);
} else {
  rootElement.innerHTML = '';
  createRoot(rootElement).render(app);
}
