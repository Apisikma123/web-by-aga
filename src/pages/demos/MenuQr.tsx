import { Coffee, Minus, Plus, QrCode, ShoppingBag, ForkKnife, X } from '@phosphor-icons/react';
import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { DemoBar } from '../../components/ui/DemoBar';
import { DemoProofSection, DemoTopCallStrip } from '../../components/ui/DemoConversionKit';
import { demoConversion } from '../../data/demoConversion';
import { WhatsAppLink } from '../../components/ui/WhatsAppLink';

type MenuCategory = 'Semua' | 'Kopi' | 'Non-Kopi' | 'Pastry';

interface MenuItem {
  readonly id: string;
  readonly name: string;
  readonly category: Exclude<MenuCategory, 'Semua'>;
  readonly price: number;
  readonly desc: string;
  readonly tag?: string;
  readonly image: string;
  readonly customizable?: boolean;
}

const menuItems: readonly MenuItem[] = [
  {
    id: 'es-kopi-senja',
    name: 'Es Kopi Susu Gula Aren',
    category: 'Kopi',
    price: 22000,
    desc: 'Espresso house blend Arabika-Robusta dengan gula aren organik dan susu segar.',
    tag: 'Favorit',
    image: '/images/umkm/umkm-cafe.webp',
    customizable: true,
  },
  {
    id: 'american-citrus',
    name: 'Iced Americano Citrus',
    category: 'Kopi',
    price: 24000,
    desc: 'Double shot espresso dingin dengan perasan jeruk sunkist segar.',
    image: '/images/umkm/umkm-workspace.webp',
    customizable: true,
  },
  {
    id: 'caramel-oat',
    name: 'Caramel Oat Latte',
    category: 'Kopi',
    price: 29000,
    desc: 'Espresso lembut dipadu susu oat creamy dan saus karamel rumahan.',
    tag: 'Baru',
    image: '/images/umkm/umkm-cafe.webp',
    customizable: true,
  },
  {
    id: 'matcha-uji',
    name: 'Creamy Matcha Latte',
    category: 'Non-Kopi',
    price: 26000,
    desc: 'Bubuk matcha Jepang murni tanpa perisa buatan, bisa pilih panas atau dingin.',
    tag: 'Favorit',
    image: '/images/demos/menu-qr/croissant-matcha.webp',
    customizable: true,
  },
  {
    id: 'lychee-tea',
    name: 'Sparkling Lychee Tea',
    category: 'Non-Kopi',
    price: 21000,
    desc: 'Teh melati seduh dingin dengan buah leci utuh dan soda ringan.',
    image: '/images/umkm/umkm-workspace.webp',
    customizable: true,
  },
  {
    id: 'croissant-butter',
    name: 'Butter Croissant Hangat',
    category: 'Pastry',
    price: 25000,
    desc: 'Dipanggang fresh tiap pagi dengan mentega Prancis berlapis renyah.',
    tag: 'Fresh Oven',
    image: '/images/demos/menu-qr/croissant-matcha.webp',
  },
  {
    id: 'banana-bread',
    name: 'Cinnamon Banana Cake',
    category: 'Pastry',
    price: 20000,
    desc: 'Kue pisang lembut aroma kayu manis, teman pas untuk kopi hitam.',
    image: '/images/umkm/umkm-cafe.webp',
  },
];

const categories: readonly MenuCategory[] = ['Semua', 'Kopi', 'Non-Kopi', 'Pastry'];
const tables = ['Meja 01', 'Meja 02', 'Meja 03', 'Meja 04', 'Meja 05', 'Take Away'] as const;

