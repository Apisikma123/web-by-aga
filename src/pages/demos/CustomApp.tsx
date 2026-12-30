import { Warning, ArrowDownLeft, ArrowUpRight, ChartBar, Bell, Cube, Check, CreditCard, DownloadSimple, FileText, Funnel, Question, SquaresFour, Minus, Package, Plus, ArrowsClockwise, ArrowCounterClockwise, MagnifyingGlass, Gear, ShoppingBag, Trash, Truck, Users, Wallet, X } from '@phosphor-icons/react';
import { useEffect, useState, type FormEvent } from 'react';
import { DemoBar } from '../../components/ui/DemoBar';
import { DemoProofSection, DemoTopCallStrip } from '../../components/ui/DemoConversionKit';
import { demoConversion } from '../../data/demoConversion';
import { WhatsAppLink } from '../../components/ui/WhatsAppLink';

type OrderStatus = 'Menunggu' | 'Diproses' | 'Selesai';
type NavTab = 'Ringkasan' | 'Antrean' | 'Stok' | 'Cabang' | 'Laporan';
type BalanceView = 'Semua' | 'Selesai' | 'Aktif';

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

interface BranchMeta {
  readonly name: string;
  readonly code: string;
  readonly target: number;
  readonly active: boolean;
}

interface MonthBar {
  readonly month: string;
  readonly cost: number;
  readonly revenue: number;
}

const STORAGE_KEY = 'agaops_portal_state_v1';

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

const initialBranches: readonly BranchMeta[] = [
  { name: 'Gudang Pusat', code: 'PST', target: 5000000, active: true },
  { name: 'Cabang Timur', code: 'TMR', target: 4000000, active: true },
  { name: 'B2B Hotel', code: 'B2B', target: 3000000, active: true },
];

