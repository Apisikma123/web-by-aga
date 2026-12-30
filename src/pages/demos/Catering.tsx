import {
  CalendarBlank,
  Check,
  CheckCircle,
  ClipboardText,
  Copy,
  List,
  MagnifyingGlass,
  MapPin,
  Minus,
  Plus,
  Users,
  WhatsappLogo,
  X,
} from '@phosphor-icons/react';
import { useEffect, useState, type FormEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import { DemoBar } from '../../components/ui/DemoBar';
import { DemoProofSection, DemoTopCallStrip } from '../../components/ui/DemoConversionKit';
import { demoConversion } from '../../data/demoConversion';
import { buildWhatsAppUrl } from '../../config/site';
import { formatRupiah } from '../../data/pricing';
import { useDisclosure } from '../../hooks/useDisclosure';

type CateringCategory = 'Semua' | 'Nasi Box Kantor' | 'Prasmanan Acara' | 'Tumpeng & Syukuran' | 'Snack & Coffee Break';

interface CateringPackage {
  readonly id: string;
  readonly name: string;
  readonly category: Exclude<CateringCategory, 'Semua'>;
  readonly unit: 'pax' | 'paket';
  readonly price: number;
  readonly minOrder: number;
  readonly step: number;
  readonly leadTime: string;
  readonly summary: string;
  readonly dishes: readonly string[];
  readonly image: string;
  readonly alt: string;
  readonly supportsBuffetStaff?: boolean;
}

const categories: readonly CateringCategory[] = [
  'Semua',
  'Nasi Box Kantor',
  'Prasmanan Acara',
  'Tumpeng & Syukuran',
  'Snack & Coffee Break',
];

const packages: readonly CateringPackage[] = [
  {
    id: 'nasi-box-eksekutif',
    name: 'Nasi Box Nusantara Eksekutif',
    category: 'Nasi Box Kantor',
    unit: 'pax',
    price: 34000,
    minOrder: 25,
    step: 5,
    leadTime: 'Pesan min. H-2',
    summary: 'Kemasan kotak kraft food-grade untuk rapat kantor, pelatihan, dan kunjungan tamu.',
    dishes: ['Nasi pandan wangi', 'Ayam bakar madu / empal suwir', 'Tumis buncis ebi', 'Sambal bajak & kerupuk', 'Buah potong & air mineral'],
    image: '/images/generated/fnb-bistro.webp',
    alt: 'Hidangan katering rumahan tertata rapi untuk acara dan rapat kantor',
  },
  {
    id: 'nasi-box-harian',
    name: 'Nasi Box Rapat Praktis',
    category: 'Nasi Box Kantor',
    unit: 'pax',
    price: 26000,
    minOrder: 30,
    step: 5,
    leadTime: 'Pesan min. H-1',
    summary: 'Menu seimbang harian dengan rotasi lauk berganti agar peserta rapat tidak bosan.',
    dishes: ['Nasi putih pulen', 'Ayam goreng lengkuas / ikan dori saus asam manis', 'Capcay bakso ayam', 'Tempe orek kering', 'Sambal terasi & tisu alat makan'],
    image: '/images/umkm/umkm-cafe.webp',
    alt: 'Sajian makanan dan minuman hangat untuk kebutuhan konsumsi harian',
  },
  {
    id: 'prasmanan-lengkap',
    name: 'Prasmanan Acara & Resepsi',
    category: 'Prasmanan Acara',
    unit: 'pax',
    price: 68000,
    minOrder: 50,
    step: 10,
    leadTime: 'Pesan min. H-5',
    summary: 'Paket buffet lengkap dengan pemanas chafing dish untuk acara keluarga, halalbihalal, dan seminar.',
    dishes: ['Nasi putih & nasi goreng rempah', 'Sop kimlo / soto bening', 'Rendang daging atau sapi lada hitam', 'Ayam panggang bumbu rujak', 'Asinan buah, puding cup & es lemon tea'],
    image: '/images/generated/fnb-bistro.webp',
    alt: 'Meja hidangan prasmanan tertata bersih siap saji untuk tamu acara',
    supportsBuffetStaff: true,
  },
  {
    id: 'prasmanan-korporat',
    name: 'Prasmanan Seminar & Kantor',
    category: 'Prasmanan Acara',
    unit: 'pax',
    price: 52000,
    minOrder: 40,
    step: 10,
    leadTime: 'Pesan min. H-3',
    summary: 'Buffet rapi siap santap di ruang pertemuan kantor dengan alur ambil cepat untuk jeda siang.',
    dishes: ['Nasi putih', 'Sup jagung ayam', 'Ayam fillet saus mentega', 'Cah brokoli jamur', 'Kerupuk udang, buah segar & infus water'],
    image: '/images/demos/lengkap/aren-hero.webp',
    alt: 'Penyajian minuman dan hidangan katering korporat siap antar',
    supportsBuffetStaff: true,
  },
  {
    id: 'tumpeng-syukuran',
    name: 'Tumpeng Tampah 20 Porsi',
    category: 'Tumpeng & Syukuran',
    unit: 'paket',
    price: 580000,
    minOrder: 1,
    step: 1,
    leadTime: 'Pesan min. H-2',
    summary: 'Nasi kuning tumpeng hias daun pisang segar untuk peresmian usaha, ulang tahun, dan syukuran kantor.',
    dishes: ['Nasi kuning santan rempah (20 porsi)', 'Ayam goreng serundeng', 'Perkedel kentang & telur balado', 'Urap sayur bumbu kelapa sangrai', 'Kering tempe kacang & sambal terasi'],
    image: '/images/demos/menu-qr/croissant-matcha.webp',
    alt: 'Sajian paket syukuran dan kudapan tertata rapi di atas meja saji',
  },
  {
    id: 'coffee-break',
    name: 'Snack Box & Coffee Break',
    category: 'Snack & Coffee Break',
    unit: 'pax',
    price: 24000,
    minOrder: 25,
    step: 5,
    leadTime: 'Pesan min. H-1',
    summary: 'Kudapan manis dan gurih dipanggang pagi hari bersama pilihan kopi seduh dan teh hangat.',
    dishes: ['Risoles ragout ayam', 'Lemper bakar isi abon / ayam', 'Kue sus vla vanila atau bolu pandan', 'Kopi hitam & teh melati termos (opsional galon)'],
    image: '/images/demos/menu-qr/croissant-matcha.webp',
    alt: 'Kudapan bakery segar dan minuman untuk coffee break rapat',
  },
];

const deliveryZones = [
  { id: 'dalam-kota', label: 'Dalam Kota (Radius <= 10 km)', fee: 0 },
  { id: 'pinggiran', label: 'Area Sekitar (10 - 25 km)', fee: 75000 },
  { id: 'ambil-sendiri', label: 'Ambil Langsung di Dapur', fee: 0 },
] as const;

type ZoneId = (typeof deliveryZones)[number]['id'];

const STAFF_EQUIPMENT_FEE = 450000;
const defaultPkg: CateringPackage = packages[0]!;

export default function Catering() {
  const [searchParams] = useSearchParams();
  const menu = useDisclosure();

  const [activeCategory, setActiveCategory] = useState<CateringCategory>('Semua');
  const [searchQuery, setSearchQuery] = useState('');

  const [selectedPkgId, setSelectedPkgId] = useState<string>(defaultPkg.id);
  const [quantity, setQuantity] = useState<number>(50);
  const [includeStaff, setIncludeStaff] = useState<boolean>(false);
  const [zoneId, setZoneId] = useState<ZoneId>('dalam-kota');

  const [customerName, setCustomerName] = useState('');
  const [eventDate, setEventDate] = useState('');
  const [eventAddress, setEventAddress] = useState('');
  const [dietaryNote, setDietaryNote] = useState('');
  const [formError, setFormError] = useState('');
  const [orderReady, setOrderReady] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    document.title = 'Dapur Nusantara Catering | Demo Website Katering & Estimasi Porsi';
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute(
        'content',
        'Demo konsep website katering acara, nasi box kantor, prasmanan, dan tumpeng dengan kalkulator estimasi porsi serta kirim pesanan ke WhatsApp.'
      );
  }, []);

  useEffect(() => {
    if (!menu.open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') menu.close();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menu]);

  const isShot = searchParams.get('shot') === '1';
  const headerTop = isShot ? 'top-0' : 'top-12';

  const selectedPkg: CateringPackage = packages.find((p) => p.id === selectedPkgId) ?? defaultPkg;
  const selectedZone = deliveryZones.find((z) => z.id === zoneId) ?? deliveryZones[0];

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const visiblePackages = packages.filter((pkg) => {
    const matchCategory = activeCategory === 'Semua' || pkg.category === activeCategory;
    if (!matchCategory) return false;
    if (!normalizedQuery) return true;
    return (
      pkg.name.toLowerCase().includes(normalizedQuery) ||
      pkg.category.toLowerCase().includes(normalizedQuery) ||
      pkg.summary.toLowerCase().includes(normalizedQuery) ||
      pkg.dishes.some((d) => d.toLowerCase().includes(normalizedQuery))
    );
  });

  const effectiveQty = Math.max(selectedPkg.minOrder, quantity);
  const staffFee = selectedPkg.supportsBuffetStaff && includeStaff ? STAFF_EQUIPMENT_FEE : 0;
  const menuSubtotal = selectedPkg.price * effectiveQty;
  const grandTotal = menuSubtotal + staffFee + selectedZone.fee;
  const dpEstimate = Math.round(grandTotal * 0.5);

  function pickPackageForCalculator(pkg: CateringPackage) {
    setSelectedPkgId(pkg.id);
    setQuantity((prev) => (pkg.unit === 'paket' ? Math.max(1, prev > 10 ? 1 : prev) : Math.max(pkg.minOrder, prev < pkg.minOrder ? pkg.minOrder : prev)));
    if (!pkg.supportsBuffetStaff) setIncludeStaff(false);
    setOrderReady(false);
    document.getElementById('kalkulator-porsi')?.scrollIntoView({ behavior: 'smooth' });
  }

  function adjustQty(delta: number) {
    setQuantity((prev) => Math.max(selectedPkg.minOrder, Math.min(500, prev + delta)));
    setOrderReady(false);
  }

  function buildOrderSummary() {
    const lines = [
      'Halo Dapur Nusantara Catering (Demo Konsep Web by Aga),',
      '',
      'Saya ingin cek ketersediaan jadwal katering dengan rincian:',
      `- Pemesan: ${customerName.trim() || '[Nama Pemesan]'}`,
      `- Paket: ${selectedPkg.name} (${selectedPkg.category})`,
      `- Jumlah: ${effectiveQty} ${selectedPkg.unit} x ${formatRupiah(selectedPkg.price)}`,
      `- Pengantaran: ${selectedZone.label}${selectedZone.fee > 0 ? ` (${formatRupiah(selectedZone.fee)})` : ' (Gratis)'}`,
    ];
    if (staffFee > 0) {
      lines.push(`- Peralatan & Pramusaji Prasmanan: ${formatRupiah(staffFee)}`);
    }
    lines.push(
      `- Estimasi Total: ${formatRupiah(grandTotal)} (DP 50% est. ${formatRupiah(dpEstimate)})`,
      `- Tanggal Acara: ${eventDate || '[Belum dipilih]'}`,
      `- Lokasi Acara: ${eventAddress.trim() || '[Belum diisi]'}`
    );
    if (dietaryNote.trim()) {
      lines.push(`- Catatan Menu / Pantangan: ${dietaryNote.trim()}`);
    }
    lines.push('', 'Mohon konfirmasi ketersediaan tanggal dan penawaran resminya. Terima kasih.');
    return lines.join('\n');
  }

  function handleGenerateOrder(e: FormEvent) {
    e.preventDefault();
    if (!customerName.trim()) {
      setFormError('Nama pemesan atau instansi wajib diisi.');
      setOrderReady(false);
      return;
    }
    if (!eventDate) {
      setFormError('Pilih perkiraan tanggal acara terlebih dahulu.');
      setOrderReady(false);
      return;
    }
    if (!eventAddress.trim()) {
      setFormError('Isi kecamatan atau alamat pengantaran acara.');
      setOrderReady(false);
      return;
    }
    setFormError('');
    setOrderReady(true);
    setCopied(false);
  }

  async function handleCopySummary() {
    try {
      await navigator.clipboard.writeText(buildOrderSummary());
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  const orderSummaryText = buildOrderSummary();
  const waHref = buildWhatsAppUrl(orderSummaryText) ?? undefined;

  return (
    <div className="min-h-[100dvh] bg-[#F8FAF8] text-[#141F19]">
      <DemoBar title="Katering (Dapur Nusantara Catering)" />
      <DemoTopCallStrip config={demoConversion.catering} />

      {/* Top Navigation (Single-line desktop, <= 64px height) */}
      <header className={`sticky ${headerTop} z-40 border-b border-[#141F19]/10 bg-[#F8FAF8]/95 backdrop-blur-md`}>
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <a
            href="#beranda"
            className="flex items-center gap-2.5 rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B54524]"
          >
            <span className="flex size-8 items-center justify-center rounded-md bg-[#12271D] font-display text-sm font-bold text-[#F8FAF8]">
              DN
            </span>
            <span className="font-display text-base font-bold tracking-tight text-[#12271D]">
              Dapur Nusantara
            </span>
          </a>

          <nav aria-label="Navigasi demo katering" className="hidden items-center gap-7 text-sm font-medium text-[#2E4036] md:flex">
            <a href="#paket-menu" className="transition-colors hover:text-[#B54524] focus-visible:outline-2 focus-visible:outline-[#B54524]">
              Paket Menu
            </a>
            <a href="#kalkulator-porsi" className="transition-colors hover:text-[#B54524] focus-visible:outline-2 focus-visible:outline-[#B54524]">
              Estimasi Porsi
            </a>
            <a href="#ketentuan" className="transition-colors hover:text-[#B54524] focus-visible:outline-2 focus-visible:outline-[#B54524]">
              Alur Pesan
            </a>
          </nav>

          <div className="flex items-center gap-2">
            <a
              href="#kalkulator-porsi"
              className="hidden min-h-11 items-center rounded-lg bg-[#B54524] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#99381B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#12271D] sm:inline-flex"
            >
              Hitung Estimasi Porsi
            </a>
            <button
              type="button"
              onClick={menu.toggle}
              aria-expanded={menu.open}
              aria-label="Buka menu navigasi"
              className="inline-flex size-11 items-center justify-center rounded-lg border border-[#141F19]/15 text-[#12271D] md:hidden focus-visible:outline-2 focus-visible:outline-[#B54524]"
            >
              {menu.open ? <X size={20} /> : <List size={20} />}
            </button>
          </div>
        </div>

        {menu.open && (
          <nav aria-label="Menu mobile katering" className="border-t border-[#141F19]/10 bg-white px-4 py-3 md:hidden">
            <div className="flex flex-col gap-1">
              <a href="#paket-menu" onClick={menu.close} className="rounded-lg px-3 py-2.5 text-sm font-medium text-[#141F19] hover:bg-[#F1F5F2]">
                Paket Menu
              </a>
              <a href="#kalkulator-porsi" onClick={menu.close} className="rounded-lg px-3 py-2.5 text-sm font-medium text-[#141F19] hover:bg-[#F1F5F2]">
                Estimasi Porsi
              </a>
              <a href="#ketentuan" onClick={menu.close} className="rounded-lg px-3 py-2.5 text-sm font-medium text-[#141F19] hover:bg-[#F1F5F2]">
                Alur Pesan
              </a>
              <a
                href="#kalkulator-porsi"
                onClick={menu.close}
                className="mt-2 inline-flex min-h-11 items-center justify-center rounded-lg bg-[#B54524] px-4 text-sm font-semibold text-white"
              >
                Hitung Estimasi Porsi
              </a>
            </div>
          </nav>
        )}
      </header>

      {/* 1. Asymmetric Split Hero (Deep Forest Kitchen + Real Photo) */}
      <section id="beranda" className="bg-[#12271D] text-[#F8FAF8]">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-16">
          <div className="lg:col-span-6">
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#E6B89C]">
              Demo Konsep · Katering Acara &amp; Kantor
            </p>
            <h1 className="mt-3 font-display text-3xl font-bold leading-[1.08] tracking-tight text-white sm:text-[2.65rem]">
              Acara kantor atau keluarga butuh katering rapi &amp; tepat waktu? Siap kami bantu.
            </h1>
            <p className="mt-4 max-w-[52ch] text-sm leading-relaxed text-[#D8E2DC] sm:text-base">
              Pilih nasi box, prasmanan, tumpeng, atau coffee break, hitung estimasi porsi secara langsung, lalu kirim rincian acara ke WhatsApp.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#kalkulator-porsi"
                className="inline-flex min-h-12 items-center rounded-lg bg-[#B54524] px-6 text-[15px] font-semibold text-white transition-colors hover:bg-[#99381B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Hitung Estimasi Porsi
              </a>
              <a
                href="#paket-menu"
                className="inline-flex min-h-12 items-center rounded-lg border border-white/25 px-6 text-[15px] font-semibold text-white transition-colors hover:border-white hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Lihat Paket Menu
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-white/15 bg-[#193326]">
              <img
                src="/images/generated/fnb-bistro.webp"
                alt="Hidangan katering rumahan dan prasmanan tertata bersih siap antar"
                className="aspect-[16/11] w-full object-cover"
              />
              <div className="grid grid-cols-3 divide-x divide-white/15 border-t border-white/15 px-4 py-3 text-xs">
                <div className="pr-3">
                  <p className="text-[#B6C7BD]">Mulai porsi</p>
                  <p className="mt-0.5 font-semibold text-white">Rp24.000/pax</p>
                </div>
                <div className="px-3">
                  <p className="text-[#B6C7BD]">Minimal pesan</p>
                  <p className="mt-0.5 font-semibold text-white">25 box / 1 tumpeng</p>
                </div>
                <div className="pl-3">
                  <p className="text-[#B6C7BD]">Status</p>
                  <p className="mt-0.5 font-semibold text-[#E6B89C]">Data Contoh</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Filterable Catering Menu Catalog */}
      <section id="paket-menu" className="border-b border-[#141F19]/10 py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl font-bold tracking-tight text-[#12271D] sm:text-4xl">
              Pilihan paket katering dan rincian menu
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#43554B] sm:text-base">
              Saring sesuai jenis acara atau cari nama lauk. Klik tombol pada paket untuk langsung menghitung total biaya di kalkulator porsi.
            </p>
          </div>

          <div className="mt-6 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div role="tablist" aria-label="Kategori paket katering" className="no-scrollbar flex gap-2 overflow-x-auto pb-1 lg:flex-wrap lg:overflow-visible">
              {categories.map((cat) => {
                const active = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveCategory(cat)}
                    className={`min-h-11 shrink-0 whitespace-nowrap rounded-lg px-4 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B54524] sm:text-sm ${
                      active
                        ? 'bg-[#12271D] text-white'
                        : 'border border-[#141F19]/15 bg-white text-[#2E4036] hover:border-[#12271D]'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full lg:w-72">
              <label htmlFor="catering-search" className="sr-only">
                Cari menu atau paket katering
              </label>
              <MagnifyingGlass
                size={16}
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#43554B]"
                aria-hidden="true"
              />
              <input
                id="catering-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari ayam bakar, tumpeng, snack..."
                className="min-h-11 w-full rounded-lg border border-[#141F19]/20 bg-white pl-10 pr-3 text-sm text-[#141F19] placeholder:text-[#5B6E63] focus-visible:border-[#B54524] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B54524]/30"
              />
            </div>
          </div>

          {visiblePackages.length === 0 ? (
            <div className="mt-8 rounded-2xl border border-dashed border-[#141F19]/25 bg-white p-8 text-center">
              <p className="font-display text-lg font-bold text-[#12271D]">
                Paket tidak ditemukan untuk &ldquo;{searchQuery}&rdquo;
              </p>
              <p className="mt-1.5 text-sm text-[#43554B]">
                Coba kata kunci lain seperti ayam, prasmanan, tumpeng, atau tampilkan semua paket katering.
              </p>
              <button
                type="button"
                onClick={() => {
                  setActiveCategory('Semua');
                  setSearchQuery('');
                }}
                className="mt-4 inline-flex min-h-11 items-center rounded-lg bg-[#12271D] px-4 text-sm font-semibold text-white hover:bg-[#1E3B2D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B54524]"
              >
                Tampilkan Semua Paket
              </button>
            </div>
          ) : (
            <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {visiblePackages.map((pkg) => {
                const isSelected = pkg.id === selectedPkgId;
                return (
                  <article
                    key={pkg.id}
                    className={`flex flex-col overflow-hidden rounded-2xl border bg-white transition-colors ${
                      isSelected ? 'border-[#B54524] ring-1 ring-[#B54524]' : 'border-[#141F19]/12'
                    }`}
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#E9EFEA]">
                      <img src={pkg.image} alt={pkg.alt} className="size-full object-cover" loading="lazy" />
                      <span className="absolute left-3 top-3 rounded-md bg-[#12271D]/90 px-2.5 py-1 text-[11px] font-semibold text-white">
                        {pkg.category}
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col p-5">
                      <div className="flex items-start justify-between gap-3">
                        <h3 className="font-display text-lg font-bold leading-snug text-[#12271D]">{pkg.name}</h3>
                        <div className="shrink-0 text-right">
                          <p className="font-display text-base font-bold text-[#B54524] tabular-nums">
                            {formatRupiah(pkg.price)}
                          </p>
                          <p className="text-[11px] text-[#43554B]">per {pkg.unit}</p>
                        </div>
                      </div>

                      <p className="mt-2 text-xs leading-relaxed text-[#43554B]">{pkg.summary}</p>

                      <ul className="mt-4 space-y-1.5 border-t border-[#141F19]/10 pt-3 text-xs text-[#223229]">
                        {pkg.dishes.map((dish) => (
                          <li key={dish} className="flex items-start gap-2">
                            <Check size={14} weight="bold" className="mt-0.5 shrink-0 text-[#B54524]" aria-hidden="true" />
                            <span>{dish}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-auto flex items-center justify-between gap-2 border-t border-[#141F19]/10 pt-4 text-[11px] text-[#43554B]">
                        <span>Min. {pkg.minOrder} {pkg.unit} · {pkg.leadTime}</span>
                      </div>

                      <button
                        type="button"
                        onClick={() => pickPackageForCalculator(pkg)}
                        className={`mt-3 inline-flex min-h-11 w-full items-center justify-center rounded-lg px-4 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B54524] ${
                          isSelected
                            ? 'bg-[#12271D] text-white'
                            : 'border border-[#12271D] bg-white text-[#12271D] hover:bg-[#12271D] hover:text-white'
                        }`}
                      >
                        {isSelected ? 'Sedang Dipilih di Kalkulator' : 'Pilih & Hitung Porsi'}
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* 3. Interactive Portion Calculator + Event Order Form */}
      <section id="kalkulator-porsi" className="border-b border-[#141F19]/10 bg-white py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl font-bold tracking-tight text-[#12271D] sm:text-4xl">
              Kalkulator estimasi porsi dan formulir pesanan
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#43554B] sm:text-base">
              Atur paket, jumlah porsi, area antar, dan tanggal acara. Ringkasan pesanan otomatis disiapkan untuk dikirim ke WhatsApp admin katering.
            </p>
          </div>

          <div className="mt-8 grid gap-8 lg:grid-cols-12">
            {/* Left: Calculator & Event Form */}
            <form onSubmit={handleGenerateOrder} noValidate className="space-y-6 rounded-2xl border border-[#141F19]/12 bg-[#F8FAF8] p-5 sm:p-7 lg:col-span-7">
              <div>
                <label htmlFor="calc-pkg" className="block text-sm font-semibold text-[#12271D]">
                  1. Pilih Paket Katering
                </label>
                <select
                  id="calc-pkg"
                  value={selectedPkgId}
                  onChange={(e) => {
                    const next = packages.find((p) => p.id === e.target.value) ?? defaultPkg;
                    setSelectedPkgId(next.id);
                    setQuantity(next.minOrder);
                    if (!next.supportsBuffetStaff) setIncludeStaff(false);
                    setOrderReady(false);
                  }}
                  className="mt-2 min-h-11 w-full rounded-lg border border-[#141F19]/20 bg-white px-3 text-sm text-[#141F19] focus-visible:border-[#B54524] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B54524]/30"
                >
                  {packages.map((pkg) => (
                    <option key={pkg.id} value={pkg.id}>
                      {pkg.name} ({formatRupiah(pkg.price)}/{pkg.unit}, min. {pkg.minOrder})
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="calc-qty" className="block text-sm font-semibold text-[#12271D]">
                    2. Jumlah ({selectedPkg.unit})
                  </label>
                  <div className="mt-2 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => adjustQty(-selectedPkg.step)}
                      aria-label="Kurangi jumlah"
                      className="inline-flex size-11 shrink-0 items-center justify-center rounded-lg border border-[#141F19]/20 bg-white text-[#12271D] hover:bg-[#EDF2EE] focus-visible:outline-2 focus-visible:outline-[#B54524]"
                    >
                      <Minus size={16} weight="bold" />
                    </button>
                    <input
                      id="calc-qty"
                      type="number"
                      min={selectedPkg.minOrder}
                      max={500}
                      value={quantity}
                      onChange={(e) => {
                        const val = Number(e.target.value);
                        setQuantity(Number.isFinite(val) ? val : selectedPkg.minOrder);
                        setOrderReady(false);
                      }}
                      className="min-h-11 w-full rounded-lg border border-[#141F19]/20 bg-white px-3 text-center font-display text-base font-bold text-[#12271D] tabular-nums focus-visible:border-[#B54524] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B54524]/30"
                    />
                    <button
                      type="button"
                      onClick={() => adjustQty(selectedPkg.step)}
                      aria-label="Tambah jumlah"
                      className="inline-flex size-11 shrink-0 items-center justify-center rounded-lg border border-[#141F19]/20 bg-white text-[#12271D] hover:bg-[#EDF2EE] focus-visible:outline-2 focus-visible:outline-[#B54524]"
                    >
                      <Plus size={16} weight="bold" />
                    </button>
                  </div>
                  <p className="mt-1 text-xs text-[#43554B]">
                    Minimal pesan paket ini: {selectedPkg.minOrder} {selectedPkg.unit}.
                  </p>
                </div>

                <div>
                  <label htmlFor="calc-zone" className="block text-sm font-semibold text-[#12271D]">
                    3. Area Pengantaran
                  </label>
                  <select
                    id="calc-zone"
                    value={zoneId}
                    onChange={(e) => {
                      setZoneId(e.target.value as ZoneId);
                      setOrderReady(false);
                    }}
                    className="mt-2 min-h-11 w-full rounded-lg border border-[#141F19]/20 bg-white px-3 text-sm text-[#141F19] focus-visible:border-[#B54524] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B54524]/30"
                  >
                    {deliveryZones.map((z) => (
                      <option key={z.id} value={z.id}>
                        {z.label} {z.fee > 0 ? `(+${formatRupiah(z.fee)})` : '(Gratis)'}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {selectedPkg.supportsBuffetStaff && (
                <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-[#141F19]/15 bg-white p-3.5 text-sm">
                  <input
                    type="checkbox"
                    checked={includeStaff}
                    onChange={(e) => {
                      setIncludeStaff(e.target.checked);
                      setOrderReady(false);
                    }}
                    className="mt-1 size-4 accent-[#B54524]"
                  />
                  <span>
                    <strong className="text-[#12271D]">Tambah Peralatan Prasmanan &amp; 2 Pramusaji (+{formatRupiah(STAFF_EQUIPMENT_FEE)})</strong>
                    <span className="mt-0.5 block text-xs text-[#43554B]">
                      Termasuk pemanas chafing dish, piring saji, sendok lauk, dan penjagaan meja 4 jam.
                    </span>
                  </span>
                </label>
              )}

              <div className="grid gap-4 border-t border-[#141F19]/10 pt-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="order-name" className="block text-sm font-semibold text-[#12271D]">
                    Nama Pemesan / Instansi
                  </label>
                  <input
                    id="order-name"
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Contoh: Ibu Rina / PT Maju Bersama"
                    className="mt-1.5 min-h-11 w-full rounded-lg border border-[#141F19]/20 bg-white px-3 text-sm text-[#141F19] placeholder:text-[#5B6E63] focus-visible:border-[#B54524] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B54524]/30"
                  />
                </div>
                <div>
                  <label htmlFor="order-date" className="block text-sm font-semibold text-[#12271D]">
                    Tanggal Acara
                  </label>
                  <input
                    id="order-date"
                    type="date"
                    value={eventDate}
                    onChange={(e) => setEventDate(e.target.value)}
                    className="mt-1.5 min-h-11 w-full rounded-lg border border-[#141F19]/20 bg-white px-3 text-sm text-[#141F19] focus-visible:border-[#B54524] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B54524]/30"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="order-address" className="block text-sm font-semibold text-[#12271D]">
                    Kecamatan / Lokasi Antar
                  </label>
                  <input
                    id="order-address"
                    type="text"
                    value={eventAddress}
                    onChange={(e) => setEventAddress(e.target.value)}
                    placeholder="Contoh: Tebet, Jakarta Selatan"
                    className="mt-1.5 min-h-11 w-full rounded-lg border border-[#141F19]/20 bg-white px-3 text-sm text-[#141F19] placeholder:text-[#5B6E63] focus-visible:border-[#B54524] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B54524]/30"
                  />
                </div>
                <div>
                  <label htmlFor="order-note" className="block text-sm font-semibold text-[#12271D]">
                    Catatan Menu / Pantangan (Opsional)
                  </label>
                  <input
                    id="order-note"
                    type="text"
                    value={dietaryNote}
                    onChange={(e) => setDietaryNote(e.target.value)}
                    placeholder="Contoh: Sambal dipisah, tanpa udang"
                    className="mt-1.5 min-h-11 w-full rounded-lg border border-[#141F19]/20 bg-white px-3 text-sm text-[#141F19] placeholder:text-[#5B6E63] focus-visible:border-[#B54524] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B54524]/30"
                  />
                </div>
              </div>

              {formError && (
                <p role="alert" className="rounded-lg border border-[#B54524]/30 bg-[#FEF2EE] px-3.5 py-2.5 text-xs font-semibold text-[#99381B]">
                  {formError}
                </p>
              )}

              <button
                type="submit"
                className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#12271D] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#1D3B2D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B54524]"
              >
                <ClipboardText size={18} aria-hidden="true" />
                Siapkan Ringkasan Pesanan
              </button>
            </form>

            {/* Right: Live Estimate & WhatsApp Handoff Card */}
            <div className="flex flex-col justify-between rounded-2xl border border-[#12271D]/15 bg-[#12271D] p-5 text-[#F8FAF8] sm:p-7 lg:col-span-5">
              <div>
                <p className="text-xs font-semibold text-[#E6B89C]">Ringkasan Estimasi (Data Contoh)</p>
                <h3 className="mt-1 font-display text-xl font-bold text-white">{selectedPkg.name}</h3>

                <dl className="mt-5 space-y-2.5 border-y border-white/15 py-4 text-sm">
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#C7D4CD]">
                      {effectiveQty} {selectedPkg.unit} x {formatRupiah(selectedPkg.price)}
                    </dt>
                    <dd className="font-semibold text-white tabular-nums">{formatRupiah(menuSubtotal)}</dd>
                  </div>
                  {staffFee > 0 && (
                    <div className="flex justify-between gap-4">
                      <dt className="text-[#C7D4CD]">Peralatan &amp; Pramusaji</dt>
                      <dd className="font-semibold text-white tabular-nums">{formatRupiah(staffFee)}</dd>
                    </div>
                  )}
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#C7D4CD]">Ongkir ({selectedZone.label})</dt>
                    <dd className="font-semibold text-white tabular-nums">
                      {selectedZone.fee > 0 ? formatRupiah(selectedZone.fee) : 'Gratis'}
                    </dd>
                  </div>
                </dl>

                <div className="mt-4 flex items-baseline justify-between gap-4">
                  <span className="text-sm font-medium text-[#D8E2DC]">Estimasi Total</span>
                  <span className="font-display text-2xl font-bold text-white tabular-nums">
                    {formatRupiah(grandTotal)}
                  </span>
                </div>
                <p className="mt-1 text-xs text-[#C7D4CD] tabular-nums">
                  DP 50% booking tanggal: {formatRupiah(dpEstimate)} · Pelunasan H-1 / saat antar
                </p>

                {orderReady ? (
                  <div className="mt-5 rounded-xl border border-white/15 bg-black/25 p-3.5">
                    <div className="flex items-center gap-2 text-xs font-semibold text-[#E6B89C]">
                      <CheckCircle size={15} weight="fill" aria-hidden="true" />
                      Ringkasan siap diperiksa sebelum kirim
                    </div>
                    <pre className="mt-2 max-h-44 overflow-y-auto whitespace-pre-wrap font-sans text-xs leading-relaxed text-[#E3ECE7]">
                      {orderSummaryText}
                    </pre>
                  </div>
                ) : (
                  <p className="mt-5 rounded-xl border border-white/12 bg-white/5 p-3.5 text-xs leading-relaxed text-[#C7D4CD]">
                    Isi nama pemesan, tanggal acara, dan lokasi di sebelah kiri lalu klik <strong>Siapkan Ringkasan Pesanan</strong> untuk melihat pratinjau pesan sebelum membuka WhatsApp.
                  </p>
                )}
              </div>

              <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-lg bg-[#B54524] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#99381B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <WhatsappLogo size={18} weight="bold" aria-hidden="true" />
                  Kirim ke WhatsApp
                </a>
                <button
                  type="button"
                  onClick={handleCopySummary}
                  className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-lg border border-white/25 px-4 text-sm font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <Copy size={16} aria-hidden="true" />
                  {copied ? 'Tersalin' : 'Salin'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Ordering Flow & Standards (2-column structured editorial split) */}
      <section id="ketentuan" className="py-14 sm:py-18">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-5">
            <h2 className="font-display text-2xl font-bold tracking-tight text-[#12271D] sm:text-3xl">
              Alur pemesanan dan standar layanan dapur
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#43554B]">
              Setiap jadwal katering dikunci secara manual setelah konfirmasi admin agar kualitas masakan dan ketepatan waktu antar tetap terjaga.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            <div className="rounded-xl border border-[#141F19]/12 bg-white p-5">
              <CalendarBlank size={22} className="text-[#B54524]" aria-hidden="true" />
              <h3 className="mt-3 font-display text-base font-bold text-[#12271D]">Konfirmasi Jadwal H-2 / H-5</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#43554B]">
                Pemesanan nasi box dan tumpeng idealnya minimal H-2, sedangkan prasmanan acara minimal H-5 agar persiapan bahan segar terjamin.
              </p>
            </div>
            <div className="rounded-xl border border-[#141F19]/12 bg-white p-5">
              <Users size={22} className="text-[#B54524]" aria-hidden="true" />
              <h3 className="mt-3 font-display text-base font-bold text-[#12271D]">Penyesuaian Menu &amp; Alergi</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#43554B]">
                Tersedia penyesuaian sambal terpisah, opsi tanpa makanan laut, atau lauk vegetarian sesuai catatan acara di awal pemesanan.
              </p>
            </div>
            <div className="rounded-xl border border-[#141F19]/12 bg-white p-5">
              <MapPin size={22} className="text-[#B54524]" aria-hidden="true" />
              <h3 className="mt-3 font-display text-base font-bold text-[#12271D]">Pengiriman Terjadwal</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#43554B]">
                Armada boks tertutup menjadwalkan tiba 45 menit sebelum waktu makan untuk prasmanan dan 30 menit sebelumnya untuk nasi box.
              </p>
            </div>
            <div className="rounded-xl border border-[#141F19]/12 bg-white p-5">
              <ClipboardText size={22} className="text-[#B54524]" aria-hidden="true" />
              <h3 className="mt-3 font-display text-base font-bold text-[#12271D]">DP 50% &amp; Invoice Resmi</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#43554B]">
                Tanggal dikunci setelah DP 50% masuk. Tersedia invoice dan kuitansi resmi untuk kebutuhan pertanggungjawaban kantor atau panitia.
              </p>
            </div>
          </div>
        </div>
      </section>

      <DemoProofSection config={demoConversion.catering} />

      <footer className="border-t border-[#141F19]/10 bg-[#12271D] py-8 text-xs text-[#C7D4CD]">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p className="font-semibold text-white">Dapur Nusantara Catering · Demo Konsep Web by Aga</p>
          <p>Seluruh nama usaha, harga per porsi, dan rincian menu pada halaman ini merupakan data contoh simulasi.</p>
        </div>
      </footer>
    </div>
  );
}
