import {
  AlertTriangle,
  ArrowDownLeft,
  ArrowUpRight,
  BarChart3,
  Bell,
  Box,
  Check,
  CreditCard,
  FileText,
  Filter,
  HelpCircle,
  LayoutGrid,
  Minus,
  Package,
  Plus,
  RefreshCw,
  Search,
  Settings,
  ShoppingBag,
  Truck,
  Users,
  Wallet,
  X,
} from 'lucide-react';
import { useEffect, useState, type FormEvent } from 'react';
import { DemoBar } from '../../components/ui/DemoBar';
import { WhatsAppLink } from '../../components/ui/WhatsAppLink';

type OrderStatus = 'Menunggu' | 'Diproses' | 'Selesai';
type NavTab = 'Ringkasan' | 'Antrean' | 'Stok' | 'Cabang' | 'Laporan';

interface OrderRecord {
  readonly code: string;
  readonly client: string;
  readonly item: string;
  readonly channel: string;
  readonly amount: number;
  readonly status: OrderStatus;
  readonly date: string;
}

interface StockItem {
  readonly sku: string;
  readonly unit: string;
  readonly qty: number;
  readonly min: number;
}

interface MonthBar {
  readonly month: string;
  readonly cost: number;
  readonly revenue: number;
}

const initialOrders: readonly OrderRecord[] = [
  {
    code: 'ORD-2406',
    client: 'Kopi Sinar Pagi',
    item: 'Gula Aren Cair 25 kg',
    channel: 'Gudang Pusat',
    amount: 1125000,
    status: 'Selesai',
    date: '04 Des 2026, 15:40',
  },
  {
    code: 'ORD-2405',
    client: 'Bakery Melati',
    item: 'Tepung Premix 40 kg',
    channel: 'Cabang Timur',
    amount: 1680000,
    status: 'Menunggu',
    date: '04 Des 2026, 13:15',
  },
  {
    code: 'ORD-2404',
    client: 'Hotel Merpati',
    item: 'Paket Amenities 120 set',
    channel: 'B2B Hotel',
    amount: 2400000,
    status: 'Selesai',
    date: '03 Des 2026, 16:00',
  },
  {
    code: 'ORD-2403',
    client: 'Kedai Nusantara',
    item: 'Biji Kopi House Blend 10 kg',
    channel: 'Gudang Pusat',
    amount: 1450000,
    status: 'Diproses',
    date: '03 Des 2026, 11:20',
  },
  {
    code: 'ORD-2402',
    client: 'Katering Prima',
    item: 'Kemasan Box Kraft 500 pcs',
    channel: 'Cabang Timur',
    amount: 890000,
    status: 'Selesai',
    date: '02 Des 2026, 09:45',
  },
];

const initialStock: readonly StockItem[] = [
  { sku: 'Gula Aren Cair 5 kg', unit: 'jeriken', qty: 6, min: 15 },
  { sku: 'Botol Kemasan 500 ml', unit: 'dus', qty: 42, min: 100 },
  { sku: 'Label Segel Anti-Bocor', unit: 'roll', qty: 180, min: 150 },
];

const monthlyChart: readonly MonthBar[] = [
  { month: 'Mei', cost: 22, revenue: 36 },
  { month: 'Jun', cost: 18, revenue: 42 },
  { month: 'Jul', cost: 15, revenue: 34 },
  { month: 'Agu', cost: 20, revenue: 39 },
  { month: 'Sep', cost: 17, revenue: 43 },
  { month: 'Okt', cost: 27, revenue: 49 },
  { month: 'Nov', cost: 21, revenue: 41 },
  { month: 'Des', cost: 16, revenue: 35 },
];

const navTabs: readonly NavTab[] = ['Ringkasan', 'Antrean', 'Stok', 'Cabang', 'Laporan'];

const nextStatus: Record<OrderStatus, OrderStatus> = {
  Menunggu: 'Diproses',
  Diproses: 'Selesai',
  Selesai: 'Menunggu',
};

const statusStyle: Record<OrderStatus, { dot: string; text: string }> = {
  Selesai: { dot: 'bg-[#16A34A]', text: 'text-[#15803D]' },
  Menunggu: { dot: 'bg-[#EF4444]', text: 'text-[#B91C1C]' },
  Diproses: { dot: 'bg-[#F59E0B]', text: 'text-[#B45309]' },
};

const MONTHLY_TARGET = 12000000;

function formatCompactRp(value: number): string {
  if (value >= 1000000) {
    const jt = value / 1000000;
    return `Rp${jt.toFixed(jt >= 10 ? 1 : 2).replace('.', ',')} jt`;
  }
  return `Rp${value.toLocaleString('id-ID')}`;
}

