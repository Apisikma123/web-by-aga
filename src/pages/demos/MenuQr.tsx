import { Coffee, Minus, Plus, QrCode, ShoppingBag, UtensilsCrossed, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { DemoBar } from '../../components/ui/DemoBar';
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
  },
  {
    id: 'american-citrus',
    name: 'Iced Americano Citrus',
    category: 'Kopi',
    price: 24000,
    desc: 'Double shot espresso dingin dengan perasan jeruk sunkist segar.',
    image: '/images/umkm/umkm-workspace.webp',
  },
  {
    id: 'caramel-oat',
    name: 'Caramel Oat Latte',
    category: 'Kopi',
    price: 29000,
    desc: 'Espresso lembut dipadu susu oat creamy dan saus karamel rumahan.',
    tag: 'Baru',
    image: '/images/umkm/umkm-cafe.webp',
  },
  {
    id: 'matcha-uji',
    name: 'Creamy Matcha Latte',
    category: 'Non-Kopi',
    price: 26000,
    desc: 'Bubuk matcha Jepang murni tanpa perisa buatan, bisa pilih panas atau dingin.',
    tag: 'Favorit',
    image: '/images/umkm/umkm-cafe.webp',
  },
  {
    id: 'lychee-tea',
    name: 'Sparkling Lychee Tea',
    category: 'Non-Kopi',
    price: 21000,
    desc: 'Teh melati seduh dingin dengan buah leci utuh dan soda ringan.',
    image: '/images/umkm/umkm-cafe.webp',
  },
  {
    id: 'croissant-butter',
    name: 'Butter Croissant Hangat',
    category: 'Pastry',
    price: 25000,
    desc: 'Dipanggang fresh tiap pagi dengan mentega Prancis berlapis renyah.',
    tag: 'Fresh Oven',
    image: '/images/umkm/umkm-workspace.webp',
  },
  {
    id: 'banana-bread',
    name: 'Cinnamon Banana Cake',
    category: 'Pastry',
    price: 20000,
    desc: 'Kue pisang lembut aroma kayu manis, teman pas untuk kopi hitam.',
    image: '/images/umkm/umkm-workspace.webp',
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
      ? `Halo Kedai Kopi Senja (Demo Menu QR), pesanan untuk ${table}: ${cartLines
          .map((l) => `${l.qty}x ${l.name}`)
          .join(', ')}. Total Rp${totalPrice.toLocaleString('id-ID')}.`
      : `Halo Kedai Kopi Senja (Demo Menu QR), saya ingin pesan untuk ${table}.`;

  return (
    <div className="min-h-screen bg-[#F7F3EC] font-manrope text-[#231A15]">
      <DemoBar title="Kedai Kopi Senja (Menu Digital + QR)" />

      {/* Warm Cafe Header */}
      <header className="border-b border-[#E5DACB] bg-[#231A15] text-[#FAF6EF]">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-4 py-6 sm:px-8">
          <div>
            <p className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-[#D89A56]">
              <Coffee className="size-3.5" aria-hidden="true" />
              Paket Menu Digital + QR · Scan di Meja
            </p>
            <h1 className="font-cormorant mt-1 text-3xl font-medium tracking-tight sm:text-4xl">Kedai Kopi Senja</h1>
            <p className="mt-1 text-xs text-[#D7C9BA] sm:text-sm">
              Buka Setiap Hari 07.30 - 22.00 WIB · Pesan langsung dari meja tanpa antre kasir.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <label htmlFor="table-select" className="sr-only">
              Pilih nomor meja
            </label>
            <select
              id="table-select"
              value={table}
              onChange={(e) => setTable(e.target.value)}
              className="min-h-10 rounded-full border border-[#D89A56]/40 bg-[#32251E] px-4 text-xs font-semibold text-[#FAF6EF]"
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
              className="inline-flex min-h-10 items-center gap-2 rounded-full bg-[#D89A56] px-4 text-xs font-bold text-[#231A15] transition-base hover:bg-[#E7B172]"
            >
              <QrCode className="size-4" aria-hidden="true" />
              Preview QR Meja
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto grid max-w-5xl gap-6 px-4 pb-24 pt-7 sm:px-8 lg:grid-cols-[1.35fr_0.65fr] lg:pb-10">
        {/* Category filter + menu cards */}
        <div>
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((cat) => {
              const active = cat === category;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`min-h-9 rounded-full px-4 text-xs font-bold transition-base ${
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

          <div className="mt-5 grid gap-3.5 sm:grid-cols-2">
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
                        {item.tag && (
                          <span className="shrink-0 text-[11px] font-bold text-[#9A581B]">{item.tag}</span>
                        )}
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-[#6E5B4D]">{item.desc}</p>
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
                <UtensilsCrossed className="size-4 text-[#9A581B]" aria-hidden="true" />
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
              message={waOrderText}
              className="mt-4 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-[#231A15] px-4 text-xs font-bold text-[#FAF6EF] transition-base hover:bg-[#3A2B23] disabled:opacity-60"
            >
              <ShoppingBag className="size-4 text-[#D89A56]" aria-hidden="true" />
              Kirim Pesanan ke WA Kasir
            </WhatsAppLink>
          </div>

          <div className="flex items-center gap-4 rounded-2xl border border-[#E5DACB] bg-[#231A15] p-4 text-[#FAF6EF]">
            <TableQrSvg table={table} />
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#D89A56]">Siap Cetak di Meja</p>
              <p className="mt-1 text-sm font-bold">{table}</p>
              <p className="mt-1 text-xs leading-relaxed text-[#D7C9BA]">
                Pelanggan scan QR akrilik meja, menu langsung terbuka di HP tanpa install aplikasi.
              </p>
            </div>
          </div>
        </aside>
      </main>

      {/* Mobile sticky table order bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#E5DACB] bg-[#FAF6EF]/95 px-4 py-3 backdrop-blur-sm lg:hidden">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-3">
          <div>
            <p className="text-[11px] font-semibold text-[#786557]">
              {table} · {totalCount} item
            </p>
            <p className="text-base font-extrabold text-[#231A15] tabular-nums">
              Rp{totalPrice.toLocaleString('id-ID')}
            </p>
          </div>
          <WhatsAppLink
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
