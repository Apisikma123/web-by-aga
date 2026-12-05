import { Outlet } from 'react-router-dom';
import { Footer } from './Footer';
import { Navbar } from './Navbar';

export function RootLayout() {
  return (
    <div className="relative">
      <div aria-hidden="true" className="studio-grain pointer-events-none fixed inset-0 z-30 opacity-[0.028]" />
      <a
        href="#konten"
        className="fixed left-4 top-3 z-50 -translate-y-20 rounded-full bg-navy px-4 py-2 text-sm font-semibold text-white focus:translate-y-0"
      >
        Lewati ke konten
      </a>
      <Navbar />
      <main id="konten">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