export default function CustomAppDemo() {
  const [activeTab, setActiveTab] = useState<NavTab>('Ringkasan');
  const [orders, setOrders] = useState<OrderRecord[]>([...initialOrders]);
  const [stocks, setStocks] = useState<StockItem[]>([...initialStock]);
  const [selectedCodes, setSelectedCodes] = useState<string[]>(['ORD-2403']);
  const [filter, setFilter] = useState<'Semua' | OrderStatus>('Semua');
  const [query, setQuery] = useState('');
  const [hoveredMonth, setHoveredMonth] = useState<string | null>(null);
  const [showOrderModal, setShowOrderModal] = useState(false);

  const [client, setClient] = useState('');
  const [item, setItem] = useState('');
  const [channel, setChannel] = useState('Gudang Pusat');
  const [amount, setAmount] = useState('950000');
  const [formError, setFormError] = useState('');

  useEffect(() => {
    document.title = 'AgaOps Portal | Demo Custom Web Application | Web by Aga';
  }, []);

  const q = query.trim().toLowerCase();
  const visibleOrders = orders.filter(
    (o) =>
      (filter === 'Semua' || o.status === filter) &&
      (!q || `${o.code} ${o.client} ${o.item} ${o.channel}`.toLowerCase().includes(q))
  );

  const totalOrderValue = orders.reduce((sum, o) => sum + o.amount, 0);
  const completedValue = orders.filter((o) => o.status === 'Selesai').reduce((sum, o) => sum + o.amount, 0);
  const inProgressValue = orders.filter((o) => o.status === 'Diproses').reduce((sum, o) => sum + o.amount, 0);
  const pendingValue = orders.filter((o) => o.status === 'Menunggu').reduce((sum, o) => sum + o.amount, 0);
  const lowStockCount = stocks.filter((s) => s.qty < s.min).length;
  const targetPercent = Math.min(100, Math.round((totalOrderValue / MONTHLY_TARGET) * 100));

  const branchSummaries = [
    {
      name: 'Gudang Pusat',
      code: 'PST',
      total: orders.filter((o) => o.channel === 'Gudang Pusat').reduce((s, o) => s + o.amount, 0),
      limit: 'Target Rp5 jt/bln',
      active: true,
    },
    {
      name: 'Cabang Timur',
      code: 'TMR',
      total: orders.filter((o) => o.channel === 'Cabang Timur').reduce((s, o) => s + o.amount, 0),
      limit: 'Target Rp4 jt/bln',
      active: true,
    },
    {
      name: 'B2B Hotel',
      code: 'B2B',
      total: orders.filter((o) => o.channel === 'B2B Hotel').reduce((s, o) => s + o.amount, 0),
      limit: 'Target Rp3 jt/bln',
      active: orders.some((o) => o.channel === 'B2B Hotel' && o.status !== 'Menunggu'),
    },
  ];

  const cycleStatus = (code: string) => {
    setOrders((prev) => prev.map((o) => (o.code === code ? { ...o, status: nextStatus[o.status] } : o)));
  };

  const toggleSelect = (code: string) => {
    setSelectedCodes((prev) => (prev.includes(code) ? prev.filter((c) => c !== code) : [...prev, code]));
  };

  const adjustStock = (sku: string, delta: number) => {
    setStocks((prev) => prev.map((s) => (s.sku === sku ? { ...s, qty: Math.max(0, s.qty + delta) } : s)));
  };

  const addOrder = (e: FormEvent) => {
    e.preventDefault();
    if (client.trim().length < 2 || item.trim().length < 2) {
      setFormError('Isi nama klien dan item transaksi minimal 2 huruf.');
      return;
    }
    setFormError('');
    const numericAmount = Math.max(50000, Number(amount.replace(/\D/g, '')) || 500000);
    const nextCode = `ORD-${2402 + orders.length}`;
    setOrders((prev) => [
      {
        code: nextCode,
        client: client.trim(),
        item: item.trim(),
        channel,
        amount: numericAmount,
        status: 'Menunggu',
        date: 'Baru saja',
      },
      ...prev,
    ]);
    setClient('');
    setItem('');
    setAmount('950000');
    setShowOrderModal(false);
  };

  const waReportMessage = [
    'Halo Web by Aga, saya baru mencoba demo AgaOps Portal dan tertarik membuat Custom Web Application serupa.',
    `Simulasi omzet tercatat: Rp${totalOrderValue.toLocaleString('id-ID')} (${orders.length} transaksi, ${lowStockCount} stok menipis).`,
  ].join('\n');

  const railItems = [
    { tab: 'Ringkasan' as const, icon: LayoutGrid, label: 'Ringkasan' },
    { tab: 'Antrean' as const, icon: ShoppingBag, label: 'Antrean Order' },
    { tab: 'Stok' as const, icon: Package, label: 'Mutasi Stok' },
    { tab: 'Cabang' as const, icon: Users, label: 'Outlet & Cabang' },
    { tab: 'Laporan' as const, icon: BarChart3, label: 'Laporan' },
  ];

  const activeMonthObj: MonthBar =
    monthlyChart.find((m) => m.month === hoveredMonth) ?? { month: 'Okt', cost: 27, revenue: 49 };

  const selectTab = (tab: NavTab) => {
    setActiveTab(tab);
    const targetMap: Record<NavTab, string | null> = {
      Ringkasan: null,
      Antrean: 'sec-antrean',
      Stok: 'sec-stok',
      Cabang: 'sec-cabang',
      Laporan: 'sec-laporan',
    };
    const targetId = targetMap[tab];
    if (targetId) {
      document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-[100dvh] overflow-x-clip bg-[#ECEEF1] font-sans text-[#16171A]">
      <DemoBar title="AgaOps Portal (Custom Web Application)" />

      {/* Outer Floating Application Shell */}
      <div className="mx-auto max-w-[1400px] px-3 py-4 sm:px-6 sm:py-6">
        <div className="rounded-[28px] border border-white/80 bg-[#F5F6F8] p-4 shadow-[0_24px_60px_-30px_rgba(15,23,42,0.18)] sm:p-6">
          {/* Top Navigation Bar */}
          <header className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2.5">
              <div className="grid size-9 place-items-center rounded-full bg-[#EF5A29] text-white shadow-sm">
                <ArrowUpRight className="size-4" strokeWidth={2.5} aria-hidden="true" />
              </div>
              <span className="font-display text-lg font-bold tracking-tight text-[#16171A]">AgaOps</span>
            </div>

            {/* Center Floating Pill Nav */}
            <nav
              aria-label="Navigasi Portal"
              className="order-3 flex w-full items-center gap-1 overflow-x-auto rounded-full border border-[#E8EAEE] bg-white p-1.5 shadow-[0_2px_10px_rgba(0,0,0,0.03)] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:order-2 lg:w-auto"
            >
              {navTabs.map((tab) => {
                const active = activeTab === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => selectTab(tab)}
                    className={`min-h-9 shrink-0 rounded-full px-4 text-xs font-semibold transition-base ${
                      active
                        ? 'bg-[#16171A] text-white shadow-sm'
                        : 'text-[#646973] hover:bg-[#F3F4F6] hover:text-[#16171A]'
                    }`}
                  >
                    {tab}
                  </button>
                );
              })}
            </nav>

            {/* Right Controls & User Pill */}
            <div className="order-2 flex items-center gap-2.5 lg:order-3">
              <div className="hidden items-center gap-1 rounded-full border border-[#E8EAEE] bg-white p-1 sm:flex">
                <button
                  type="button"
                  onClick={() => {
                    const el = document.getElementById('portal-search');
                    el?.focus();
                  }}
                  aria-label="Cari transaksi"
                  className="grid size-8 place-items-center rounded-full text-[#4B5563] transition-base hover:bg-[#F3F4F6]"
                >
                  <Search className="size-4" strokeWidth={1.75} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => setFilter('Menunggu')}
                  aria-label="Lihat order menunggu"
                  className="relative grid size-8 place-items-center rounded-full text-[#4B5563] transition-base hover:bg-[#F3F4F6]"
                >
                  <Bell className="size-4" strokeWidth={1.75} aria-hidden="true" />
                  {lowStockCount > 0 && (
                    <span className="absolute right-1.5 top-1.5 size-2 rounded-full bg-[#EF5A29]" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => setShowOrderModal(true)}
                  aria-label="Tambah transaksi baru"
                  className="grid size-8 place-items-center rounded-full text-[#4B5563] transition-base hover:bg-[#F3F4F6]"
                >
                  <Plus className="size-4" strokeWidth={1.75} aria-hidden="true" />
                </button>
              </div>

              <div className="flex items-center gap-2.5 rounded-full border border-[#E8EAEE] bg-white py-1 pl-1.5 pr-3.5 shadow-[0_2px_10px_rgba(0,0,0,0.03)]">
                <div className="grid size-8 place-items-center rounded-full bg-[#16171A] text-xs font-bold text-white">
                  AP
                </div>
                <div className="hidden text-left sm:block">
                  <p className="text-xs font-bold leading-tight text-[#16171A]">Aga Putra</p>
                  <p className="text-[11px] leading-tight text-[#7A808A]">ops@webbyaga.id</p>
                </div>
              </div>
            </div>
          </header>

          {/* Body Grid: Slim Left Icon Rail + Main Bento Content */}
          <div className="mt-6 flex gap-5">
            {/* Slim Floating Left Rail (Desktop) */}
            <aside className="hidden shrink-0 flex-col items-center justify-between lg:flex">
              <div className="flex flex-col items-center gap-2 rounded-full border border-[#E8EAEE] bg-white p-1.5 shadow-[0_2px_12px_rgba(0,0,0,0.03)]">
                {railItems.map((entry) => {
                  const Icon = entry.icon;
                  const active = activeTab === entry.tab;
                  return (
                    <button
                      key={entry.tab}
                      type="button"
                      title={entry.label}
                      aria-label={entry.label}
                      onClick={() => selectTab(entry.tab)}
                      className={`grid size-10 place-items-center rounded-full transition-base ${
                        active
                          ? 'bg-[#16171A] text-white shadow-sm'
                          : 'text-[#6B7280] hover:bg-[#F3F4F6] hover:text-[#16171A]'
                      }`}
                    >
                      <Icon className="size-[18px]" strokeWidth={1.75} aria-hidden="true" />
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-col items-center gap-2 rounded-full border border-[#E8EAEE] bg-white p-1.5 shadow-[0_2px_12px_rgba(0,0,0,0.03)]">
                <button
                  type="button"
                  title="Input Transaksi Baru"
                  aria-label="Input Transaksi Baru"
                  onClick={() => setShowOrderModal(true)}
                  className="grid size-10 place-items-center rounded-full text-[#6B7280] transition-base hover:bg-[#F3F4F6] hover:text-[#16171A]"
                >
                  <Settings className="size-[18px]" strokeWidth={1.75} aria-hidden="true" />
                </button>
                <WhatsAppLink
                  previewOnEmpty
                  message={waReportMessage}
                  className="grid size-10 place-items-center rounded-full text-[#EF5A29] transition-base hover:bg-[#FFF1EC]"
                >
                  <HelpCircle className="size-[18px]" strokeWidth={1.75} aria-hidden="true" />
                </WhatsAppLink>
              </div>
            </aside>

            {/* Main Dashboard Workspace */}
            <main className="min-w-0 flex-1 space-y-5">
              {/* Greeting Row */}
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <h1 className="font-display text-2xl font-bold tracking-[-0.025em] text-[#16171A] sm:text-[32px]">
                    Selamat datang, Aga
                  </h1>
                  <p className="mt-1 text-sm text-[#7A808A]">
                    Pantau omzet harian, progres antrean order, dan mutasi stok dalam satu panel operasional.
                  </p>
                </div>

                <WhatsAppLink
                  previewOnEmpty
                  message={waReportMessage}
                  className="inline-flex min-h-10 items-center gap-2 rounded-full bg-[#16171A] px-5 text-xs font-semibold text-white transition-base hover:bg-[#EF5A29]"
                >
                  Buat Sistem Seperti Ini
                  <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </WhatsAppLink>
              </div>

              {/* TOP 3-COLUMN BENTO ROW */}
              <section className="grid gap-5 lg:grid-cols-12">
                {/* Col 1: Total Order Balance + Quick Actions + Branch Wallets */}
                <div
                  id="sec-cabang"
                  className="flex min-w-0 flex-col justify-between rounded-[22px] border border-[#EAEDF1] bg-white p-5 shadow-[0_2px_12px_rgba(15,23,42,0.03)] lg:col-span-4"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-xs font-medium text-[#7A808A]">Total Nilai Order</p>
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E8EAEE] bg-[#F8F9FB] px-2.5 py-1 text-[11px] font-semibold text-[#16171A]">
                        <span className="size-2 rounded-full bg-[#EF5A29]" />
                        IDR
                      </span>
                    </div>

                    <p className="font-display mt-2 text-3xl font-bold tracking-tight text-[#16171A] tabular-nums">
                      Rp{totalOrderValue.toLocaleString('id-ID')}
                    </p>
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#7A808A]">
                      <span className="inline-flex items-center rounded-full bg-[#E8F8EE] px-2 py-0.5 text-[11px] font-semibold text-[#15803D]">
                        +12%
                      </span>
                      dibanding bulan lalu
                    </p>

                    <div className="mt-4 grid grid-cols-2 gap-2.5">
                      <button
                        type="button"
                        onClick={() => setShowOrderModal(true)}
                        className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-full bg-[#16171A] px-4 text-xs font-semibold text-white transition-base hover:bg-[#EF5A29]"
                      >
                        <ArrowUpRight className="size-3.5" aria-hidden="true" />
                        Input Order
                      </button>
                      <WhatsAppLink
                        previewOnEmpty
                        message={waReportMessage}
                        className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-full border border-[#E6E8EC] bg-[#F7F8FA] px-4 text-xs font-semibold text-[#16171A] transition-base hover:bg-[#ECEEF2]"
                      >
                        <ArrowDownLeft className="size-3.5" aria-hidden="true" />
                        Kirim Rekap
                      </WhatsAppLink>
                    </div>
                  </div>

                  {/* Branch Sub-cards (Wallets equivalent) */}
                  <div className="mt-5 border-t border-[#F0F2F5] pt-4">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-[#16171A]">Cabang</span>
                      <span className="text-[#7A808A]">Total 3 unit aktif</span>
                    </div>
                    <div className="mt-3 grid grid-cols-3 gap-2">
                      {branchSummaries.map((b) => (
                        <div
                          key={b.code}
                          className="rounded-2xl border border-[#EEF0F3] bg-[#F9FAFB] p-2.5"
                        >
                          <div className="flex items-center justify-between">
                            <span className="rounded-md bg-white px-1.5 py-0.5 text-[10px] font-bold text-[#16171A] shadow-xs">
                              {b.code}
                            </span>
                            <span
                              className={`size-1.5 rounded-full ${b.active ? 'bg-[#16A34A]' : 'bg-[#EF4444]'}`}
                            />
                          </div>
                          <p className="mt-2.5 text-xs font-bold text-[#16171A] tabular-nums">
                            {formatCompactRp(b.total)}
                          </p>
                          <p className="mt-0.5 truncate text-[10px] text-[#8B919C]">{b.limit}</p>
                          <p
                            className={`mt-1.5 text-[10px] font-semibold ${
                              b.active ? 'text-[#15803D]' : 'text-[#DC2626]'
                            }`}
                          >
                            {b.active ? 'Aktif' : 'Menunggu'}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Col 2: 2x2 Metric Bento Grid (Hero Vermilion Card + 3 Soft Cards) */}
                <div className="grid grid-cols-2 gap-3.5 rounded-[22px] border border-[#EAEDF1] bg-white p-4 shadow-[0_2px_12px_rgba(15,23,42,0.03)] lg:col-span-4">
                  {/* Featured Orange KPI */}
                  <div className="flex flex-col justify-between rounded-[18px] bg-gradient-to-br from-[#F36734] to-[#E54B1A] p-4 text-white shadow-[0_12px_24px_-12px_rgba(239,90,41,0.65)]">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-medium text-white/90">Omzet Selesai</span>
                      <span className="grid size-7 place-items-center rounded-full bg-white/20">
                        <Wallet className="size-3.5 text-white" strokeWidth={2} aria-hidden="true" />
                      </span>
                    </div>
                    <div className="mt-5">
                      <p className="font-display text-2xl font-bold tracking-tight tabular-nums">
                        {formatCompactRp(completedValue)}
                      </p>
                      <p className="mt-1.5 flex items-center gap-1.5 text-[11px] text-white/90">
                        <span className="rounded-full bg-white/20 px-1.5 py-0.5 font-semibold">+14%</span>
                        Bulan ini
                      </p>
                    </div>
                  </div>

                  {/* Card 2: Order Menunggu */}
                  <div className="flex flex-col justify-between rounded-[18px] border border-[#EEF0F3] bg-[#F8F9FB] p-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-medium text-[#525866]">Menunggu</span>
                      <span className="grid size-7 place-items-center rounded-full bg-white text-[#16171A] shadow-xs">
                        <ShoppingBag className="size-3.5" strokeWidth={1.75} aria-hidden="true" />
                      </span>
                    </div>
                    <div className="mt-5">
                      <p className="font-display text-2xl font-bold tracking-tight text-[#16171A] tabular-nums">
                        {formatCompactRp(pendingValue)}
                      </p>
                      <p className="mt-1.5 flex items-center gap-1.5 text-[11px] text-[#7A808A]">
                        <span className="rounded-full bg-[#FEECEC] px-1.5 py-0.5 font-semibold text-[#DC2626]">
                          {orders.filter((o) => o.status === 'Menunggu').length} order
                        </span>
                        Antrean
                      </p>
                    </div>
                  </div>

                  {/* Card 3: Sedang Diproses */}
                  <div className="flex flex-col justify-between rounded-[18px] border border-[#EEF0F3] bg-[#F8F9FB] p-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-medium text-[#525866]">Diproses</span>
                      <span className="grid size-7 place-items-center rounded-full bg-white text-[#16171A] shadow-xs">
                        <Truck className="size-3.5" strokeWidth={1.75} aria-hidden="true" />
                      </span>
                    </div>
                    <div className="mt-5">
                      <p className="font-display text-2xl font-bold tracking-tight text-[#16171A] tabular-nums">
                        {formatCompactRp(inProgressValue)}
                      </p>
                      <p className="mt-1.5 flex items-center gap-1.5 text-[11px] text-[#7A808A]">
                        <span className="rounded-full bg-[#E8F8EE] px-1.5 py-0.5 font-semibold text-[#15803D]">
                          {orders.filter((o) => o.status === 'Diproses').length} kirim
                        </span>
                        Berjalan
                      </p>
                    </div>
                  </div>

                  {/* Card 4: Stok Kritis */}
                  <div className="flex flex-col justify-between rounded-[18px] border border-[#EEF0F3] bg-[#F8F9FB] p-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-medium text-[#525866]">Stok Menipis</span>
                      <span className="grid size-7 place-items-center rounded-full bg-white text-[#16171A] shadow-xs">
                        <Box className="size-3.5" strokeWidth={1.75} aria-hidden="true" />
                      </span>
                    </div>
                    <div className="mt-5">
                      <p className="font-display text-2xl font-bold tracking-tight text-[#16171A] tabular-nums">
                        {lowStockCount} SKU
                      </p>
                      <p className="mt-1.5 flex items-center gap-1.5 text-[11px] text-[#7A808A]">
                        <span
                          className={`rounded-full px-1.5 py-0.5 font-semibold ${
                            lowStockCount > 0 ? 'bg-[#FEF3C7] text-[#B45309]' : 'bg-[#E8F8EE] text-[#15803D]'
                          }`}
                        >
                          {lowStockCount > 0 ? 'Restok' : 'Aman'}
                        </span>
                        Gudang
                      </p>
                    </div>
                  </div>
                </div>

                {/* Col 3: Hatched Stacked Bar Chart (Profit & Loss / Omzet & Biaya) */}
                <div
                  id="sec-laporan"
                  className="flex min-w-0 flex-col justify-between rounded-[22px] border border-[#EAEDF1] bg-white p-5 shadow-[0_2px_12px_rgba(15,23,42,0.03)] lg:col-span-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h2 className="font-display text-base font-bold text-[#16171A]">Omzet & Biaya</h2>
                      <p className="mt-0.5 text-xs text-[#7A808A]">
                        {activeMonthObj.month}: Omzet Rp{activeMonthObj.revenue} jt · Biaya Rp{activeMonthObj.cost} jt
                      </p>
                    </div>
                    <div className="flex items-center gap-3 text-[11px] font-medium text-[#525866]">
                      <span className="inline-flex items-center gap-1">
                        <span className="size-2 rounded-full bg-[#EF5A29]" />
                        Omzet
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <span className="size-2 rounded-full bg-[#18191C]" />
                        Biaya
                      </span>
                    </div>
                  </div>

                  {/* Chart Surface */}
                  <div className="mt-4 rounded-2xl border border-[#F0F2F5] bg-[#FAFBFD] px-3 pb-3 pt-4">
                    <div className="grid h-44 grid-cols-8 items-end gap-2">
                      {monthlyChart.map((bar) => {
                        const costH = Math.round((bar.cost / 52) * 100);
                        const marginH = Math.max(14, Math.round(((bar.revenue - bar.cost) / 52) * 100));
                        const isHovered = hoveredMonth === bar.month;
                        return (
                          <button
                            key={bar.month}
                            type="button"
                            onMouseEnter={() => setHoveredMonth(bar.month)}
                            onFocus={() => setHoveredMonth(bar.month)}
                            onMouseLeave={() => setHoveredMonth(null)}
                            className="group flex h-full flex-col items-center justify-end gap-1.5 focus:outline-none"
                            aria-label={`${bar.month}: Omzet ${bar.revenue} juta, Biaya ${bar.cost} juta`}
                          >
                            <div className="flex w-full flex-1 flex-col items-center justify-end gap-1">
                              {/* Hatched Orange Top Segment */}
                              <div
                                style={{
                                  height: `${marginH}%`,
                                  backgroundImage:
                                    'repeating-linear-gradient(-45deg, #EF5A29, #EF5A29 4px, #F67D55 4px, #F67D55 7px)',
                                }}
                                className={`w-full max-w-[24px] rounded-md transition-transform duration-200 ${
                                  isHovered ? 'scale-x-110 brightness-105' : ''
                                }`}
                              />
                              {/* Solid Obsidian Bottom Segment */}
                              <div
                                style={{ height: `${costH}%` }}
                                className={`w-full max-w-[24px] rounded-md bg-[#18191C] transition-transform duration-200 ${
                                  isHovered ? 'scale-x-110' : ''
                                }`}
                              />
                            </div>
                            <span
                              className={`text-[10px] font-medium ${
                                isHovered ? 'font-bold text-[#EF5A29]' : 'text-[#8B919C]'
                              }`}
                            >
                              {bar.month}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </section>

              {/* BOTTOM ASYMMETRIC BENTO ROW */}
              <section className="grid gap-5 lg:grid-cols-12">
                {/* Left Column: Monthly Target Progress + Cards & Live Stock Adjuster */}
                <div id="sec-stok" className="min-w-0 space-y-5 lg:col-span-4">
                  {/* Monthly Target Bar (Monthly Spending Limit equivalent) */}
                  <div className="rounded-[22px] border border-[#EAEDF1] bg-white p-5 shadow-[0_2px_12px_rgba(15,23,42,0.03)]">
                    <div className="flex items-center justify-between">
                      <h2 className="font-display text-sm font-bold text-[#16171A]">Target Omzet Bulanan</h2>
                      <span className="text-xs font-bold text-[#EF5A29] tabular-nums">{targetPercent}%</span>
                    </div>

                    {/* Hatched Track + Vermilion Fill */}
                    <div
                      style={{
                        backgroundImage:
                          'repeating-linear-gradient(-45deg, #F1F3F6, #F1F3F6 5px, #E4E7EC 5px, #E4E7EC 10px)',
                      }}
                      className="mt-4 h-3.5 w-full overflow-hidden rounded-full"
                    >
                      <div
                        style={{ width: `${targetPercent}%` }}
                        className="h-full rounded-full bg-gradient-to-r from-[#EF5A29] to-[#F37145] transition-all duration-300"
                      />
                    </div>

                    <div className="mt-3 flex items-baseline justify-between gap-2 text-xs">
                      <p className="text-[#7A808A]">
                        <span className="font-bold text-[#16171A] tabular-nums">
                          Rp{totalOrderValue.toLocaleString('id-ID')}
                        </span>{' '}
                        tercapai dari
                      </p>
                      <span className="font-semibold text-[#16171A] tabular-nums">
                        Rp{MONTHLY_TARGET.toLocaleString('id-ID')}
                      </span>
                    </div>
                  </div>

                  {/* Cards + Interactive Stock Mutation (My Cards equivalent) */}
                  <div className="rounded-[22px] border border-[#EAEDF1] bg-white p-5 shadow-[0_2px_12px_rgba(15,23,42,0.03)]">
                    <div className="flex items-center justify-between gap-2">
                      <h2 className="font-display inline-flex items-center gap-2 text-sm font-bold text-[#16171A]">
                        <CreditCard className="size-4 text-[#6B7280]" strokeWidth={1.75} aria-hidden="true" />
                        Unit & Mutasi Stok
                      </h2>
                      <button
                        type="button"
                        onClick={() => setShowOrderModal(true)}
                        className="inline-flex min-h-8 items-center gap-1 rounded-full border border-[#E6E8EC] bg-[#F8F9FB] px-3 text-[11px] font-semibold text-[#16171A] transition-base hover:bg-[#16171A] hover:text-white"
                      >
                        <Plus className="size-3" aria-hidden="true" />
                        Order Baru
                      </button>
                    </div>

                    {/* Dual Visual Cards (Dark Obsidian + Vermilion Orange) */}
                    <div className="mt-4 grid grid-cols-2 gap-3">
                      <div className="flex flex-col justify-between rounded-2xl bg-[#16171A] p-3.5 text-white">
                        <div className="flex items-center justify-between">
                          <span className="rounded-full bg-white/15 px-2 py-0.5 text-[10px] font-semibold">
                            Aktif
                          </span>
                          <span className="flex -space-x-1.5">
                            <span className="size-3.5 rounded-full bg-[#EF5A29]" />
                            <span className="size-3.5 rounded-full bg-[#F59E0B]/90" />
                          </span>
                        </div>
                        <div className="mt-6">
                          <p className="text-[10px] text-white/60">Gudang Utama</p>
                          <p className="mt-0.5 font-mono text-xs font-bold tracking-wider">WH-01 · BDG</p>
                        </div>
                      </div>

                      <div className="flex flex-col justify-between rounded-2xl bg-gradient-to-br from-[#F36734] to-[#E54B1A] p-3.5 text-white">
                        <div className="flex items-center justify-between">
                          <span className="rounded-full bg-white/20 px-2 py-0.5 text-[10px] font-semibold">
                            Live
                          </span>
                          <FileText className="size-3.5 text-white/85" aria-hidden="true" />
                        </div>
                        <div className="mt-6">
                          <p className="text-[10px] text-white/75">Stok Terpantau</p>
                          <p className="mt-0.5 text-xs font-bold tabular-nums">
                            {stocks.length} SKU · {lowStockCount} menipis
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Live Stock Quick Adjuster */}
                    <ul className="mt-4 space-y-2">
                      {stocks.map((s) => {
                        const low = s.qty < s.min;
                        return (
                          <li
                            key={s.sku}
                            className="flex items-center justify-between gap-2 rounded-xl border border-[#EEF0F3] bg-[#F9FAFB] px-3 py-2 text-xs"
                          >
                            <div className="min-w-0">
                              <p className="truncate font-semibold text-[#16171A]">{s.sku}</p>
                              <p
                                className={`mt-0.5 flex items-center gap-1 text-[11px] tabular-nums ${
                                  low ? 'font-semibold text-[#D97706]' : 'text-[#7A808A]'
                                }`}
                              >
                                {low && <AlertTriangle className="size-3 shrink-0" aria-hidden="true" />}
                                {s.qty} {s.unit} (min {s.min})
                              </p>
                            </div>
                            <div className="flex shrink-0 items-center gap-1">
                              <button
                                type="button"
                                onClick={() => adjustStock(s.sku, -5)}
                                aria-label={`Kurangi stok ${s.sku}`}
                                className="grid size-7 place-items-center rounded-lg border border-[#E5E7EB] bg-white text-[#16171A] hover:bg-[#16171A] hover:text-white"
                              >
                                <Minus className="size-3" aria-hidden="true" />
                              </button>
                              <button
                                type="button"
                                onClick={() => adjustStock(s.sku, 10)}
                                aria-label={`Tambah stok ${s.sku}`}
                                className="grid size-7 place-items-center rounded-lg border border-[#E5E7EB] bg-white text-[#16171A] hover:bg-[#EF5A29] hover:border-[#EF5A29] hover:text-white"
                              >
                                <Plus className="size-3" aria-hidden="true" />
                              </button>
                            </div>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </div>

                {/* Right Column: Recent Activities Interactive Table */}
                <div
                  id="sec-antrean"
                  className="flex min-w-0 flex-col rounded-[22px] border border-[#EAEDF1] bg-white p-5 shadow-[0_2px_12px_rgba(15,23,42,0.03)] lg:col-span-8"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <h2 className="font-display text-base font-bold text-[#16171A]">Aktivitas Order Terbaru</h2>
                      <p className="mt-0.5 text-xs text-[#7A808A]">
                        Klik status transaksi di tabel untuk memajukan progres alur kerja secara langsung.
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <div className="relative">
                        <Search
                          className="pointer-events-none absolute left-3 top-1/2 size-3.5 -translate-y-1/2 text-[#8B919C]"
                          aria-hidden="true"
                        />
                        <input
                          id="portal-search"
                          type="search"
                          value={query}
                          onChange={(e) => setQuery(e.target.value)}
                          placeholder="Cari kode atau klien..."
                          className="min-h-9 w-44 rounded-full border border-[#E6E8EC] bg-[#F8F9FB] pl-8 pr-3 text-xs text-[#16171A] placeholder:text-[#9CA3AF] focus:border-[#16171A] focus:bg-white focus:outline-none sm:w-52"
                        />
                      </div>

                      <div className="inline-flex items-center gap-1 rounded-full border border-[#E6E8EC] bg-[#F8F9FB] p-1">
                        <Filter className="ml-2 size-3 text-[#7A808A]" aria-hidden="true" />
                        {(['Semua', 'Menunggu', 'Diproses', 'Selesai'] as const).map((tab) => (
                          <button
                            key={tab}
                            type="button"
                            onClick={() => setFilter(tab)}
                            className={`rounded-full px-2.5 py-1 text-[11px] font-semibold transition-base ${
                              filter === tab
                                ? 'bg-[#16171A] text-white'
                                : 'text-[#646973] hover:text-[#16171A]'
                            }`}
                          >
                            {tab}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Table */}
                  {visibleOrders.length === 0 ? (
                    <div className="mt-6 rounded-2xl border border-[#EEF0F3] bg-[#F9FAFB] p-8 text-center">
                      <p className="text-sm font-semibold text-[#16171A]">
                        Tidak ada transaksi yang cocok dengan filter ini.
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setFilter('Semua');
                          setQuery('');
                        }}
                        className="mt-3 inline-flex min-h-9 items-center rounded-full bg-[#16171A] px-4 text-xs font-semibold text-white hover:bg-[#EF5A29]"
                      >
                        Reset Filter
                      </button>
                    </div>
                  ) : (
                    <div className="mt-4 overflow-x-auto">
                      <table className="w-full min-w-[600px] border-collapse text-left text-xs">
                        <thead>
                          <tr className="rounded-xl bg-[#F6F7F9] text-[11px] font-semibold text-[#7A808A]">
                            <th className="rounded-l-xl py-3 pl-3 pr-2">
                              <span className="sr-only">Pilih</span>
                            </th>
                            <th className="py-3 pr-3">Kode Order</th>
                            <th className="py-3 pr-3">Klien & Transaksi</th>
                            <th className="py-3 pr-3">Nominal</th>
                            <th className="py-3 pr-3">Status</th>
                            <th className="rounded-r-xl py-3 pr-3">Waktu</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[#F0F2F5]">
                          {visibleOrders.map((o) => {
                            const checked = selectedCodes.includes(o.code);
                            const st = statusStyle[o.status];
                            return (
                              <tr
                                key={o.code}
                                className={`transition-base hover:bg-[#FAFBFD] ${checked ? 'bg-[#FFF9F6]' : ''}`}
                              >
                                <td className="py-3.5 pl-3 pr-2">
                                  <button
                                    type="button"
                                    onClick={() => toggleSelect(o.code)}
                                    aria-label={`Pilih ${o.code}`}
                                    className={`grid size-4 place-items-center rounded-[5px] border transition-base ${
                                      checked
                                        ? 'border-[#16171A] bg-[#16171A] text-white'
                                        : 'border-[#D1D5DB] bg-white'
                                    }`}
                                  >
                                    {checked && <Check className="size-3" strokeWidth={3} aria-hidden="true" />}
                                  </button>
                                </td>
                                <td className="py-3.5 pr-3 font-mono font-semibold text-[#16171A]">
                                  {o.code}
                                </td>
                                <td className="py-3.5 pr-3">
                                  <div className="flex items-center gap-2.5">
                                    <span className="grid size-7 shrink-0 place-items-center rounded-lg bg-[#F3F4F6] text-[#16171A]">
                                      <ShoppingBag className="size-3.5" strokeWidth={1.75} aria-hidden="true" />
                                    </span>
                                    <div className="min-w-0">
                                      <p className="truncate font-semibold text-[#16171A]">{o.client}</p>
                                      <p className="truncate text-[11px] text-[#7A808A]">
                                        {o.item} · {o.channel}
                                      </p>
                                    </div>
                                  </div>
                                </td>
                                <td className="py-3.5 pr-3 font-bold text-[#16171A] tabular-nums">
                                  Rp{o.amount.toLocaleString('id-ID')}
                                </td>
                                <td className="py-3.5 pr-3">
                                  <button
                                    type="button"
                                    onClick={() => cycleStatus(o.code)}
                                    title="Klik untuk ubah status"
                                    className={`inline-flex items-center gap-1.5 rounded-full border border-[#ECEEF2] bg-white px-2.5 py-1 font-semibold transition-base hover:border-[#16171A] ${st.text}`}
                                  >
                                    <span className={`size-1.5 rounded-full ${st.dot}`} />
                                    {o.status}
                                    <RefreshCw className="size-2.5 opacity-60" aria-hidden="true" />
                                  </button>
                                </td>
                                <td className="py-3.5 pr-3 text-[#7A808A] tabular-nums">{o.date}</td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  )}

                  {/* Footer summary strip inside table card */}
                  <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-[#F0F2F5] pt-4 text-xs text-[#7A808A]">
                    <p>
                      Menampilkan <span className="font-semibold text-[#16171A]">{visibleOrders.length}</span> dari{' '}
                      <span className="font-semibold text-[#16171A]">{orders.length}</span> transaksi ·{' '}
                      {selectedCodes.length} dipilih
                    </p>
                    <p className="font-medium text-[#525866]">
                      AgaOps Portal · Konsep Custom Web Application oleh Web by Aga
                    </p>
                  </div>
                </div>
              </section>
            </main>
          </div>
        </div>
      </div>

      {/* Modal Input Transaksi Baru */}
      {showOrderModal && (
        <div
          onClick={() => setShowOrderModal(false)}
          className="fixed inset-0 z-50 grid place-items-center bg-black/50 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-label="Input Transaksi Baru"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md rounded-3xl border border-[#EAEDF1] bg-white p-6 shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setShowOrderModal(false)}
              aria-label="Tutup form"
              className="absolute right-4 top-4 grid size-9 place-items-center rounded-full border border-[#E6E8EC] text-[#525866] hover:bg-[#F3F4F6]"
            >
              <X className="size-4" aria-hidden="true" />
            </button>

            <h2 className="font-display text-lg font-bold text-[#16171A]">Input Transaksi Baru</h2>
            <p className="mt-1 text-xs text-[#7A808A]">
              Transaksi baru langsung masuk ke tabel aktivitas dan memperbarui total omzet serta progress target.
            </p>

            <form onSubmit={addOrder} noValidate className="mt-5 space-y-3.5">
              <div>
                <label htmlFor="ops-client" className="block text-xs font-semibold text-[#16171A]">
                  Nama Klien / Outlet
                </label>
                <input
                  id="ops-client"
                  type="text"
                  required
                  value={client}
                  onChange={(e) => setClient(e.target.value)}
                  placeholder="Contoh: Kopi Senja Bandung"
                  className="mt-1 min-h-10 w-full rounded-xl border border-[#E2E5EA] bg-[#F9FAFB] px-3.5 text-sm text-[#16171A] focus:border-[#16171A] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="ops-item" className="block text-xs font-semibold text-[#16171A]">
                  Item & Jumlah
                </label>
                <input
                  id="ops-item"
                  type="text"
                  required
                  value={item}
                  onChange={(e) => setItem(e.target.value)}
                  placeholder="Contoh: Sirup Gula Aren 20 liter"
                  className="mt-1 min-h-10 w-full rounded-xl border border-[#E2E5EA] bg-[#F9FAFB] px-3.5 text-sm text-[#16171A] focus:border-[#16171A] focus:bg-white focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="ops-channel" className="block text-xs font-semibold text-[#16171A]">
                    Cabang
                  </label>
                  <select
                    id="ops-channel"
                    value={channel}
                    onChange={(e) => setChannel(e.target.value)}
                    className="mt-1 min-h-10 w-full rounded-xl border border-[#E2E5EA] bg-[#F9FAFB] px-3 text-sm text-[#16171A]"
                  >
                    <option value="Gudang Pusat">Gudang Pusat</option>
                    <option value="Cabang Timur">Cabang Timur</option>
                    <option value="B2B Hotel">B2B Hotel</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="ops-amount" className="block text-xs font-semibold text-[#16171A]">
                    Nominal (Rp)
                  </label>
                  <input
                    id="ops-amount"
                    type="number"
                    min={50000}
                    step={50000}
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    className="mt-1 min-h-10 w-full rounded-xl border border-[#E2E5EA] bg-[#F9FAFB] px-3.5 text-sm text-[#16171A] tabular-nums"
                  />
                </div>
              </div>

              {formError && (
                <p role="alert" className="rounded-xl bg-[#FEECEC] px-3 py-2 text-xs font-medium text-[#B91C1C]">
                  {formError}
                </p>
              )}

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowOrderModal(false)}
                  className="inline-flex min-h-10 items-center rounded-full border border-[#E2E5EA] px-4 text-xs font-semibold text-[#525866] hover:bg-[#F3F4F6]"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="inline-flex min-h-10 items-center rounded-full bg-[#EF5A29] px-5 text-xs font-bold text-white hover:bg-[#D94A1C]"
                >
                  Simpan Transaksi
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
