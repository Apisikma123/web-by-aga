import { Check, Eye, List, ChatCircle, Minus, Plus, MagnifyingGlass, ShoppingBag, Trash, Truck, X } from '@phosphor-icons/react';
import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { DemoBar } from '../../components/ui/DemoBar';
import { DemoProofSection, DemoTopCallStrip } from '../../components/ui/DemoConversionKit';
import { demoConversion } from '../../data/demoConversion';
import { buildWhatsAppUrl } from '../../config/site';
import { formatRupiah } from '../../data/pricing';
import { useDisclosure } from '../../hooks/useDisclosure';

type CatalogCategory = 'Semua' | 'Tas' | 'Keranjang' | 'Lampu' | 'Meja';
type SortMode = 'default' | 'asc' | 'desc';
type FinishOption = 'Natural Matte' | 'Honey Varnish';

interface Product {
  id: string;
  name: string;
  category: Exclude<CatalogCategory, 'Semua'>;
  price: number;
  spec: string;
  care: string;
  leadTime: string;
  image: string;
  alt: string;
  featured?: boolean;
}

const categories: readonly CatalogCategory[] = ['Semua', 'Tas', 'Keranjang', 'Lampu', 'Meja'];
const finishes: readonly FinishOption[] = ['Natural Matte', 'Honey Varnish'];
const shippingOptions = ['Kargo Reguler', 'Instan Dalam Kota', 'Ambil di Workshop'] as const;

const products: readonly Product[] = [
  {
    id: 'tas-bulat-rotan',
    name: 'Tas Selempang Rotan Lingkar',
    category: 'Tas',
    price: 245000,
    spec: 'Diameter 20 cm, tali kulit sintetis, kancing kait kuningan',
    care: 'Simpan di tempat kering, bersihkan debu dengan kuas halus.',
    leadTime: 'Siap kirim 1 - 2 hari kerja',
    image: '/images/demos/catalog/bag.webp',
    alt: 'Tas tangan rotan bulat anyaman halus dengan tali cokelat',
    featured: true,
  },
  {
    id: 'keranjang-tutup',
    name: 'Keranjang Penyimpanan Bertutup',
    category: 'Keranjang',
    price: 185000,
    spec: 'Tinggi 28 cm, anyaman rapat, cocok untuk ruang tamu atau dapur',
    care: 'Lap dengan kain lembap lalu angin-anginkan hingga kering.',
    leadTime: 'Siap kirim 1 - 2 hari kerja',
    image: '/images/demos/catalog/basket.webp',
    alt: 'Keranjang rotan bertutup dengan pegangan atas berbahan alami',
  },
  {
    id: 'kap-lampu-gantung',
    name: 'Kap Lampu Gantung Anyaman',
    category: 'Lampu',
    price: 320000,
    spec: 'Diameter 38 cm, lubang fitting standar E27, ringan dan kokoh',
    care: 'Bersihkan berkala dengan kemoceng kering.',
    leadTime: 'Pre-order rapi 3 hari kerja',
    image: '/images/demos/catalog/lamp.webp',
    alt: 'Kap lampu gantung dari anyaman rotan alami berongga rapi',
  },
  {
    id: 'nampan-saji',
    name: 'Nampan Saji Pegangan Samping',
    category: 'Meja',
    price: 145000,
    spec: 'Ukuran 40 x 28 cm, alas kokoh, finishing food-safe matte',
    care: 'Hindari perendaman air; lap segera jika terkena tumpahan.',
    leadTime: 'Siap kirim 1 - 2 hari kerja',
    image: '/images/demos/catalog/tray.webp',
    alt: 'Nampan saji anyaman rotan persegi panjang dengan dua pegangan',
  },
  {
    id: 'paket-meja-tamu',
    name: 'Set Ruang Tamu Rotan Alami',
    category: 'Meja',
    price: 680000,
    spec: 'Berisi 1 keranjang bertutup, 1 nampan saji, dan 1 tas rotan pilihan',
    care: 'Paket lengkap dengan sarung kain penyimpanan.',
    leadTime: 'Siap kirim 2 - 3 hari kerja',
    image: '/images/demos/catalog/hero.webp',
    alt: 'Set produk rotan di atas meja kayu ruang tamu yang cerah',
  },
  {
    id: 'sandaran-kamar',
    name: 'Panel Anyaman Kamar Tidur',
    category: 'Lampu',
    price: 890000,
    spec: 'Lebar 160 cm, rangka kayu jati oven, pesan pembuatan custom',
    care: 'Dilengkapi braket gantung dinding tersembunyi.',
    leadTime: 'Pre-order bengkel 7 hari kerja',
    image: '/images/demos/interior/bedroom.webp',
    alt: 'Kamar tidur bernuansa alami dengan elemen anyaman rotan hangat',
  },
];