const baseMonthlyChart: readonly MonthBar[] = [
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
  const [branches, setBranches] = useState<BranchMeta[]>([...initialBranches]);
  const [monthlyTarget, setMonthlyTarget] = useState<number>(12000000);
  const [ownerName, setOwnerName] = useState<string>('Aga Putra');
  const [balanceView, setBalanceView] = useState<BalanceView>('Semua');
  const [branchFilter, setBranchFilter] = useState<string>('Semua');

  const [selectedCodes, setSelectedCodes] = useState<string[]>([]);
  const [filter, setFilter] = useState<'Semua' | OrderStatus>('Semua');
  const [query, setQuery] = useState('');
  const [selectedMonth, setSelectedMonth] = useState<string>('Des');
  const [showOrderModal, setShowOrderModal] = useState(false);
  const [showSettingsModal, setShowSettingsModal] = useState(false);
  const [showNotifPanel, setShowNotifPanel] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [hydrated, setHydrated] = useState(false);

  // Order form state
  const [client, setClient] = useState('');
  const [item, setItem] = useState('');
  const [channel, setChannel] = useState('Gudang Pusat');
  const [amount, setAmount] = useState('950000');
  const [formError, setFormError] = useState('');

  // New SKU form state
  const [newSku, setNewSku] = useState('');
  const [newUnit, setNewUnit] = useState('pcs');
  const [newQty, setNewQty] = useState('25');
  const [newMin, setNewMin] = useState('20');

  useEffect(() => {
    document.title = 'AgaOps Portal | Demo Aplikasi Web Custom | Web by Aga';
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as {
          orders?: OrderRecord[];
          stocks?: StockItem[];
          branches?: BranchMeta[];
          monthlyTarget?: number;
          ownerName?: string;
        };
        if (Array.isArray(parsed.orders) && parsed.orders.length > 0) setOrders(parsed.orders);
        if (Array.isArray(parsed.stocks) && parsed.stocks.length > 0) setStocks(parsed.stocks);
        if (Array.isArray(parsed.branches) && parsed.branches.length > 0) setBranches(parsed.branches);
        if (typeof parsed.monthlyTarget === 'number' && parsed.monthlyTarget >= 1000000) {
          setMonthlyTarget(parsed.monthlyTarget);
        }
        if (typeof parsed.ownerName === 'string' && parsed.ownerName.trim()) setOwnerName(parsed.ownerName);
      }
    } catch {
      // Ignore storage errors in private browsing
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ orders, stocks, branches, monthlyTarget, ownerName })
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [hydrated, orders, stocks, branches, monthlyTarget, ownerName]);

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 2600);
    return () => window.clearTimeout(t);
  }, [toast]);

  const notify = (msg: string) => setToast(msg);

  const scopedOrders =
    branchFilter === 'Semua' ? orders : orders.filter((o) => o.channel === branchFilter);

  const q = query.trim().toLowerCase();
  const visibleOrders = scopedOrders.filter(
    (o) =>
      (filter === 'Semua' || o.status === filter) &&
      (!q || `${o.code} ${o.client} ${o.item} ${o.channel}`.toLowerCase().includes(q))
  );

  const totalOrderValue = scopedOrders.reduce((sum, o) => sum + o.amount, 0);
  const completedValue = scopedOrders.filter((o) => o.status === 'Selesai').reduce((sum, o) => sum + o.amount, 0);
  const inProgressValue = scopedOrders.filter((o) => o.status === 'Diproses').reduce((sum, o) => sum + o.amount, 0);
  const pendingValue = scopedOrders.filter((o) => o.status === 'Menunggu').reduce((sum, o) => sum + o.amount, 0);
  const lowStocks = stocks.filter((s) => s.qty < s.min);
  const pendingOrders = orders.filter((o) => o.status === 'Menunggu');
  const targetPercent = Math.min(100, Math.round((totalOrderValue / Math.max(1, monthlyTarget)) * 100));

  const displayedBalance =
    balanceView === 'Selesai'
      ? completedValue
      : balanceView === 'Aktif'
        ? pendingValue + inProgressValue
        : totalOrderValue;

  const liveMonthlyChart: readonly MonthBar[] = baseMonthlyChart.map((m) =>
    m.month === 'Des'
      ? {
          month: 'Des',
          revenue: Math.max(20, Math.round(totalOrderValue / 250000) + 8),
          cost: Math.max(10, Math.round((totalOrderValue * 0.48) / 250000) + 4),
        }
      : m
  );

  const activeMonthObj: MonthBar =
    liveMonthlyChart.find((m) => m.month === selectedMonth) ?? { month: 'Des', cost: 18, revenue: 38 };

  const cycleStatus = (code: string) => {
    setOrders((prev) =>
      prev.map((o) => {
        if (o.code !== code) return o;
        const next = nextStatus[o.status];
        notify(`${code} diubah ke ${next}`);
        return { ...o, status: next };
      })
    );
  };

  const toggleSelect = (code: string) => {
    setSelectedCodes((prev) => (prev.includes(code) ? prev.filter((c) => c !== code) : [...prev, code]));
  };

  const allVisibleSelected =
    visibleOrders.length > 0 && visibleOrders.every((o) => selectedCodes.includes(o.code));

  const toggleSelectAll = () => {
    if (allVisibleSelected) {
      setSelectedCodes((prev) => prev.filter((c) => !visibleOrders.some((o) => o.code === c)));
    } else {
      setSelectedCodes((prev) => Array.from(new Set([...prev, ...visibleOrders.map((o) => o.code)])));
    }
  };

  const bulkSetStatus = (status: OrderStatus) => {
    const count = selectedCodes.length;
    if (!count) return;
    setOrders((prev) => prev.map((o) => (selectedCodes.includes(o.code) ? { ...o, status } : o)));
    setSelectedCodes([]);
    notify(`${count} transaksi ditandai ${status}`);
  };

  const bulkDelete = () => {
    const count = selectedCodes.length;
    if (!count) return;
    setOrders((prev) => prev.filter((o) => !selectedCodes.includes(o.code)));
    setSelectedCodes([]);
    notify(`${count} transaksi dihapus dari antrean`);
  };

  const adjustStock = (sku: string, delta: number) => {
    setStocks((prev) =>
      prev.map((s) => (s.sku === sku ? { ...s, qty: Math.max(0, s.qty + delta) } : s))
    );
  };

  const restockFull = (sku: string) => {
    setStocks((prev) =>
      prev.map((s) => (s.sku === sku ? { ...s, qty: Math.max(s.qty, s.min + 25) } : s))
    );
    notify(`Stok ${sku} diisi ulang`);
  };

  const addStockItem = (e: FormEvent) => {
    e.preventDefault();
    if (newSku.trim().length < 2) return;
    const qtyNum = Math.max(0, Number(newQty) || 10);
    const minNum = Math.max(1, Number(newMin) || 10);
    setStocks((prev) => [
      { sku: newSku.trim(), unit: newUnit.trim() || 'pcs', qty: qtyNum, min: minNum },
      ...prev,
    ]);
    notify(`SKU "${newSku.trim()}" ditambahkan`);
    setNewSku('');
    setNewQty('25');
    setNewMin('20');
  };

  const toggleBranchActive = (code: string) => {
    setBranches((prev) =>
      prev.map((b) => (b.code === code ? { ...b, active: !b.active } : b))
    );
    notify(`Status operasional cabang ${code} diperbarui`);
  };

  const addOrder = (e: FormEvent) => {
    e.preventDefault();
    if (client.trim().length < 2 || item.trim().length < 2) {
      setFormError('Isi nama klien dan item transaksi minimal 2 huruf.');
      return;
    }
    setFormError('');
    const numericAmount = Math.max(50000, Number(amount.replace(/\D/g, '')) || 500000);
    const maxNum = orders.reduce((acc, o) => {
      const n = Number(o.code.replace(/\D/g, '')) || 2400;
      return Math.max(acc, n);
    }, 2400);
    const nextCode = `ORD-${maxNum + 1}`;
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
    notify(`Order ${nextCode} berhasil ditambahkan`);
    setClient('');
    setItem('');
    setAmount('950000');
    setShowOrderModal(false);
  };

  const exportCsv = () => {
    const header = ['Kode Order', 'Klien', 'Item', 'Cabang', 'Nominal (Rp)', 'Status', 'Waktu'];
    const lines = [
      header.join(','),
      ...orders.map((o) =>
        [o.code, o.client, o.item, o.channel, String(o.amount), o.status, o.date]
          .map((v) => `"${v.replace(/"/g, '""')}"`)
          .join(',')
      ),
    ];
    const blob = new Blob([lines.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'laporan-agaops-portal.csv';
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    notify('File laporan-agaops-portal.csv berhasil diunduh');
  };

  const resetDemoData = () => {
    setOrders([...initialOrders]);
    setStocks([...initialStock]);
    setBranches([...initialBranches]);
    setMonthlyTarget(12000000);
    setOwnerName('Aga Putra');
    setBranchFilter('Semua');
    setFilter('Semua');
    setQuery('');
    setSelectedCodes([]);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
    setShowSettingsModal(false);
    notify('Seluruh data simulasi direset ke awal');
  };

  const waReportMessage = [
    'Halo Web by Aga, saya baru mencoba demo AgaOps Portal dan tertarik membuat Aplikasi Web Custom serupa.',
    `Simulasi omzet tercatat: Rp${totalOrderValue.toLocaleString('id-ID')} (${orders.length} transaksi, ${lowStocks.length} stok menipis).`,
  ].join('\n');

  const railItems = [
    { tab: 'Ringkasan' as const, icon: SquaresFour, label: 'Ringkasan' },
    { tab: 'Antrean' as const, icon: ShoppingBag, label: 'Antrean Order' },
    { tab: 'Stok' as const, icon: Package, label: 'Mutasi Stok' },
    { tab: 'Cabang' as const, icon: Users, label: 'Outlet & Cabang' },
    { tab: 'Laporan' as const, icon: ChartBar, label: 'Laporan' },
  ];

  const firstName = ownerName.trim().split(' ')[0] || 'Aga';
  const initials = ownerName
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? '')
    .join('');

  const renderOrdersTable = (compact = false) => (
    <div className="flex min-w-0 flex-col rounded-[22px] border border-[#EAEDF1] bg-white p-5 shadow-[0_2px_12px_rgba(15,23,42,0.03)]">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-base font-bold text-[#16171A]">
            {compact ? 'Aktivitas Order Terbaru' : 'Manajemen Antrean Order'}
          </h2>
          <p className="mt-0.5 text-xs text-[#7A808A]">
            Klik status transaksi untuk ubah progres, atau centang baris untuk aksi massal.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="relative">
            <MagnifyingGlass
              className="pointer-events-none absolute left-3 top-1/2 size-3.5 -translate-y-1/2 text-[#8B919C]"
              aria-hidden="true"
            />
            <input
              id="portal-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari kode atau klien..."
              className="min-h-9 w-full rounded-full border border-[#E6E8EC] bg-[#F8F9FB] pl-8 pr-3 text-xs text-[#16171A] placeholder:text-[#9CA3AF] focus:border-[#16171A] focus:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16171A]/30 sm:w-52"
            />
          </div>

          <div className="inline-flex max-w-full flex-wrap items-center gap-1 rounded-2xl border border-[#E6E8EC] bg-[#F8F9FB] p-1 sm:rounded-full">
            <Funnel className="ml-2 size-3 text-[#7A808A]" aria-hidden="true" />
            {(['Semua', 'Menunggu', 'Diproses', 'Selesai'] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setFilter(tab)}
                className={`rounded-full px-2.5 py-1 text-[11px] font-semibold transition-base ${
                  filter === tab ? 'bg-[#16171A] text-white' : 'text-[#646973] hover:text-[#16171A]'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Active Branch Filter Chip */}
      {branchFilter !== 'Semua' && (
        <div className="mt-3 flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF1EC] px-3 py-1 text-xs font-semibold text-[#C2410C]">
            Filter Cabang: {branchFilter}
            <button
              type="button"
              onClick={() => setBranchFilter('Semua')}
              aria-label="Hapus filter cabang"
              className="rounded-full p-0.5 hover:bg-[#FED7AA]"
            >
              <X className="size-3" aria-hidden="true" />
            </button>
          </span>
        </div>
      )}

      {/* Bulk Action Bar */}
      {selectedCodes.length > 0 && (
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-[#16171A] px-4 py-2.5 text-xs text-white">
          <span className="font-semibold">{selectedCodes.length} transaksi dipilih</span>
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => bulkSetStatus('Diproses')}
              className="rounded-full bg-white/15 px-3 py-1 font-semibold hover:bg-white/25"
            >
              Tandai Diproses
            </button>
            <button
              type="button"
              onClick={() => bulkSetStatus('Selesai')}
              className="rounded-full bg-[#16A34A] px-3 py-1 font-semibold hover:bg-[#15803D]"
            >
              Tandai Selesai
            </button>
            <button
              type="button"
              onClick={bulkDelete}
              className="inline-flex items-center gap-1 rounded-full bg-[#EF4444] px-3 py-1 font-semibold hover:bg-[#DC2626]"
            >
              <Trash className="size-3" aria-hidden="true" />
              Hapus
            </button>
            <button
              type="button"
              onClick={() => setSelectedCodes([])}
              className="rounded-full px-2 py-1 text-white/70 hover:text-white"
            >
              Batal
            </button>
          </div>
        </div>
      )}

      {visibleOrders.length === 0 ? (
        <div className="mt-6 rounded-2xl border border-[#EEF0F3] bg-[#F9FAFB] p-8 text-center">
          <p className="text-sm font-semibold text-[#16171A]">
            Tidak ada transaksi yang cocok dengan filter ini.
          </p>
          <button
            type="button"
            onClick={() => {
              setFilter('Semua');
              setBranchFilter('Semua');
              setQuery('');
            }}
            className="mt-3 inline-flex min-h-9 items-center rounded-full bg-[#16171A] px-4 text-xs font-semibold text-white hover:bg-[#EF5A29]"
          >
            Reset Semua Filter
          </button>
        </div>
      ) : (
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[600px] border-collapse text-left text-xs">
            <thead>
              <tr className="rounded-xl bg-[#F6F7F9] text-[11px] font-semibold text-[#7A808A]">
                <th className="rounded-l-xl py-3 pl-3 pr-2">
                  <button
                    type="button"
                    onClick={toggleSelectAll}
                    aria-label="Pilih semua transaksi"
                    className={`grid size-4 place-items-center rounded-[5px] border transition-base ${
                      allVisibleSelected
                        ? 'border-[#16171A] bg-[#16171A] text-white'
                        : 'border-[#D1D5DB] bg-white'
                    }`}
                  >
                    {allVisibleSelected && <Check className="size-3" weight="bold" aria-hidden="true" />}
                  </button>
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
                        {checked && <Check className="size-3" weight="bold" aria-hidden="true" />}
                      </button>
                    </td>
                    <td className="py-3.5 pr-3 font-mono font-semibold text-[#16171A]">{o.code}</td>
                    <td className="py-3.5 pr-3">
                      <div className="flex items-center gap-2.5">
                        <span className="grid size-7 shrink-0 place-items-center rounded-lg bg-[#F3F4F6] text-[#16171A]">
                          <ShoppingBag className="size-3.5" weight="bold" aria-hidden="true" />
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
                        <ArrowsClockwise className="size-2.5 opacity-60" aria-hidden="true" />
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

      <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-[#F0F2F5] pt-4 text-xs text-[#7A808A]">
        <p>
          Menampilkan <span className="font-semibold text-[#16171A]">{visibleOrders.length}</span> dari{' '}
          <span className="font-semibold text-[#16171A]">{orders.length}</span> transaksi
        </p>
        <button
          type="button"
          onClick={exportCsv}
          className="inline-flex items-center gap-1.5 font-semibold text-[#16171A] hover:text-[#EF5A29]"
        >
          <DownloadSimple className="size-3.5" aria-hidden="true" />
          Unduh CSV
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-[100dvh] overflow-x-clip bg-[#ECEEF1] font-sans text-[#16171A]">
      <DemoBar title="AgaOps Portal (Aplikasi Web Custom)" />
      <DemoTopCallStrip config={demoConversion['custom-app']} />

      {/* Live Feedback Toast */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-full bg-[#16171A] px-4 py-2.5 text-xs font-semibold text-white shadow-xl"
        >
          <span className="size-2 rounded-full bg-[#EF5A29]" />
          {toast}
        </div>
      )}

      {/* Outer Full-Width Desktop Application Shell */}
      <div className="mx-auto flex min-h-[calc(100dvh-3rem)] w-full max-w-[1600px] flex-col px-3 py-4 sm:px-6 sm:py-5">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#EF5A29]/30 bg-white px-4 py-2.5 text-xs font-bold text-[#16171A] shadow-xs">
          <span>Concept Dashboard · Sample Data · Not Actual Client Results</span>
          <span className="font-normal text-[#465B62]">
            Angka omzet, cabang, &amp; target di bawah adalah data simulasi lokal.
          </span>
        </div>
        <div className="flex-1 rounded-[24px] border border-white/80 bg-[#F5F6F8] p-4 shadow-[0_24px_60px_-30px_rgba(15,23,42,0.18)] sm:p-6">
          {/* Top Navigation Bar */}
          <header className="relative flex flex-wrap items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => {
                setActiveTab('Ringkasan');
                setBranchFilter('Semua');
              }}
              className="flex items-center gap-2.5"
            >
              <div className="grid size-9 place-items-center rounded-full bg-[#EF5A29] text-white shadow-sm">
                <ArrowUpRight className="size-4" weight="bold" aria-hidden="true" />
              </div>
              <span className="font-display text-lg font-bold tracking-tight text-[#16171A]">AgaOps</span>
            </button>

            {/* Center Floating Pill Nav */}
            <nav
              aria-label="Navigasi Portal"
              className="order-3 flex w-full flex-wrap items-center justify-center gap-1 rounded-2xl border border-[#E8EAEE] bg-white p-1.5 shadow-[0_2px_10px_rgba(0,0,0,0.03)] sm:rounded-full lg:order-2 lg:w-auto lg:flex-nowrap"
            >
              {navTabs.map((tab) => {
                const active = activeTab === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setActiveTab(tab)}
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
              <div className="flex items-center gap-1 rounded-full border border-[#E8EAEE] bg-white p-1">
                <button
                  type="button"
                  onClick={() => {
                    if (activeTab !== 'Ringkasan' && activeTab !== 'Antrean') setActiveTab('Antrean');
                    window.setTimeout(() => document.getElementById('portal-search')?.focus(), 50);
                  }}
                  aria-label="Cari transaksi"
                  className="grid size-8 place-items-center rounded-full text-[#4B5563] transition-base hover:bg-[#F3F4F6]"
                >
                  <MagnifyingGlass className="size-4" weight="bold" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => setShowNotifPanel((v) => !v)}
                  aria-label="Notifikasi operasional"
                  className="relative grid size-8 place-items-center rounded-full text-[#4B5563] transition-base hover:bg-[#F3F4F6]"
                >
                  <Bell className="size-4" weight="bold" aria-hidden="true" />
                  {(lowStocks.length > 0 || pendingOrders.length > 0) && (
                    <span className="absolute right-1.5 top-1.5 size-2 rounded-full bg-[#EF5A29]" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => setShowSettingsModal(true)}
                  aria-label="Pengaturan portal"
                  className="grid size-8 place-items-center rounded-full text-[#4B5563] transition-base hover:bg-[#F3F4F6]"
                >
                  <Gear className="size-4" weight="bold" aria-hidden="true" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => setShowSettingsModal(true)}
                className="flex items-center gap-2.5 rounded-full border border-[#E8EAEE] bg-white py-1 pl-1.5 pr-3.5 text-left shadow-[0_2px_10px_rgba(0,0,0,0.03)] transition-base hover:border-[#16171A]"
              >
                <div className="grid size-8 place-items-center rounded-full bg-[#16171A] text-xs font-bold text-white">
                  {initials || 'AP'}
                </div>
                <div className="hidden sm:block">
                  <p className="text-xs font-bold leading-tight text-[#16171A]">{ownerName}</p>
                  <p className="text-[11px] leading-tight text-[#7A808A]">ops@webbyaga.id</p>
                </div>
              </button>
            </div>

            {/* Live Notification Popover */}
            {showNotifPanel && (
              <div className="absolute right-0 top-14 z-40 w-80 rounded-2xl border border-[#E6E8EC] bg-white p-4 shadow-2xl">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-bold text-[#16171A]">Notifikasi Live</p>
                  <button
                    type="button"
                    onClick={() => setShowNotifPanel(false)}
                    aria-label="Tutup notifikasi"
                    className="rounded-full p-1 text-[#7A808A] hover:bg-[#F3F4F6]"
                  >
                    <X className="size-3.5" aria-hidden="true" />
                  </button>
                </div>

                <div className="mt-3 space-y-2 text-xs">
                  {lowStocks.length > 0 && (
                    <div className="rounded-xl bg-[#FEF3C7] p-3 text-[#92400E]">
                      <p className="font-bold">{lowStocks.length} SKU stok di bawah batas minimum</p>
                      <p className="mt-0.5 text-[11px]">{lowStocks.map((s) => s.sku).join(', ')}</p>
                      <button
                        type="button"
                        onClick={() => {
                          setActiveTab('Stok');
                          setShowNotifPanel(false);
                        }}
                        className="mt-2 font-bold underline"
                      >
                        Kelola Stok Sekarang
                      </button>
                    </div>
                  )}

                  {pendingOrders.length > 0 && (
                    <div className="rounded-xl bg-[#FFF1EC] p-3 text-[#9A3412]">
                      <p className="font-bold">{pendingOrders.length} order menunggu diproses</p>
                      <p className="mt-0.5 text-[11px]">
                        Total {formatCompactRp(pendingOrders.reduce((s, o) => s + o.amount, 0))}
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setActiveTab('Antrean');
                          setFilter('Menunggu');
                          setShowNotifPanel(false);
                        }}
                        className="mt-2 font-bold underline"
                      >
                        Buka Antrean Menunggu
                      </button>
                    </div>
                  )}

                  {lowStocks.length === 0 && pendingOrders.length === 0 && (
                    <p className="rounded-xl bg-[#E8F8EE] p-3 font-medium text-[#15803D]">
                      Semua stok aman dan tidak ada antrean tertunda.
                    </p>
                  )}
                </div>
              </div>
            )}
          </header>

          {/* Body Grid: Slim Left Icon Rail + Main Content */}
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
                      onClick={() => setActiveTab(entry.tab)}
                      className={`grid size-10 place-items-center rounded-full transition-base ${
                        active
                          ? 'bg-[#16171A] text-white shadow-sm'
                          : 'text-[#6B7280] hover:bg-[#F3F4F6] hover:text-[#16171A]'
                      }`}
                    >
                      <Icon className="size-[18px]" weight="bold" aria-hidden="true" />
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-col items-center gap-2 rounded-full border border-[#E8EAEE] bg-white p-1.5 shadow-[0_2px_12px_rgba(0,0,0,0.03)]">
                <button
                  type="button"
                  title="Pengaturan Portal"
                  aria-label="Pengaturan Portal"
                  onClick={() => setShowSettingsModal(true)}
                  className="grid size-10 place-items-center rounded-full text-[#6B7280] transition-base hover:bg-[#F3F4F6] hover:text-[#16171A]"
                >
                  <Gear className="size-[18px]" weight="bold" aria-hidden="true" />
                </button>
                <WhatsAppLink
                  previewOnEmpty
                  message={waReportMessage}
                  className="grid size-10 place-items-center rounded-full text-[#EF5A29] transition-base hover:bg-[#FFF1EC]"
                >
                  <Question className="size-[18px]" weight="bold" aria-hidden="true" />
                </WhatsAppLink>
              </div>
            </aside>

            {/* Main Workspace */}
            <main className="min-w-0 flex-1 space-y-5">
              {/* Greeting Row */}
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <h1 className="font-display text-2xl font-bold tracking-[-0.025em] text-[#16171A] sm:text-[32px]">
                    Halo {firstName}, rekap order &amp; stok masih tercecer? Rapikan di sini.
                  </h1>
                  <p className="mt-1 text-sm text-[#7A808A]">
                    Pantau omzet harian, progres antrean order, dan mutasi stok dalam satu panel operasional.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setShowOrderModal(true)}
                    className="inline-flex min-h-12 items-center gap-1.5 rounded-full border border-[#E2E5EA] bg-white px-5 text-sm font-semibold text-[#16171A] transition-base hover:border-[#16171A]"
                  >
                    <Plus className="size-4" aria-hidden="true" />
                    Order Baru
                  </button>
                  <WhatsAppLink
                    previewOnEmpty
                    message={waReportMessage}
                    className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[#16171A] px-5 text-sm font-semibold text-white transition-base hover:bg-[#EF5A29]"
                  >
                    Buat Sistem Seperti Ini
                    <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  </WhatsAppLink>
                </div>
              </div>

              {/* VIEW 1: RINGKASAN (Exact Reference Bento) */}
              {activeTab === 'Ringkasan' && (
                <>
                  <section className="grid gap-5 lg:grid-cols-12">
                    {/* Col 1: Total Order Balance + Quick Actions + Interactive Branch Wallets */}
                    <div className="flex min-w-0 flex-col justify-between rounded-[22px] border border-[#EAEDF1] bg-white p-5 shadow-[0_2px_12px_rgba(15,23,42,0.03)] lg:col-span-4">
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <p className="text-xs font-medium text-[#7A808A]">
                            Total Nilai Order ({balanceView})
                          </p>
                          <button
                            type="button"
                            onClick={() =>
                              setBalanceView((v) =>
                                v === 'Semua' ? 'Selesai' : v === 'Selesai' ? 'Aktif' : 'Semua'
                              )
                            }
                            title="Klik untuk ganti cakupan saldo"
                            className="inline-flex items-center gap-1.5 rounded-full border border-[#E8EAEE] bg-[#F8F9FB] px-2.5 py-1 text-[11px] font-semibold text-[#16171A] transition-base hover:border-[#16171A]"
                          >
                            <span className="size-2 rounded-full bg-[#EF5A29]" />
                            {balanceView}
                          </button>
                        </div>

                        <p className="font-display mt-2 text-3xl font-bold tracking-tight text-[#16171A] tabular-nums">
                          Rp{displayedBalance.toLocaleString('id-ID')}
                        </p>
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#7A808A]">
                          <span className="inline-flex items-center rounded-full bg-[#E8F8EE] px-2 py-0.5 text-[11px] font-semibold text-[#15803D]">
                            {scopedOrders.length} transaksi
                          </span>
                          {branchFilter === 'Semua' ? 'seluruh cabang' : branchFilter}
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

                      {/* Clickable Branch Mini-Cards */}
                      <div className="mt-5 border-t border-[#F0F2F5] pt-4">
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-semibold text-[#16171A]">Cabang (klik filter)</span>
                          {branchFilter !== 'Semua' ? (
                            <button
                              type="button"
                              onClick={() => setBranchFilter('Semua')}
                              className="font-semibold text-[#EF5A29] hover:underline"
                            >
                              Tampilkan Semua
                            </button>
                          ) : (
                            <span className="text-[#7A808A]">
                              {branches.filter((b) => b.active).length} unit aktif
                            </span>
                          )}
                        </div>
                        <div className="mt-3 grid grid-cols-3 gap-2">
                          {branches.map((b) => {
                            const branchTotal = orders
                              .filter((o) => o.channel === b.name)
                              .reduce((s, o) => s + o.amount, 0);
                            const isSelected = branchFilter === b.name;
                            return (
                              <button
                                key={b.code}
                                type="button"
                                onClick={() => setBranchFilter((prev) => (prev === b.name ? 'Semua' : b.name))}
                                className={`rounded-2xl border p-2.5 text-left transition-base ${
                                  isSelected
                                    ? 'border-[#EF5A29] bg-[#FFF5F1]'
                                    : 'border-[#EEF0F3] bg-[#F9FAFB] hover:border-[#CBD5E1]'
                                }`}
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
                                  {formatCompactRp(branchTotal)}
                                </p>
                                <p className="mt-0.5 truncate text-[10px] text-[#8B919C]">
                                  Target {formatCompactRp(b.target)}
                                </p>
                                <p
                                  className={`mt-1.5 text-[10px] font-semibold ${
                                    b.active ? 'text-[#15803D]' : 'text-[#DC2626]'
                                  }`}
                                >
                                  {b.active ? 'Aktif' : 'Jeda'}
                                </p>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </div>

                    {/* Col 2: Interactive 2x2 KPI Bento */}
                    <div className="grid min-w-0 grid-cols-2 gap-3.5 rounded-[22px] border border-[#EAEDF1] bg-white p-4 shadow-[0_2px_12px_rgba(15,23,42,0.03)] lg:col-span-4">
                      <button
                        type="button"
                        onClick={() => setFilter((f) => (f === 'Selesai' ? 'Semua' : 'Selesai'))}
                        className="flex flex-col justify-between rounded-[18px] bg-gradient-to-br from-[#F36734] to-[#E54B1A] p-4 text-left text-white shadow-[0_12px_24px_-12px_rgba(239,90,41,0.65)] transition-base hover:brightness-105"
                      >
                        <div className="flex w-full items-center justify-between gap-2">
                          <span className="text-xs font-medium text-white/90">Omzet Selesai</span>
                          <span className="grid size-7 place-items-center rounded-full bg-white/20">
                            <Wallet className="size-3.5 text-white" weight="bold" aria-hidden="true" />
                          </span>
                        </div>
                        <div className="mt-5">
                          <p className="font-display text-2xl font-bold tracking-tight tabular-nums">
                            {formatCompactRp(completedValue)}
                          </p>
                          <p className="mt-1.5 flex items-center gap-1.5 text-[11px] text-white/90">
                            <span className="rounded-full bg-white/20 px-1.5 py-0.5 font-semibold">
                              {scopedOrders.filter((o) => o.status === 'Selesai').length} lunas
                            </span>
                            Klik filter
                          </p>
                        </div>
                      </button>

                      <button
                        type="button"
                        onClick={() => setFilter((f) => (f === 'Menunggu' ? 'Semua' : 'Menunggu'))}
                        className="flex flex-col justify-between rounded-[18px] border border-[#EEF0F3] bg-[#F8F9FB] p-4 text-left transition-base hover:border-[#16171A]"
                      >
                        <div className="flex w-full items-center justify-between gap-2">
                          <span className="text-xs font-medium text-[#525866]">Menunggu</span>
                          <span className="grid size-7 place-items-center rounded-full bg-white text-[#16171A] shadow-xs">
                            <ShoppingBag className="size-3.5" weight="bold" aria-hidden="true" />
                          </span>
                        </div>
                        <div className="mt-5">
                          <p className="font-display text-2xl font-bold tracking-tight text-[#16171A] tabular-nums">
                            {formatCompactRp(pendingValue)}
                          </p>
                          <p className="mt-1.5 flex items-center gap-1.5 text-[11px] text-[#7A808A]">
                            <span className="rounded-full bg-[#FEECEC] px-1.5 py-0.5 font-semibold text-[#DC2626]">
                              {scopedOrders.filter((o) => o.status === 'Menunggu').length} order
                            </span>
                            Antrean
                          </p>
                        </div>
                      </button>

                      <button
                        type="button"
                        onClick={() => setFilter((f) => (f === 'Diproses' ? 'Semua' : 'Diproses'))}
                        className="flex flex-col justify-between rounded-[18px] border border-[#EEF0F3] bg-[#F8F9FB] p-4 text-left transition-base hover:border-[#16171A]"
                      >
                        <div className="flex w-full items-center justify-between gap-2">
                          <span className="text-xs font-medium text-[#525866]">Diproses</span>
                          <span className="grid size-7 place-items-center rounded-full bg-white text-[#16171A] shadow-xs">
                            <Truck className="size-3.5" weight="bold" aria-hidden="true" />
                          </span>
                        </div>
                        <div className="mt-5">
                          <p className="font-display text-2xl font-bold tracking-tight text-[#16171A] tabular-nums">
                            {formatCompactRp(inProgressValue)}
                          </p>
                          <p className="mt-1.5 flex items-center gap-1.5 text-[11px] text-[#7A808A]">
                            <span className="rounded-full bg-[#E8F8EE] px-1.5 py-0.5 font-semibold text-[#15803D]">
                              {scopedOrders.filter((o) => o.status === 'Diproses').length} kirim
                            </span>
                            Berjalan
                          </p>
                        </div>
                      </button>

                      <button
                        type="button"
                        onClick={() => setActiveTab('Stok')}
                        className="flex flex-col justify-between rounded-[18px] border border-[#EEF0F3] bg-[#F8F9FB] p-4 text-left transition-base hover:border-[#16171A]"
                      >
                        <div className="flex w-full items-center justify-between gap-2">
                          <span className="text-xs font-medium text-[#525866]">Stok Menipis</span>
                          <span className="grid size-7 place-items-center rounded-full bg-white text-[#16171A] shadow-xs">
                            <Cube className="size-3.5" weight="bold" aria-hidden="true" />
                          </span>
                        </div>
                        <div className="mt-5">
                          <p className="font-display text-2xl font-bold tracking-tight text-[#16171A] tabular-nums">
                            {lowStocks.length} SKU
                          </p>
                          <p className="mt-1.5 flex items-center gap-1.5 text-[11px] text-[#7A808A]">
                            <span
                              className={`rounded-full px-1.5 py-0.5 font-semibold ${
                                lowStocks.length > 0
                                  ? 'bg-[#FEF3C7] text-[#B45309]'
                                  : 'bg-[#E8F8EE] text-[#15803D]'
                              }`}
                            >
                              {lowStocks.length > 0 ? 'Kelola' : 'Aman'}
                            </span>
                            Gudang
                          </p>
                        </div>
                      </button>
                    </div>

                    {/* Col 3: Clickable Stacked Hatched Bar Chart */}
                    <div className="flex min-w-0 flex-col justify-between rounded-[22px] border border-[#EAEDF1] bg-white p-5 shadow-[0_2px_12px_rgba(15,23,42,0.03)] lg:col-span-4">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <h2 className="font-display text-base font-bold text-[#16171A]">Omzet & Biaya</h2>
                          <p className="mt-0.5 text-xs text-[#7A808A]">
                            {activeMonthObj.month}: Omzet Rp{activeMonthObj.revenue} jt · Laba Rp
                            {activeMonthObj.revenue - activeMonthObj.cost} jt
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

                      <div className="mt-4 rounded-2xl border border-[#F0F2F5] bg-[#FAFBFD] px-3 pb-3 pt-4">
                        <div className="grid h-44 grid-cols-8 items-end gap-2">
                          {liveMonthlyChart.map((bar) => {
                            const costH = Math.min(60, Math.round((bar.cost / 55) * 100));
                            const marginH = Math.min(
                              55,
                              Math.max(14, Math.round(((bar.revenue - bar.cost) / 55) * 100))
                            );
                            const isSelected = selectedMonth === bar.month;
                            return (
                              <button
                                key={bar.month}
                                type="button"
                                onClick={() => setSelectedMonth(bar.month)}
                                onMouseEnter={() => setSelectedMonth(bar.month)}
                                className="group flex h-full flex-col items-center justify-end gap-1.5 rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EF5A29]"
                                aria-label={`${bar.month}: Omzet ${bar.revenue} juta, Biaya ${bar.cost} juta`}
                              >
                                <div className="flex w-full flex-1 flex-col items-center justify-end gap-1">
                                  <div
                                    style={{
                                      height: `${marginH}%`,
                                      backgroundImage:
                                        'repeating-linear-gradient(-45deg, #EF5A29, #EF5A29 4px, #F67D55 4px, #F67D55 7px)',
                                    }}
                                    className={`w-full max-w-[24px] rounded-md transition-all duration-200 ${
                                      isSelected ? 'scale-x-110 ring-2 ring-[#EF5A29]/30' : 'opacity-85'
                                    }`}
                                  />
                                  <div
                                    style={{ height: `${costH}%` }}
                                    className={`w-full max-w-[24px] rounded-md bg-[#18191C] transition-all duration-200 ${
                                      isSelected ? 'scale-x-110' : 'opacity-85'
                                    }`}
                                  />
                                </div>
                                <span
                                  className={`text-[10px] font-medium ${
                                    isSelected ? 'font-bold text-[#EF5A29]' : 'text-[#8B919C]'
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

                  {/* Bottom Asymmetric Bento */}
                  <section className="grid gap-5 lg:grid-cols-12">
                    <div className="min-w-0 space-y-5 lg:col-span-4">
                      {/* Clickable Monthly Target Card */}
                      <div className="rounded-[22px] border border-[#EAEDF1] bg-white p-5 shadow-[0_2px_12px_rgba(15,23,42,0.03)]">
                        <div className="flex items-center justify-between gap-2">
                          <h2 className="font-display text-sm font-bold text-[#16171A]">Target Omzet Bulanan</h2>
                          <button
                            type="button"
                            onClick={() => setShowSettingsModal(true)}
                            className="text-xs font-bold text-[#EF5A29] hover:underline tabular-nums"
                          >
                            {targetPercent}% · Ubah
                          </button>
                        </div>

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
                            Rp{monthlyTarget.toLocaleString('id-ID')}
                          </span>
                        </div>
                      </div>

                      {/* Dual Interactive Cards + Live Stock Controls */}
                      <div className="rounded-[22px] border border-[#EAEDF1] bg-white p-5 shadow-[0_2px_12px_rgba(15,23,42,0.03)]">
                        <div className="flex items-center justify-between gap-2">
                          <h2 className="font-display inline-flex items-center gap-2 text-sm font-bold text-[#16171A]">
                            <CreditCard className="size-4 text-[#6B7280]" weight="bold" aria-hidden="true" />
                            Unit & Mutasi Stok
                          </h2>
                          <button
                            type="button"
                            onClick={() => setActiveTab('Stok')}
                            className="inline-flex min-h-8 items-center gap-1 rounded-full border border-[#E6E8EC] bg-[#F8F9FB] px-3 text-[11px] font-semibold text-[#16171A] transition-base hover:bg-[#16171A] hover:text-white"
                          >
                            Semua SKU
                          </button>
                        </div>

                        <div className="mt-4 grid grid-cols-2 gap-3">
                          <button
                            type="button"
                            onClick={() => setActiveTab('Cabang')}
                            className="flex flex-col justify-between rounded-2xl bg-[#16171A] p-3.5 text-left text-white transition-base hover:bg-[#26282E]"
                          >
                            <div className="flex w-full items-center justify-between">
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
                          </button>

                          <button
                            type="button"
                            onClick={() => setActiveTab('Stok')}
                            className="flex flex-col justify-between rounded-2xl bg-gradient-to-br from-[#F36734] to-[#E54B1A] p-3.5 text-left text-white transition-base hover:brightness-105"
                          >
                            <div className="flex w-full items-center justify-between">
                              <span className="rounded-full bg-white/20 px-2 py-0.5 text-[10px] font-semibold">
                                Live
                              </span>
                              <FileText className="size-3.5 text-white/85" aria-hidden="true" />
                            </div>
                            <div className="mt-6">
                              <p className="text-[10px] text-white/75">Stok Terpantau</p>
                              <p className="mt-0.5 text-xs font-bold tabular-nums">
                                {stocks.length} SKU · {lowStocks.length} menipis
                              </p>
                            </div>
                          </button>
                        </div>

                        <ul className="mt-4 space-y-2">
                          {stocks.slice(0, 3).map((s) => {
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
                                    {low && <Warning className="size-3 shrink-0" aria-hidden="true" />}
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
                                    className="grid size-7 place-items-center rounded-lg border border-[#E5E7EB] bg-white text-[#16171A] hover:border-[#EF5A29] hover:bg-[#EF5A29] hover:text-white"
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

                    <div className="min-w-0 lg:col-span-8">{renderOrdersTable(true)}</div>
                  </section>
                </>
              )}

              {/* VIEW 2: ANTREAN ORDER PENUH */}
              {activeTab === 'Antrean' && <section>{renderOrdersTable(false)}</section>}

              {/* VIEW 3: MANAJEMEN STOK GUDANG */}
              {activeTab === 'Stok' && (
                <section className="grid gap-5 lg:grid-cols-12">
                  <div className="rounded-[22px] border border-[#EAEDF1] bg-white p-5 shadow-[0_2px_12px_rgba(15,23,42,0.03)] lg:col-span-8">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <h2 className="font-display text-base font-bold text-[#16171A]">
                          Inventaris & Mutasi Stok Real-Time
                        </h2>
                        <p className="mt-0.5 text-xs text-[#7A808A]">
                          Tambah/kurangi stok atau klik Restok Otomatis pada barang menipis.
                        </p>
                      </div>
                      <span className="rounded-full bg-[#F3F4F6] px-3 py-1 text-xs font-semibold text-[#16171A]">
                        {stocks.length} SKU tercatat · {lowStocks.length} menipis
                      </span>
                    </div>

                    <ul className="mt-4 space-y-2.5">
                      {stocks.map((s) => {
                        const low = s.qty < s.min;
                        const pct = Math.min(100, Math.round((s.qty / Math.max(1, s.min * 1.5)) * 100));
                        return (
                          <li
                            key={s.sku}
                            className="rounded-2xl border border-[#EEF0F3] bg-[#F9FAFB] p-4"
                          >
                            <div className="flex flex-wrap items-center justify-between gap-3">
                              <div>
                                <p className="text-sm font-bold text-[#16171A]">{s.sku}</p>
                                <p
                                  className={`mt-0.5 flex items-center gap-1 text-xs tabular-nums ${
                                    low ? 'font-semibold text-[#D97706]' : 'text-[#7A808A]'
                                  }`}
                                >
                                  {low && <Warning className="size-3.5" aria-hidden="true" />}
                                  Tersedia {s.qty} {s.unit} · Minimum {s.min} {s.unit}
                                </p>
                              </div>

                              <div className="flex flex-wrap items-center gap-1.5">
                                <button
                                  type="button"
                                  onClick={() => adjustStock(s.sku, -5)}
                                  className="min-h-8 rounded-full border border-[#E2E5EA] bg-white px-3 text-xs font-semibold text-[#16171A] hover:bg-[#16171A] hover:text-white"
                                >
                                  -5
                                </button>
                                <button
                                  type="button"
                                  onClick={() => adjustStock(s.sku, 5)}
                                  className="min-h-8 rounded-full border border-[#E2E5EA] bg-white px-3 text-xs font-semibold text-[#16171A] hover:bg-[#16171A] hover:text-white"
                                >
                                  +5
                                </button>
                                {low && (
                                  <button
                                    type="button"
                                    onClick={() => restockFull(s.sku)}
                                    className="min-h-8 rounded-full bg-[#EF5A29] px-3.5 text-xs font-bold text-white hover:bg-[#D94A1C]"
                                  >
                                    Restok Penuh
                                  </button>
                                )}
                              </div>
                            </div>
                            <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-[#E5E7EB]">
                              <div
                                style={{ width: `${pct}%` }}
                                className={`h-full rounded-full transition-all duration-300 ${
                                  low ? 'bg-[#EF5A29]' : 'bg-[#16171A]'
                                }`}
                              />
                            </div>
                          </li>
                        );
                      })}
                    </ul>
                  </div>

                  {/* Form Tambah SKU Baru */}
                  <form
                    onSubmit={addStockItem}
                    className="rounded-[22px] border border-[#EAEDF1] bg-white p-5 shadow-[0_2px_12px_rgba(15,23,42,0.03)] lg:col-span-4"
                  >
                    <h2 className="font-display text-base font-bold text-[#16171A]">Tambah SKU Baru</h2>
                    <p className="mt-0.5 text-xs text-[#7A808A]">
                      Catat bahan baku atau kemasan baru langsung ke gudang.
                    </p>
                    <div className="mt-4 space-y-3">
                      <div>
                        <label htmlFor="sku-name" className="block text-xs font-semibold text-[#16171A]">
                          Nama Barang / SKU
                        </label>
                        <input
                          id="sku-name"
                          type="text"
                          required
                          value={newSku}
                          onChange={(e) => setNewSku(e.target.value)}
                          placeholder="Contoh: Cup PET 16 oz"
                          className="mt-1 min-h-10 w-full rounded-xl border border-[#E2E5EA] bg-[#F9FAFB] px-3 text-sm text-[#16171A]"
                        />
                      </div>
                      <div className="grid grid-cols-3 gap-2">
                        <div>
                          <label htmlFor="sku-unit" className="block text-xs font-semibold text-[#16171A]">
                            Satuan
                          </label>
                          <input
                            id="sku-unit"
                            type="text"
                            value={newUnit}
                            onChange={(e) => setNewUnit(e.target.value)}
                            className="mt-1 min-h-10 w-full rounded-xl border border-[#E2E5EA] bg-[#F9FAFB] px-3 text-sm text-[#16171A]"
                          />
                        </div>
                        <div>
                          <label htmlFor="sku-qty" className="block text-xs font-semibold text-[#16171A]">
                            Stok
                          </label>
                          <input
                            id="sku-qty"
                            type="number"
                            min={0}
                            value={newQty}
                            onChange={(e) => setNewQty(e.target.value)}
                            className="mt-1 min-h-10 w-full rounded-xl border border-[#E2E5EA] bg-[#F9FAFB] px-3 text-sm tabular-nums"
                          />
                        </div>
                        <div>
                          <label htmlFor="sku-min" className="block text-xs font-semibold text-[#16171A]">
                            Min
                          </label>
                          <input
                            id="sku-min"
                            type="number"
                            min={1}
                            value={newMin}
                            onChange={(e) => setNewMin(e.target.value)}
                            className="mt-1 min-h-10 w-full rounded-xl border border-[#E2E5EA] bg-[#F9FAFB] px-3 text-sm tabular-nums"
                          />
                        </div>
                      </div>
                      <button
                        type="submit"
                        className="mt-2 inline-flex min-h-10 w-full items-center justify-center rounded-full bg-[#16171A] text-xs font-bold text-white hover:bg-[#EF5A29]"
                      >
                        Simpan ke Inventaris
                      </button>
                    </div>
                  </form>
                </section>
              )}

              {/* VIEW 4: CABANG & OUTLET */}
              {activeTab === 'Cabang' && (
                <section className="grid gap-5 md:grid-cols-3">
                  {branches.map((b) => {
                    const branchOrders = orders.filter((o) => o.channel === b.name);
                    const total = branchOrders.reduce((s, o) => s + o.amount, 0);
                    const pct = Math.min(100, Math.round((total / Math.max(1, b.target)) * 100));
                    return (
                      <div
                        key={b.code}
                        className="flex flex-col justify-between rounded-[22px] border border-[#EAEDF1] bg-white p-5 shadow-[0_2px_12px_rgba(15,23,42,0.03)]"
                      >
                        <div>
                          <div className="flex items-center justify-between">
                            <span className="rounded-lg bg-[#F3F4F6] px-2.5 py-1 font-mono text-xs font-bold text-[#16171A]">
                              {b.code}
                            </span>
                            <button
                              type="button"
                              onClick={() => toggleBranchActive(b.code)}
                              className={`rounded-full px-3 py-1 text-[11px] font-bold transition-base ${
                                b.active
                                  ? 'bg-[#E8F8EE] text-[#15803D] hover:bg-[#DCFCE7]'
                                  : 'bg-[#FEECEC] text-[#DC2626] hover:bg-[#FECACA]'
                              }`}
                            >
                              {b.active ? 'Aktif · Klik Jeda' : 'Dijeda · Klik Aktifkan'}
                            </button>
                          </div>

                          <h2 className="font-display mt-4 text-lg font-bold text-[#16171A]">{b.name}</h2>
                          <p className="mt-1 text-2xl font-bold text-[#16171A] tabular-nums">
                            Rp{total.toLocaleString('id-ID')}
                          </p>
                          <p className="mt-1 text-xs text-[#7A808A]">
                            {branchOrders.length} transaksi · {pct}% dari target Rp{b.target.toLocaleString('id-ID')}
                          </p>

                          <div className="mt-4 h-2.5 w-full overflow-hidden rounded-full bg-[#F1F3F6]">
                            <div
                              style={{ width: `${pct}%` }}
                              className="h-full rounded-full bg-[#EF5A29] transition-all duration-300"
                            />
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => {
                            setBranchFilter(b.name);
                            setActiveTab('Antrean');
                          }}
                          className="mt-5 inline-flex min-h-10 items-center justify-center gap-1.5 rounded-full bg-[#16171A] text-xs font-semibold text-white hover:bg-[#EF5A29]"
                        >
                          Lihat Transaksi Cabang
                          <ArrowUpRight className="size-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    );
                  })}
                </section>
              )}

              {/* VIEW 5: LAPORAN & EKSPOR */}
              {activeTab === 'Laporan' && (
                <section className="grid gap-5 lg:grid-cols-12">
                  <div className="rounded-[22px] border border-[#EAEDF1] bg-white p-6 shadow-[0_2px_12px_rgba(15,23,42,0.03)] lg:col-span-7">
                    <h2 className="font-display text-lg font-bold text-[#16171A]">
                      Ringkasan Keuangan & Ekspor Data
                    </h2>
                    <p className="mt-1 text-xs text-[#7A808A]">
                      Seluruh angka dihitung real-time dari transaksi aktif di portal ini.
                    </p>

                    <dl className="mt-5 divide-y divide-[#F0F2F5] text-sm">
                      <div className="flex justify-between py-3">
                        <dt className="text-[#7A808A]">Total Nilai Order Tercatat</dt>
                        <dd className="font-bold text-[#16171A] tabular-nums">
                          Rp{totalOrderValue.toLocaleString('id-ID')}
                        </dd>
                      </div>
                      <div className="flex justify-between py-3">
                        <dt className="text-[#7A808A]">Omzet Lunas (Status Selesai)</dt>
                        <dd className="font-bold text-[#15803D] tabular-nums">
                          Rp{completedValue.toLocaleString('id-ID')}
                        </dd>
                      </div>
                      <div className="flex justify-between py-3">
                        <dt className="text-[#7A808A]">Estimasi HPP / Biaya Operasional (48%)</dt>
                        <dd className="font-semibold text-[#16171A] tabular-nums">
                          Rp{Math.round(completedValue * 0.48).toLocaleString('id-ID')}
                        </dd>
                      </div>
                      <div className="flex justify-between py-3">
                        <dt className="font-semibold text-[#16171A]">Estimasi Margin Bersih</dt>
                        <dd className="font-display text-lg font-bold text-[#EF5A29] tabular-nums">
                          Rp{Math.round(completedValue * 0.52).toLocaleString('id-ID')}
                        </dd>
                      </div>
                    </dl>

                    <div className="mt-6 flex flex-wrap gap-2.5">
                      <button
                        type="button"
                        onClick={exportCsv}
                        className="inline-flex min-h-10 items-center gap-2 rounded-full bg-[#16171A] px-5 text-xs font-bold text-white hover:bg-[#EF5A29]"
                      >
                        <DownloadSimple className="size-3.5" aria-hidden="true" />
                        Download CSV Laporan
                      </button>
                      <WhatsAppLink
                        previewOnEmpty
                        message={waReportMessage}
                        className="inline-flex min-h-10 items-center gap-2 rounded-full border border-[#E2E5EA] bg-[#F8F9FB] px-5 text-xs font-bold text-[#16171A] hover:bg-[#ECEEF2]"
                      >
                        Kirim Rekap ke WA
                      </WhatsAppLink>
                    </div>
                  </div>

                  <div className="flex flex-col justify-between rounded-[22px] bg-[#16171A] p-6 text-white lg:col-span-5">
                    <div>
                      <span className="inline-flex rounded-full bg-[#EF5A29] px-3 py-1 text-[11px] font-bold">
                        Aplikasi Web Custom
                      </span>
                      <h3 className="font-display mt-4 text-2xl font-bold leading-snug">
                        Butuh dashboard operasional sesuai alur bisnis Anda?
                      </h3>
                      <p className="mt-2.5 text-xs leading-relaxed text-white/75">
                        Mulai dari pencatatan order, login multi-cabang, stok gudang otomatis, hingga ekspor Excel/PDF
                        dan notifikasi WhatsApp.
                      </p>
                    </div>

                    <div className="mt-6 flex flex-wrap gap-2.5">
                      <WhatsAppLink
                        previewOnEmpty
                        message={waReportMessage}
                        className="inline-flex min-h-10 items-center gap-2 rounded-full bg-white px-5 text-xs font-bold text-[#16171A] hover:bg-[#EF5A29] hover:text-white"
                      >
                        Diskusi Scope Sistem
                        <ArrowUpRight className="size-3.5" aria-hidden="true" />
                      </WhatsAppLink>
                    </div>
                  </div>
                </section>
              )}
            </main>
          </div>
        </div>
      </div>

      <DemoProofSection config={demoConversion['custom-app']} />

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
              Transaksi baru otomatis tersimpan di browser dan langsung memperbarui KPI, grafik, serta target bulanan.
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
                  className="mt-1 min-h-10 w-full rounded-xl border border-[#E2E5EA] bg-[#F9FAFB] px-3.5 text-sm text-[#16171A] focus:border-[#16171A] focus:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16171A]/30"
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
                  className="mt-1 min-h-10 w-full rounded-xl border border-[#E2E5EA] bg-[#F9FAFB] px-3.5 text-sm text-[#16171A] focus:border-[#16171A] focus:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16171A]/30"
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
                    {branches.map((b) => (
                      <option key={b.code} value={b.name}>
                        {b.name}
                      </option>
                    ))}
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

      {/* Modal Pengaturan Portal & Reset Data */}
      {showSettingsModal && (
        <div
          onClick={() => setShowSettingsModal(false)}
          className="fixed inset-0 z-50 grid place-items-center bg-black/50 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-label="Pengaturan Portal"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md rounded-3xl border border-[#EAEDF1] bg-white p-6 shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setShowSettingsModal(false)}
              aria-label="Tutup pengaturan"
              className="absolute right-4 top-4 grid size-9 place-items-center rounded-full border border-[#E6E8EC] text-[#525866] hover:bg-[#F3F4F6]"
            >
              <X className="size-4" aria-hidden="true" />
            </button>

            <h2 className="font-display text-lg font-bold text-[#16171A]">Pengaturan Portal</h2>
            <p className="mt-1 text-xs text-[#7A808A]">
              Ubah nama pemilik, target omzet bulanan, atau reset data simulasi.
            </p>

            <div className="mt-5 space-y-4">
              <div>
                <label htmlFor="set-owner" className="block text-xs font-semibold text-[#16171A]">
                  Nama Pengelola
                </label>
                <input
                  id="set-owner"
                  type="text"
                  value={ownerName}
                  onChange={(e) => setOwnerName(e.target.value)}
                  className="mt-1 min-h-10 w-full rounded-xl border border-[#E2E5EA] bg-[#F9FAFB] px-3.5 text-sm text-[#16171A]"
                />
              </div>

              <div>
                <div className="flex items-center justify-between text-xs">
                  <label htmlFor="set-target" className="font-semibold text-[#16171A]">
                    Target Omzet Bulanan
                  </label>
                  <span className="font-bold text-[#EF5A29] tabular-nums">
                    Rp{monthlyTarget.toLocaleString('id-ID')}
                  </span>
                </div>
                <input
                  id="set-target"
                  type="range"
                  min={5000000}
                  max={30000000}
                  step={1000000}
                  value={monthlyTarget}
                  onChange={(e) => setMonthlyTarget(Number(e.target.value))}
                  className="mt-2 w-full accent-[#EF5A29]"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#F0F2F5] pt-4">
                <button
                  type="button"
                  onClick={resetDemoData}
                  className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-[#FECACA] bg-[#FEECEC] px-4 text-xs font-semibold text-[#B91C1C] hover:bg-[#FECACA]"
                >
                  <ArrowCounterClockwise className="size-3.5" aria-hidden="true" />
                  Reset Data Demo
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowSettingsModal(false);
                    notify('Pengaturan portal disimpan');
                  }}
                  className="inline-flex min-h-9 items-center rounded-full bg-[#16171A] px-5 text-xs font-bold text-white hover:bg-[#EF5A29]"
                >
                  Selesai
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