/** QR pattern deterministik untuk simulasi kartu QR meja siap cetak. */
function TableQrSvg({ table }: { table: string }) {
  const seed = table.split('').reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
  const cells: { x: number; y: number }[] = [];
  for (let r = 0; r < 11; r++) {
    for (let c = 0; c < 11; c++) {
      const inFinder = (r < 4 && c < 4) || (r < 4 && c > 6) || (r > 6 && c < 4);
      if (!inFinder && ((r * 13 + c * 7 + seed) % 3 === 0 || (r + c + seed) % 5 === 0)) {
        cells.push({ x: c * 10 + 10, y: r * 10 + 10 });
      }
    }
  }
  return (
    <svg viewBox="0 0 130 130" className="size-36 rounded-xl bg-white p-2" role="img" aria-label={`QR Code ${table}`}>
      <rect x="10" y="10" width="30" height="30" rx="3" fill="none" stroke="#231A15" strokeWidth="6" />
      <rect x="20" y="20" width="10" height="10" fill="#231A15" />
      <rect x="90" y="10" width="30" height="30" rx="3" fill="none" stroke="#231A15" strokeWidth="6" />
      <rect x="100" y="20" width="10" height="10" fill="#231A15" />
      <rect x="10" y="90" width="30" height="30" rx="3" fill="none" stroke="#231A15" strokeWidth="6" />
      <rect x="20" y="100" width="10" height="10" fill="#231A15" />
      {cells.map((cell, i) => (
        <rect key={i} x={cell.x} y={cell.y} width="8" height="8" rx="1.5" fill="#231A15" />
      ))}
    </svg>
  );
}