const steps = [
  'Cari produk atau buka detail untuk memilih finishing yang diinginkan.',
  'Masukkan beberapa barang ke keranjang lalu pilih opsi pengiriman.',
  'Klik Kirim via WhatsApp agar daftar pesanan beserta total harga otomatis tersusun.',
];

interface CartItem {
  product: Product;
  finish: FinishOption;
  qty: number;
}

export default function Catalog() {
  const [searchParams] = useSearchParams();
  const menu = useDisclosure();
  const [activeCategory, setActiveCategory] = useState<CatalogCategory>('Semua');
  const [sortMode, setSortMode] = useState<SortMode>('default');
  const [query, setQuery] = useState('');
  const [cart, setCart] = useState<Record<string, { productId: string; finish: FinishOption; qty: number }>>({});
  const [cartOpen, setCartOpen] = useState(false);
  const [quickProduct, setQuickProduct] = useState<Product | null>(null);
  const [quickFinish, setQuickFinish] = useState<FinishOption>('Natural Matte');
  const [shipping, setShipping] = useState<(typeof shippingOptions)[number]>('Kargo Reguler');
  const [buyerNote, setBuyerNote] = useState('');
  const [waPreview, setWaPreview] = useState<string | null>(null);

  useEffect(() => {
    document.title = 'Rotan Lestari | Demo Katalog Produk UMKM & Order WhatsApp';
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute(
        'content',
        'Demo website katalog produk UMKM lengkap dengan pencarian, sortir harga, quick-view varian finishing, keranjang, dan rekap pesanan WhatsApp.'
      );
  }, []);

  useEffect(() => {
    if (!quickProduct) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setQuickProduct(null);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [quickProduct]);

  const filtered = products.filter((item) => {
    const matchCat = activeCategory === 'Semua' || item.category === activeCategory;
    const matchQ = !query.trim() || item.name.toLowerCase().includes(query.trim().toLowerCase());
    return matchCat && matchQ;
  });

  const visibleProducts = [...filtered].sort((a, b) => {
    if (sortMode === 'asc') return a.price - b.price;
    if (sortMode === 'desc') return b.price - a.price;
    return 0;
  });

  const cartEntries: CartItem[] = Object.values(cart)
    .map((entry) => {
      const product = products.find((p) => p.id === entry.productId);
      return product && entry.qty > 0 ? { product, finish: entry.finish, qty: entry.qty } : null;
    })
    .filter((x): x is CartItem => x !== null);

  const totalCount = cartEntries.reduce((sum, e) => sum + e.qty, 0);
  const subtotal = cartEntries.reduce((sum, e) => sum + e.product.price * e.qty, 0);
  const featured = products.find((p) => p.featured) ?? products[0]!;
  const isShot = searchParams.get('shot') === '1';
  const headerTop = isShot ? 'top-0' : 'top-12';

  function updateQty(productId: string, finish: FinishOption, delta: number) {
    const key = `${productId}__${finish}`;
    setCart((prev) => {
      const next = (prev[key]?.qty ?? 0) + delta;
      if (next <= 0) {
        const rest = { ...prev };
        delete rest[key];
        return rest;
      }
      return { ...prev, [key]: { productId, finish, qty: next } };
    });
  }

  function addItem(product: Product, finish: FinishOption = 'Natural Matte', openDrawer = true) {
    updateQty(product.id, finish, 1);
    setWaPreview(null);
    if (openDrawer) setCartOpen(true);
  }

  function openQuickView(product: Product) {
    setQuickFinish('Natural Matte');
    setQuickProduct(product);
  }

  function sendCartOrder() {
    if (cartEntries.length === 0) return;
    const lines = cartEntries.map(
      (e) => `- ${e.product.name} [${e.finish}] x${e.qty} (${formatRupiah(e.product.price * e.qty)})`
    );
    const noteLine = buyerNote.trim() ? `\nCatatan: ${buyerNote.trim()}` : '';
    const msg = `Halo Rotan Lestari, saya ingin memesan:\n${lines.join('\n')}\nPengiriman: ${shipping}${noteLine}\nTotal sementara: ${formatRupiah(subtotal)}.`;
    const url = buildWhatsAppUrl(msg);
    if (url) {
      window.open(url, '_blank', 'noopener,noreferrer');
      return;
    }
    setWaPreview(msg);
  }

  return (
    <div className="min-h-[100dvh] overflow-x-clip bg-[#F9FBF9] pb-16 font-sans text-[#13221D] md:pb-0">
      <DemoBar title="Rotan Lestari (Katalog Produk & UMKM)" />
      <DemoTopCallStrip config={demoConversion.catalog} />

      <header className={`sticky ${headerTop} z-40 border-b border-[#13221D]/10 bg-[#F9FBF9]/95 backdrop-blur-sm`}>
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 px-3 sm:px-8">
          <a href="#beranda" className="inline-flex min-w-0 items-center gap-1.5 font-bricolage text-base font-bold tracking-tight text-[#145344] sm:gap-2 sm:text-xl">
            <ShoppingBag className="size-4 shrink-0 sm:size-5" aria-hidden="true" />
            <span className="truncate">Rotan Lestari</span>
          </a>

          <nav aria-label="Navigasi Rotan Lestari" className="hidden md:block">
            <ul className="flex items-center gap-8 text-sm font-medium text-[#4D5E58]">
              <li><a href="#katalog" className="transition-base hover:text-[#13221D]">Katalog</a></li>
              <li><a href="#cara-pesan" className="transition-base hover:text-[#13221D]">Cara Pesan</a></li>
              <li><a href="#tentang" className="transition-base hover:text-[#13221D]">Workshop</a></li>
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setCartOpen(true)}
              className="inline-flex min-h-9 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-[#145344] px-3 text-xs font-semibold text-white transition-base hover:bg-[#0f3f33] sm:min-h-10 sm:gap-2 sm:px-4 sm:text-sm"
            >
              <ShoppingBag className="size-4" aria-hidden="true" />
              <span>Keranjang ({totalCount})</span>
            </button>
            <button
              type="button"
              onClick={menu.toggle}
              aria-expanded={menu.open}
              aria-label={menu.open ? 'Tutup menu Rotan Lestari' : 'Buka menu Rotan Lestari'}
              className="grid size-10 place-items-center rounded-full border border-[#13221D]/15 md:hidden"
            >
              {menu.open ? <X className="size-5" /> : <List className="size-5" />}
            </button>
          </div>
        </div>

        {menu.open && (
          <nav aria-label="Menu mobile Rotan Lestari" className="border-t border-[#13221D]/10 bg-[#F9FBF9] px-4 py-4 md:hidden">
            <ul className="space-y-2 text-base font-medium">
              <li><a href="#katalog" onClick={menu.close} className="flex min-h-11 items-center py-2">Katalog Produk</a></li>
              <li><a href="#cara-pesan" onClick={menu.close} className="flex min-h-11 items-center py-2">Cara Pesan</a></li>
              <li><a href="#tentang" onClick={menu.close} className="flex min-h-11 items-center py-2">Tentang Workshop</a></li>
            </ul>
          </nav>
        )}
      </header>

      <main>
        {/* Lookbook Editorial Craft Header + 3-Tile Staggered Mosaic Strip (NO 50/50 split) */}
        <section
          id="beranda"
          className={`flex w-full flex-col justify-between border-b border-[#13221D]/10 bg-[#F4F2EA] px-4 py-10 sm:px-8 lg:py-12 ${
            isShot ? 'min-h-[calc(100dvh-4rem)]' : 'min-h-[calc(100dvh-7rem)]'
          }`}
        >
          <div className="mx-auto grid w-full max-w-[1440px] gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#2E4A36]">
                Demo Konsep: Katalog Produk Pengrajin
              </p>
              <h1 className="mt-3 font-cormorant text-balance text-5xl font-medium leading-[1.02] tracking-tight text-[#13221D] sm:text-6xl xl:text-[4.1rem]">
                Ruang terasa kaku dan kurang hangat? Pilih rotan siap kirim hari ini.
              </h1>
            </div>
            <div className="lg:col-span-5">
              <p className="text-sm leading-relaxed text-[#4D5E58] sm:text-base">
                Tanpa daftar akun. Pilih kategori, atur jumlah barang serta finishing di keranjang, lalu kirim pesanan otomatis.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <a
                  href="#katalog"
                  className="inline-flex min-h-12 items-center whitespace-nowrap rounded-lg bg-[#2E4A36] px-6 text-[15px] font-semibold text-white transition-base hover:bg-[#1F3526]"
                >
                  Belanja Katalog
                </a>
                <a
                  href="#cara-pesan"
                  className="inline-flex min-h-12 items-center whitespace-nowrap rounded-lg border border-[#13221D]/20 bg-white px-5 text-[15px] font-semibold text-[#13221D] transition-base hover:border-[#2E4A36]"
                >
                  Cara Pesan
                </a>
              </div>
            </div>
          </div>

          {/* 3-Tile Staggered Lookbook Gallery + Live Best-Seller Quick Add */}
          <div className="mx-auto mt-8 grid w-full max-w-[1440px] gap-4 sm:grid-cols-2 lg:grid-cols-12">
            <div className="overflow-hidden rounded-xl border border-[#13221D]/10 bg-[#E3E7DF] lg:col-span-5">
              <img
                src="/images/demos/catalog/hero.webp"
                alt="Koleksi kerajinan rotan alami Rotan Lestari di ruang showroom studio"
                width={1200}
                height={900}
                loading="eager"
                fetchPriority="high"
                className="h-64 w-full object-cover sm:h-72"
              />
            </div>

            <div className="hidden overflow-hidden rounded-xl border border-[#13221D]/10 bg-[#E3E7DF] lg:col-span-3 lg:block">
              <img
                src="/images/demos/catalog/basket.webp"
                alt="Keranjang anyaman rotan fungsional Rotan Lestari"
                width={640}
                height={640}
                loading="eager"
                className="h-72 w-full object-cover"
              />
            </div>

            <div className="flex min-w-0 flex-col justify-between rounded-xl border border-[#13221D]/12 bg-white p-4 shadow-soft sm:p-5 lg:col-span-4">
              <div className="flex items-start gap-3 sm:gap-4">
                <img
                  src={featured.image}
                  alt={featured.alt}
                  width={160}
                  height={160}
                  loading="eager"
                  className="size-20 shrink-0 rounded-lg bg-[#E8F0EC] object-cover sm:size-24"
                />
                <div className="min-w-0 flex-1">
                  <span className="inline-block rounded-md bg-[#E8F0EC] px-2.5 py-0.5 text-[11px] font-bold text-[#2E4A36]">
                    Produk Favorit
                  </span>
                  <h2 className="mt-1.5 font-bricolage text-base font-bold leading-snug text-[#13221D] sm:text-lg">{featured.name}</h2>
                  <p className="mt-1 text-xs text-[#4D5E58]">{featured.spec}</p>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#13221D]/10 pt-4">
                <p className="font-bricolage text-2xl font-bold tabular-nums text-[#2E4A36]">
                  {formatRupiah(featured.price)}
                </p>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => addItem(featured)}
                    className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-lg bg-[#2E4A36] px-4 text-xs font-semibold text-white transition-base hover:bg-[#1F3526]"
                  >
                    <ShoppingBag className="size-3.5" aria-hidden="true" />
                    Tambah
                  </button>
                  <button
                    type="button"
                    onClick={() => openQuickView(featured)}
                    className="inline-flex min-h-10 items-center justify-center rounded-lg border border-[#13221D]/15 px-3 text-xs font-semibold text-[#13221D] transition-base hover:bg-[#F4F2EA]"
                  >
                    Detail
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Catalog Grid with MagnifyingGlass, Category Filter & Price Sort */}
        <section id="katalog" className="mx-auto max-w-7xl px-4 py-14 sm:px-8 sm:py-20">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <h2 className="font-bricolage text-3xl font-bold tracking-tight sm:text-4xl">Katalog Produk</h2>
              <p className="mt-1.5 text-sm text-[#4D5E58]">
                Klik foto produk untuk memilih varian finishing atau langsung tambah ke keranjang.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="relative">
                <MagnifyingGlass className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-[#4D5E58]" aria-hidden="true" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Cari produk rotan..."
                  aria-label="Cari produk rotan"
                  className="min-h-10 w-full rounded-full border border-[#13221D]/15 bg-white pl-10 pr-4 text-sm sm:w-52"
                />
              </div>

              <select
                aria-label="Urutkan harga produk"
                value={sortMode}
                onChange={(e) => setSortMode(e.target.value as SortMode)}
                className="min-h-10 rounded-full border border-[#13221D]/15 bg-white px-4 text-sm font-medium text-[#13221D]"
              >
                <option value="default">Urutan Awal</option>
                <option value="asc">Harga Termurah</option>
                <option value="desc">Harga Termahal</option>
              </select>
            </div>
          </div>

          <div role="tablist" aria-label="Filter kategori produk" className="mt-6 flex flex-wrap gap-2">
            {categories.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(cat)}
                  className={`min-h-10 rounded-full px-4 text-sm font-medium transition-base ${
                    active
                      ? 'bg-[#145344] text-white'
                      : 'border border-[#13221D]/15 bg-white text-[#13221D] hover:bg-[#E8F0EC]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {visibleProducts.length === 0 ? (
            <div className="mt-8 rounded-2xl border border-[#13221D]/12 bg-white p-10 text-center">
              <p className="text-sm text-[#4D5E58]">Tidak ada produk yang cocok dengan kata kunci &ldquo;{query}&rdquo;.</p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setActiveCategory('Semua');
                }}
                className="mt-4 inline-flex min-h-10 items-center rounded-full bg-[#145344] px-5 text-xs font-semibold text-white"
              >
                Reset Pencarian
              </button>
            </div>
          ) : (
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {visibleProducts.map((product) => {
                const inCartQty = cartEntries
                  .filter((e) => e.product.id === product.id)
                  .reduce((sum, e) => sum + e.qty, 0);
                return (
                  <article
                    key={product.id}
                    className="group flex flex-col overflow-hidden rounded-2xl border border-[#13221D]/10 bg-white transition-base hover:shadow-soft"
                  >
                    <button
                      type="button"
                      onClick={() => openQuickView(product)}
                      className="relative block overflow-hidden bg-[#E8F0EC] text-left"
                      aria-label={`Lihat detail ${product.name}`}
                    >
                      <img
                        src={product.image}
                        alt={product.alt}
                        width={900}
                        height={900}
                        loading="lazy"
                        className="aspect-square w-full object-cover transition-base group-hover:scale-[1.03]"
                      />
                      <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-full bg-white/95 px-3 py-1.5 text-xs font-semibold text-[#13221D] shadow-soft">
                        <Eye className="size-3.5" aria-hidden="true" />
                        Detail
                      </span>
                    </button>
                    <div className="flex flex-1 flex-col p-5">
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="text-xs font-semibold text-[#145344]">{product.category}</span>
                        <span className="font-bricolage text-lg font-bold tabular-nums text-[#13221D]">
                          {formatRupiah(product.price)}
                        </span>
                      </div>
                      <h3 className="mt-2 font-bricolage text-xl font-bold">{product.name}</h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#4D5E58]">{product.spec}</p>
                      <button
                        type="button"
                        onClick={() => addItem(product)}
                        className="mt-5 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-[#145344] px-4 text-sm font-semibold text-white transition-base hover:bg-[#0f3f33]"
                      >
                        <ShoppingBag className="size-4" aria-hidden="true" />
                        {inCartQty > 0 ? `Tambah Lagi (${inCartQty})` : 'Tambah Keranjang'}
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>

        {/* How to Order + Workshop Story */}
        <section id="cara-pesan" className="bg-[#E8F0EC] py-16 sm:py-20">
          <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-8 lg:grid-cols-2">
            <div>
              <h2 className="font-bricolage text-3xl font-bold tracking-tight">Cara Memesan Produk</h2>
              <ol className="mt-6 space-y-4">
                {steps.map((step, i) => (
                  <li key={step} className="flex gap-3 text-sm leading-relaxed sm:text-base">
                    <span className="grid size-7 shrink-0 place-items-center rounded-full bg-[#145344] text-xs font-bold text-white">
                      {i + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div id="tentang" className="rounded-2xl bg-white p-6 sm:p-8">
              <h2 className="font-bricolage text-2xl font-bold">Tentang Bengkel Anyaman</h2>
              <p className="mt-3 text-sm leading-relaxed text-[#4D5E58] sm:text-base">
                Rotan Lestari adalah contoh katalog interaktif untuk usaha kerajinan, kuliner, maupun toko retail UMKM. Pelanggan tinggal memilih barang, varian, dan pengiriman lalu mengirim rekap rapi langsung ke WhatsApp admin.
              </p>
              <div className="mt-5 flex items-center gap-2 rounded-xl bg-[#E8F0EC] px-4 py-3 text-xs font-semibold text-[#145344]">
                <Truck className="size-4 shrink-0" aria-hidden="true" />
                <span>Mendukung pengambilan di workshop, kurir instan kota, dan kargo seluruh Indonesia</span>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Mobile Floating Cart Bar when items > 0 */}
      {totalCount > 0 && !cartOpen && (
        <div className="fixed inset-x-3 bottom-3 z-40 md:hidden">
          <button
            type="button"
            onClick={() => setCartOpen(true)}
            className="flex min-h-13 w-full items-center justify-between rounded-full bg-[#145344] px-5 text-sm font-semibold text-white shadow-float"
          >
            <span className="inline-flex items-center gap-2">
              <ShoppingBag className="size-4" aria-hidden="true" />
              {totalCount} barang di keranjang
            </span>
            <span className="font-bricolage text-base font-bold tabular-nums">{formatRupiah(subtotal)}</span>
          </button>
        </div>
      )}

      {/* Product Quick-View Modal */}
      {quickProduct && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="quick-product-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs"
          onClick={() => setQuickProduct(null)}
        >
          <div
            className="max-h-[90svh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-[#F9FBF9] text-[#13221D] shadow-float"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="grid sm:grid-cols-2">
              <img
                src={quickProduct.image}
                alt={quickProduct.alt}
                width={640}
                height={640}
                className="aspect-square h-full w-full object-cover"
              />
              <div className="flex flex-col p-6">
                <div className="flex items-start justify-between gap-2">
                  <span className="text-xs font-bold text-[#145344]">{quickProduct.category}</span>
                  <button
                    type="button"
                    onClick={() => setQuickProduct(null)}
                    aria-label="Tutup detail produk"
                    className="grid size-8 place-items-center rounded-full border border-[#13221D]/15"
                  >
                    <X className="size-4" />
                  </button>
                </div>
                <h3 id="quick-product-title" className="mt-2 font-bricolage text-2xl font-bold leading-snug">
                  {quickProduct.name}
                </h3>
                <p className="mt-2 font-bricolage text-2xl font-bold tabular-nums text-[#145344]">
                  {formatRupiah(quickProduct.price)}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#4D5E58]">{quickProduct.spec}</p>

                <div className="mt-4">
                  <p className="text-xs font-bold uppercase tracking-[0.08em] text-[#4D5E58]">Pilih Finishing</p>
                  <div className="mt-2 flex gap-2">
                    {finishes.map((fn) => (
                      <button
                        key={fn}
                        type="button"
                        onClick={() => setQuickFinish(fn)}
                        className={`min-h-9 flex-1 rounded-full px-3 text-xs font-semibold transition-base ${
                          quickFinish === fn
                            ? 'bg-[#145344] text-white'
                            : 'border border-[#13221D]/15 bg-white text-[#13221D]'
                        }`}
                      >
                        {fn}
                      </button>
                    ))}
                  </div>
                </div>

                <dl className="mt-4 space-y-2 border-t border-[#13221D]/10 pt-4 text-xs text-[#4D5E58]">
                  <div>
                    <dt className="font-semibold text-[#13221D]">Estimasi Siap Kirim</dt>
                    <dd>{quickProduct.leadTime}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-[#13221D]">Perawatan</dt>
                    <dd>{quickProduct.care}</dd>
                  </div>
                </dl>

                <button
                  type="button"
                  onClick={() => {
                    addItem(quickProduct, quickFinish, true);
                    setQuickProduct(null);
                  }}
                  className="mt-6 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-[#145344] px-5 text-sm font-semibold text-white transition-base hover:bg-[#0f3f33]"
                >
                  <ShoppingBag className="size-4" aria-hidden="true" />
                  Tambah ke Keranjang
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Slide-over Cart Drawer */}
      {cartOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Keranjang Belanja"
          className="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-xs"
          onClick={() => setCartOpen(false)}
        >
          <div
            className="flex h-full w-full max-w-md flex-col bg-[#F9FBF9] p-5 text-[#13221D] shadow-float sm:p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#13221D]/10 pb-4">
              <h2 className="font-bricolage text-xl font-bold">Keranjang Pesanan ({totalCount})</h2>
              <button
                type="button"
                onClick={() => setCartOpen(false)}
                aria-label="Tutup keranjang"
                className="grid size-9 place-items-center rounded-full border border-[#13221D]/15"
              >
                <X className="size-4" />
              </button>
            </div>

            <div className="flex-1 space-y-4 overflow-y-auto py-5">
              {cartEntries.length === 0 ? (
                <p className="text-sm text-[#4D5E58]">
                  Keranjang masih kosong. Tambahkan produk dari katalog untuk mencoba simulasi rekap pesanan WhatsApp.
                </p>
              ) : (
                <>
                  {cartEntries.map(({ product, finish, qty }) => (
                    <div
                      key={`${product.id}__${finish}`}
                      className="flex items-center gap-3 rounded-2xl border border-[#13221D]/10 bg-white p-3"
                    >
                      <img
                        src={product.image}
                        alt={product.alt}
                        width={64}
                        height={64}
                        className="size-16 shrink-0 rounded-xl object-cover"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-semibold">{product.name}</p>
                        <p className="text-[11px] text-[#4D5E58]">Finishing: {finish}</p>
                        <p className="mt-0.5 text-xs font-bold tabular-nums text-[#145344]">
                          {formatRupiah(product.price * qty)}
                        </p>
                        <div className="mt-2 flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => updateQty(product.id, finish, -1)}
                            aria-label={`Kurangi ${product.name}`}
                            className="grid size-7 place-items-center rounded-full border border-[#13221D]/15"
                          >
                            <Minus className="size-3.5" />
                          </button>
                          <span className="text-xs font-semibold">{qty}</span>
                          <button
                            type="button"
                            onClick={() => updateQty(product.id, finish, 1)}
                            aria-label={`Tambah ${product.name}`}
                            className="grid size-7 place-items-center rounded-full border border-[#13221D]/15"
                          >
                            <Plus className="size-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => updateQty(product.id, finish, -qty)}
                            aria-label={`Hapus ${product.name}`}
                            className="ml-auto text-[#4D5E58] hover:text-red-700"
                          >
                            <Trash className="size-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}

                  <div className="space-y-3 rounded-2xl border border-[#13221D]/10 bg-white p-4 text-xs">
                    <div>
                      <label htmlFor="cat-ship" className="block font-semibold text-[#13221D]">
                        Metode Pengiriman
                      </label>
                      <select
                        id="cat-ship"
                        value={shipping}
                        onChange={(e) => setShipping(e.target.value as (typeof shippingOptions)[number])}
                        className="mt-1.5 min-h-10 w-full rounded-xl border border-[#13221D]/15 bg-[#F9FBF9] px-3 text-xs text-[#13221D]"
                      >
                        {shippingOptions.map((s) => (
                          <option key={s}>{s}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label htmlFor="cat-note" className="block font-semibold text-[#13221D]">
                        Catatan Pesanan (opsional)
                      </label>
                      <input
                        id="cat-note"
                        type="text"
                        value={buyerNote}
                        onChange={(e) => setBuyerNote(e.target.value)}
                        placeholder="Misalnya bungkus kado atau alamat kirim"
                        className="mt-1.5 min-h-10 w-full rounded-xl border border-[#13221D]/15 bg-[#F9FBF9] px-3 text-xs text-[#13221D]"
                      />
                    </div>
                  </div>
                </>
              )}

              {waPreview && (
                <div className="rounded-2xl border border-[#145344]/30 bg-[#145344]/8 p-4 text-xs">
                  <p className="flex items-center gap-1.5 font-semibold text-[#145344]">
                    <Check className="size-4" aria-hidden="true" />
                    Preview Rekap Pesanan WhatsApp:
                  </p>
                  <pre className="mt-2 whitespace-pre-wrap font-sans leading-relaxed text-[#13221D]">{waPreview}</pre>
                </div>
              )}
            </div>

            <div className="border-t border-[#13221D]/10 pt-4">
              <div className="flex items-baseline justify-between text-base font-bold">
                <span>Subtotal</span>
                <span className="font-bricolage text-xl tabular-nums text-[#145344]">{formatRupiah(subtotal)}</span>
              </div>
              <button
                type="button"
                disabled={cartEntries.length === 0}
                onClick={sendCartOrder}
                className="mt-4 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#145344] px-5 text-sm font-semibold text-white transition-base hover:bg-[#0f3f33] disabled:opacity-45"
              >
                <ChatCircle className="size-4" aria-hidden="true" />
                Kirim Pesanan via WhatsApp
              </button>
            </div>
          </div>
        </div>
      )}

      <DemoProofSection config={demoConversion.catalog} />

      <footer className="bg-[#145344] py-8 text-sm text-white/80">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 sm:flex-row sm:justify-between sm:px-8">
          <p className="font-bricolage font-bold text-white">Rotan Lestari</p>
          <p>Konsep website demo oleh Web by Aga</p>
        </div>
      </footer>
    </div>
  );
}
