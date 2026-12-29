import { Outlet } from 'react-router-dom';
import { ConsentBanner } from '../ui/ConsentBanner';
import { MobileStickyBar } from '../ui/MobileStickyBar';
import { Footer } from './Footer';
import { Navbar } from './Navbar';

export function RootLayout() {
  return (
    <div className="relative">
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
      <MobileStickyBar lang="id" />
      <ConsentBanner lang="id" />
    </div>
  );
}