export default function MenuQrDemo() {
  const [category, setCategory] = useState<MenuCategory>('Semua');
  const [table, setTable] = useState<string>('Meja 03');
  const [sugar, setSugar] = useState<'Normal' | 'Less Sugar'>('Normal');
  const [ice, setIce] = useState<'Dingin' | 'Panas'>('Dingin');
  const [cart, setCart] = useState<Record<string, number>>({ 'es-kopi-senja': 2, 'croissant-butter': 1 });
  const [showQrModal, setShowQrModal] = useState(false);

  useEffect(() => {
    document.title = 'Kedai Kopi Senja | Demo Menu Digital + QR | Web by Aga';
  }, []);

  useEffect(() => {
    if (!showQrModal) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setShowQrModal(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [showQrModal]);

  const [searchParams] = useSearchParams();
  const isShot = searchParams.get('shot') === '1';
  const visible = category === 'Semua' ? menuItems : menuItems.filter((m) => m.category === category);

  const adjust = (id: string, delta: number) => {
    setCart((prev) => {
      const next = (prev[id] ?? 0) + delta;
      if (next <= 0) {
        const rest = { ...prev };
        delete rest[id];
        return rest;
      }
      return { ...prev, [id]: next };
    });
  };

  const cartLines = menuItems
    .filter((m) => (cart[m.id] ?? 0) > 0)
    .map((m) => ({ ...m, qty: cart[m.id] ?? 0 }));
  const totalCount = cartLines.reduce((s, l) => s + l.qty, 0);
  const totalPrice = cartLines.reduce((s, l) => s + l.price * l.qty, 0);

  const waOrderText =
    cartLines.length > 0
      ? `Halo Kedai Kopi Senja (Demo Menu QR),\nPesanan ${table} (${ice}, ${sugar}):\n${cartLines
          .map((l) => `- ${l.qty}x ${l.name} (Rp${(l.qty * l.price).toLocaleString('id-ID')})`)
          .join('\n')}\nTotal: Rp${totalPrice.toLocaleString('id-ID')}`
      : `Halo Kedai Kopi Senja (Demo Menu QR), saya ingin pesan untuk ${table}.`;

  return (
    <div className="min-h-[100dvh] overflow-x-clip bg-[#F7F3EC] font-manrope text-[#231A15]">
      <DemoBar title="Kedai Kopi Senja (Menu Digital + QR)" />
      <DemoTopCallStrip config={demoConversion['menu-qr']} />

      {/* Full-Viewport Specialty Roastery Cover Hero (100dvh PC) */}
      <header
        className={`relative isolate flex w-full flex-col justify-between overflow-hidden border-b border-[#3A2B23] bg-[#16110E] text-[#FAF6EF] ${
          isShot ? 'min-h-[100dvh]' : 'min-h-[calc(100dvh-3rem)]'
        }`}
      >
        <img
          src="/images/umkm/umkm-cafe.webp"
          alt="Bar seduh kopi dan suasana hangat Kedai Kopi Senja"
          fetchPriority="high"
          className="pointer-events-none absolute inset-0 -z-20 h-full w-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-[#16110E]/94 via-[#16110E]/74 to-[#16110E]/38"
        />

        <div className="mx-auto flex h-16 w-full max-w-[1440px] items-center justify-between gap-2 border-b border-white/12 px-3 sm:px-8">
          <span className="inline-flex min-w-0 items-center gap-2 font-cormorant text-xl font-medium text-white sm:text-2xl">
            <Coffee className="size-4 shrink-0 text-[#D89A56]" aria-hidden="true" />
            <span className="truncate">Kedai Kopi Senja</span>
          </span>
          <a
            href="#daftar-menu"
            className="inline-flex h-10 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl bg-[#D89A56] px-3 text-xs font-bold text-[#16110E] transition-base hover:bg-[#E7B172] sm:gap-2 sm:px-4"
          >
            <ShoppingBag className="size-3.5" aria-hidden="true" />
            Keranjang ({totalCount})
          </a>
        </div>

        <div className="mx-auto grid w-full max-w-[1440px] flex-1 items-end gap-10 px-4 pb-24 pt-12 sm:px-8 sm:pb-16 sm:pt-16 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#D89A56]">
              Demo Konsep: Menu Digital + QR (07.30 - 22.00 WIB)
            </p>
            <h1 className="font-cormorant mt-4 text-balance text-5xl font-medium leading-[1.03] tracking-tight text-white sm:text-6xl lg:text-[4.5rem]">
              Antre kasir panjang saat jam ramai? Pesan kopi &amp; croissant dari meja.
            </h1>
            <p className="mt-5 max-w-[48ch] text-sm leading-relaxed text-[#E3D6C7] sm:text-base">
              Scan QR di meja, atur level gula dan es sesuai selera, lalu kirim pesanan langsung ke kasir tanpa antre.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#daftar-menu"
                className="inline-flex min-h-12 items-center whitespace-nowrap rounded-xl bg-[#D89A56] px-7 text-sm font-bold text-[#16110E] transition-base hover:bg-[#E7B172]"
              >
                Lihat Menu &amp; Pesan
              </a>
              <label htmlFor="table-select" className="sr-only">
                Pilih nomor meja
              </label>
              <select
                id="table-select"
                value={table}
                onChange={(e) => setTable(e.target.value)}
                className="min-h-12 rounded-xl border border-[#D89A56]/50 bg-[#231A15]/90 px-4 text-xs font-semibold text-[#FAF6EF] sm:text-sm"
              >
                {tables.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
              <button
                type="button"
                onClick={() => setShowQrModal(true)}
                className="inline-flex min-h-12 items-center gap-2 whitespace-nowrap rounded-xl border border-white/30 bg-[#16110E]/65 px-5 text-xs font-bold text-white transition-base hover:border-[#D89A56] sm:text-sm"
              >
                <QrCode className="size-4 text-[#D89A56]" aria-hidden="true" />
                Preview QR Meja
              </button>
            </div>
          </div>

          <div className="hidden lg:col-span-5 lg:block">
            <div className="overflow-hidden rounded-2xl border border-white/15 bg-[#1E1612]/90 p-3 backdrop-blur-md">
              <img
                src="/images/demos/menu-qr/croissant-matcha.webp"
                alt="Croissant hangat dan matcha latte dingin di Kedai Kopi Senja"
                className="aspect-[16/10] w-full rounded-xl object-cover"
              />
              <div className="mt-3 flex items-center justify-between px-2 pb-1 text-xs text-[#D7C9BA]">
                <span>Signature Bakehouse · Dipanggang tiap pagi</span>
                <span className="font-bold text-[#D89A56]">Pesan dari meja</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main id="daftar-menu" className="mx-auto grid max-w-[1440px] gap-8 px-4 pb-24 pt-10 sm:px-8 lg:grid-cols-[1.45fr_0.55fr] lg:py-14">
        {/* Category filter + drink customization + menu grid */}
        <div>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2">
              {categories.map((cat) => {
                const active = cat === category;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategory(cat)}
                    className={`min-h-10 rounded-full px-4 text-xs font-bold transition-base ${
                      active
                        ? 'bg-[#231A15] text-[#FAF6EF]'
                        : 'border border-[#DDD0BF] bg-white text-[#5B483B] hover:border-[#231A15]'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-2 text-xs">
              <div className="inline-flex rounded-full border border-[#DDD0BF] bg-white p-1">
                {(['Dingin', 'Panas'] as const).map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setIce(t)}
                    className={`rounded-full px-3 py-1 font-semibold transition-base ${
                      ice === t ? 'bg-[#9A581B] text-white' : 'text-[#5B483B]'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
              <div className="inline-flex rounded-full border border-[#DDD0BF] bg-white p-1">
                {(['Normal', 'Less Sugar'] as const).map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSugar(s)}
                    className={`rounded-full px-3 py-1 font-semibold transition-base ${
                      sugar === s ? 'bg-[#9A581B] text-white' : 'text-[#5B483B]'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {visible.map((item) => {
              const qty = cart[item.id] ?? 0;
              return (
                <article
                  key={item.id}
                  className="flex flex-col overflow-hidden rounded-2xl border border-[#E5DACB] bg-white shadow-soft"
                >
                  <div className="aspect-[16/10] w-full overflow-hidden bg-[#ECE3D6]">
                    <img src={item.image} alt={item.name} className="h-full w-full object-cover" loading="lazy" />
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-4">
                    <div>
                      <div className="flex items-baseline justify-between gap-2">
                        <h2 className="text-base font-bold leading-snug text-[#231A15]">{item.name}</h2>
                        {item.tag && <span className="shrink-0 text-[11px] font-bold text-[#9A581B]">{item.tag}</span>}
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-[#6E5B4D]">{item.desc}</p>
                      {item.customizable && (
                        <p className="mt-2 text-[11px] font-medium text-[#8C6D53]">
                          Pilihan: {ice} · {sugar}
                        </p>
                      )}
                    </div>

                    <div className="mt-4 flex items-center justify-between gap-2">
                      <span className="text-base font-extrabold text-[#9A581B] tabular-nums">
                        Rp{item.price.toLocaleString('id-ID')}
                      </span>
                      {qty === 0 ? (
                        <button
                          type="button"
                          onClick={() => adjust(item.id, 1)}
                          className="inline-flex min-h-9 items-center gap-1 rounded-full bg-[#231A15] px-3.5 text-xs font-bold text-[#FAF6EF] transition-base hover:bg-[#3A2B23]"
                        >
                          <Plus className="size-3.5" aria-hidden="true" />
                          Tambah
                        </button>
                      ) : (
                        <div className="inline-flex items-center gap-2 rounded-full border border-[#D8C7B2] bg-[#FAF6EF] px-1.5 py-1">
                          <button
                            type="button"
                            onClick={() => adjust(item.id, -1)}
                            aria-label={`Kurangi ${item.name}`}
                            className="grid size-7 place-items-center rounded-full bg-white text-[#231A15] shadow-xs"
                          >
                            <Minus className="size-3.5" aria-hidden="true" />
                          </button>
                          <span className="min-w-5 text-center text-xs font-bold tabular-nums">{qty}</span>
                          <button
                            type="button"
                            onClick={() => adjust(item.id, 1)}
                            aria-label={`Tambah ${item.name}`}
                            className="grid size-7 place-items-center rounded-full bg-[#231A15] text-white"
                          >
                            <Plus className="size-3.5" aria-hidden="true" />
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Sticky Table Order Summary + QR Card */}
        <aside className="space-y-4 lg:sticky lg:top-16 lg:self-start">
          <div className="rounded-2xl border border-[#E5DACB] bg-white p-5 shadow-soft">
            <div className="flex items-center justify-between">
              <h2 className="flex items-center gap-2 text-base font-bold text-[#231A15]">
                <ForkKnife className="size-4 text-[#9A581B]" aria-hidden="true" />
                Catatan Pesanan
              </h2>
              <span className="rounded-full bg-[#F7EFE4] px-2.5 py-0.5 text-xs font-bold text-[#9A581B]">{table}</span>
            </div>

            {cartLines.length === 0 ? (
              <p className="mt-4 text-xs text-[#786557]">Belum ada menu dipilih. Klik Tambah pada menu di samping.</p>
            ) : (
              <ul className="mt-4 divide-y divide-[#F0E6D9] text-sm">
                {cartLines.map((line) => (
                  <li key={line.id} className="flex items-center justify-between gap-2 py-2.5">
                    <div>
                      <p className="font-semibold text-[#231A15]">{line.name}</p>
                      <p className="text-xs text-[#786557]">
                        {line.qty} x Rp{line.price.toLocaleString('id-ID')}
                      </p>
                    </div>
                    <span className="font-bold text-[#231A15] tabular-nums">
                      Rp{(line.qty * line.price).toLocaleString('id-ID')}
                    </span>
                  </li>
                ))}
              </ul>
            )}

            <div className="mt-4 flex items-baseline justify-between border-t border-[#E5DACB] pt-3.5">
              <span className="text-xs font-semibold uppercase tracking-wide text-[#786557]">
                Total ({totalCount} item)
              </span>
              <span className="text-xl font-extrabold text-[#231A15] tabular-nums">
                Rp{totalPrice.toLocaleString('id-ID')}
              </span>
            </div>

            <WhatsAppLink
              previewOnEmpty
              message={waOrderText}
              className="mt-4 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-[#231A15] px-4 text-xs font-bold text-[#FAF6EF] transition-base hover:bg-[#3A2B23]"
            >
              <ShoppingBag className="size-4 text-[#D89A56]" aria-hidden="true" />
              Kirim Pesanan ke WA Kasir
            </WhatsAppLink>
          </div>

          <div className="flex items-center gap-4 rounded-2xl border border-[#E5DACB] bg-[#231A15] p-4 text-[#FAF6EF]">
            <TableQrSvg table={table} />
            <div>
              <p className="text-xs font-bold text-[#D89A56]">Siap Cetak · {table}</p>
              <p className="mt-1 text-xs leading-relaxed text-[#D7C9BA]">
                Pelanggan scan QR akrilik meja, menu langsung terbuka di HP tanpa install aplikasi.
              </p>
            </div>
          </div>
        </aside>
      </main>

      <DemoProofSection config={demoConversion['menu-qr']} />

      <footer className="border-t border-[#E5DACB] bg-[#1E1612] py-8 text-[#D7C9BA]">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 text-xs sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p className="font-semibold text-[#FAF6EF]">Kedai Kopi Senja · Jl. Dr. Mansyur No. 72</p>
          <p>Konsep demo Paket Menu Digital + QR buatan Web by Aga.</p>
        </div>
      </footer>

      {/* Mobile sticky table order bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#E5DACB] bg-[#FAF6EF]/95 px-4 py-3 backdrop-blur-sm lg:hidden">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3">
          <div>
            <p className="text-[11px] font-semibold text-[#786557]">
              {table} · {totalCount} item
            </p>
            <p className="text-base font-extrabold text-[#231A15] tabular-nums">
              Rp{totalPrice.toLocaleString('id-ID')}
            </p>
          </div>
          <WhatsAppLink
            previewOnEmpty
            message={waOrderText}
            className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full bg-[#231A15] px-4 text-xs font-bold text-[#FAF6EF]"
          >
            <ShoppingBag className="size-3.5 text-[#D89A56]" aria-hidden="true" />
            Kirim ke WA Kasir
          </WhatsAppLink>
        </div>
      </div>

      {showQrModal && (
        <div
          onClick={() => setShowQrModal(false)}
          className="fixed inset-0 z-50 grid place-items-center bg-black/65 p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Kartu QR Meja Siap Cetak"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-sm rounded-3xl bg-[#FAF6EF] p-6 text-center text-[#231A15] shadow-float"
          >
            <button
              type="button"
              onClick={() => setShowQrModal(false)}
              aria-label="Tutup preview QR"
              className="absolute right-4 top-4 grid size-9 place-items-center rounded-full bg-[#EAE0D1] text-[#231A15]"
            >
              <X className="size-4" aria-hidden="true" />
            </button>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#9A581B]">Kedai Kopi Senja</p>
            <h2 className="font-cormorant mt-1 text-3xl font-medium">Scan Menu Digital</h2>
            <p className="mt-1 text-xs font-semibold text-[#6E5B4D]">{table}</p>
            <div className="mt-5 flex justify-center">
              <TableQrSvg table={table} />
            </div>
            <p className="mt-4 text-xs leading-relaxed text-[#6E5B4D]">
              File QR resolusi tinggi disediakan siap cetak untuk tent card akrilik meja kasir maupun stiker meja.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
