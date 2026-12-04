import {
  Building2,
  CalendarCheck,
  Images,
  KeyRound,
  MapPinned,
  PanelTop,
  QrCode,
  ShoppingBag,
  Workflow,
  type LucideIcon,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { pricingPackages, type PackageGroup } from '../../data/pricing';
import { Container } from '../ui/Container';

const icons: Record<string, LucideIcon> = {
  PKG_WEB_MINI: PanelTop,
  PKG_MENU_DIGITAL: QrCode,
  PKG_PROFIL_USAHA: Building2,
  PKG_PORTOFOLIO: Images,
  PKG_KATALOG_PRODUK: ShoppingBag,
  PKG_KOST_RENTAL: KeyRound,
  PKG_BOOKING_LITE: CalendarCheck,
  PKG_DIGITAL_LENGKAP: MapPinned,
  PKG_CUSTOM_APP: Workflow,
};

const groups: { title: string; members: PackageGroup[] }[] = [
  { title: 'Mulai tampil online', members: ['start'] },
  { title: 'Jualan dan reservasi', members: ['sell'] },
  { title: 'Lengkap dan sistem khusus', members: ['complete', 'custom'] },
];

export function Services() {
  return (
    <section id="layanan" className="overflow-x-clip border-b border-line bg-paper py-20 sm:py-28">
      <Container className="grid gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <h2 className="font-display text-balance text-3xl font-bold leading-tight tracking-[-0.02em] sm:text-[2.6rem]">
              Layanan sesuai jenis usaha Anda.
            </h2>
            <p className="mt-4 max-w-[46ch] text-base leading-relaxed text-ink-muted sm:text-lg">
              Pilih dari kebutuhan, bukan dari istilah teknis. Detail isi dan harga setiap paket ada di bagian harga.
            </p>
            <Link
              to="/#harga"
              className="mt-6 inline-flex min-h-11 items-center text-[15px] font-semibold text-blue underline-offset-4 hover:underline"
            >
              Bandingkan harga paket
            </Link>
          </div>
        </div>

        <div className="space-y-10 lg:col-span-8">
          {groups.map((g) => (
            <div key={g.title} className="scroll-slide-right">
              <h3 className="border-b-2 border-navy pb-3 text-sm font-semibold text-ink">{g.title}</h3>
              <ul className="divide-y divide-line">
                {pricingPackages
                  .filter((p) => g.members.includes(p.group))
                  .map((p) => {
                    const Icon = icons[p.id] ?? PanelTop;
                    return (
                      <li key={p.id} className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 py-5 sm:gap-x-5 md:grid-cols-[auto_1fr_13rem]">
                        <span className="row-span-2 grid size-11 place-items-center rounded-xl bg-mist text-forest ring-1 ring-line md:row-span-1">
                          <Icon className="size-5" strokeWidth={1.75} aria-hidden="true" />
                        </span>
                        <div>
                          <p className="text-lg font-semibold tracking-tight">{p.name}</p>
                          <p className="mt-1 text-[15px] leading-relaxed text-ink-muted">{p.summary}</p>
                        </div>
                        <p className="col-start-2 text-sm text-ink-muted md:col-start-3 md:pt-1.5">
                          <span className="font-medium text-ink">Cocok untuk:</span> {p.targetNiche}
                        </p>
                      </li>
                    );
                  })}
              </ul>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
