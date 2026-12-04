import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { portfolioItems, type PortfolioItem } from '../../data/portfolio';
import { Container } from '../ui/Container';
import { BrowserFrame, PhoneFrame } from '../ui/DeviceFrames';

const spans = ['lg:col-span-7', 'lg:col-span-5', 'lg:col-span-5', 'lg:col-span-7', 'lg:col-span-12'];

function DemoCard({ item, idx, wide, span }: { item: PortfolioItem; idx: number; wide: boolean; span: string }) {
  return (
    <article
      data-demo-idx={idx}
      className={`scroll-demo-card group relative flex flex-col overflow-hidden rounded-3xl ${item.tone} ${span} ${
        wide ? 'lg:grid lg:grid-cols-[0.8fr_1.2fr] lg:items-center' : ''
      }`}
    >
      <div className="flex flex-col gap-3 p-6 sm:p-8">
        <p className="text-sm font-medium opacity-85">{item.category}</p>
        <h3 className="text-2xl font-bold tracking-tight sm:text-[1.7rem]">{item.brand}</h3>
        <p className="max-w-md text-[15px] leading-relaxed opacity-90">{item.summary}</p>
        <Link
          to={item.demoPath}
          className="mt-2 inline-flex min-h-11 w-fit items-center gap-2 rounded-full bg-white px-5 text-sm font-semibold text-navy transition-base after:absolute after:inset-0 group-hover:gap-3"
        >
          Lihat Demo
          <ArrowUpRight className="size-4" aria-hidden="true" />
          <span className="sr-only">{item.brand}</span>
        </Link>
      </div>

      <div className={`relative mt-auto px-6 sm:px-8 ${wide ? 'lg:py-10 lg:pl-0' : ''}`}>
        <div className="relative pb-6 transition-base group-hover:-translate-y-1 sm:pb-8">
          <div className="scroll-device-browser w-[84%]">
            <BrowserFrame src={item.desktopImage} alt={`Tampilan desktop demo ${item.brand}`} />
          </div>
          <div className="scroll-device-phone absolute bottom-3 right-0 w-[24%] sm:bottom-4">
            <PhoneFrame src={item.mobileImage} alt={`Tampilan mobile demo ${item.brand}`} />
          </div>
        </div>
      </div>
    </article>
  );
}

export function Portfolio() {
  return (
    <section id="contoh" className="overflow-x-clip py-20 sm:py-28">
      <Container>
        <div className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-forest">Konsep Demo Interaktif</p>
          <h2 className="font-display mt-3 text-balance text-3xl font-bold leading-tight tracking-[-0.02em] sm:text-[2.6rem]">
            Contoh Website untuk Berbagai Jenis Bisnis.
          </h2>
          <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-ink-muted sm:text-lg">
            Setiap contoh punya identitas desain sendiri dan bisa dibuka langsung, di desktop maupun HP. Semuanya
            konsep demo buatan Web by Aga, terpisah dari daftar proyek klien nyata di bagian berikutnya.
          </p>
        </div>

        <div className="mt-12 grid gap-4 sm:gap-5 lg:grid-cols-12">
          {portfolioItems.map((item, i) => (
            <DemoCard key={item.slug} item={item} idx={i} wide={i === 4} span={spans[i] ?? ''} />
          ))}
        </div>
      </Container>
    </section>
  );
}
