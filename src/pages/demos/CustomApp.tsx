import { AlertTriangle, CheckCircle2, Database, Layers, Minus, Package, Plus, RefreshCw } from 'lucide-react';
import { useEffect, useState, type FormEvent } from 'react';
import { DemoBar } from '../../components/ui/DemoBar';
import { WhatsAppLink } from '../../components/ui/WhatsAppLink';

type OrderStatus = 'Menunggu' | 'Diproses' | 'Selesai';

interface OrderRecord {
  readonly code: string;
  readonly client: string;
  readonly item: string;
  readonly amount: number;
  readonly status: OrderStatus;
}

interface StockItem {
  readonly sku: string;
  readonly qty: number;
  readonly min: number;
}

const initialOrders: readonly OrderRecord[] = [
  { code: 'ORD-2401', client: 'Kopi Sinar Pagi', item: 'Gula Aren Cair 25 kg', amount: 1125000, status: 'Diproses' },
  { code: 'ORD-2402', client: 'Bakery Melati', item: 'Tepung Premix 40 kg', amount: 1680000, status: 'Menunggu' },
  { code: 'ORD-2403', client: 'Hotel Merpati', item: 'Paket Amenities 120 set', amount: 2400000, status: 'Selesai' },
  { code: 'ORD-2404', client: 'Kedai Nusantara', item: 'Biji Kopi House Blend 10 kg', amount: 1450000, status: 'Diproses' },
];

const initialStock: readonly StockItem[] = [
  { sku: 'Gula Aren Cair 5 kg', qty: 6, min: 15 },
  { sku: 'Botol Kemasan 500 ml', qty: 42, min: 100 },
  { sku: 'Label Segel Anti-Bocor', qty: 180, min: 150 },
];

const nextStatus: Record<OrderStatus, OrderStatus> = {
  Menunggu: 'Diproses',
  Diproses: 'Selesai',
  Selesai: 'Menunggu',
};

const statusBadge: Record<OrderStatus, string> = {
  Menunggu: 'bg-amber-500/15 text-amber-300 border-amber-400/30',
  Diproses: 'bg-sky-500/15 text-sky-300 border-sky-400/30',
  Selesai: 'bg-emerald-500/15 text-emerald-300 border-emerald-400/30',
};

export default function CustomAppDemo() {
  const [orders, setOrders] = useState<OrderRecord[]>([...initialOrders]);
  const [stocks, setStocks] = useState<StockItem[]>([...initialStock]);
  const [filter, setFilter] = useState<'Semua' | OrderStatus>('Semua');
  const [query, setQuery] = useState('');
  const [client, setClient] = useState('');
  const [item, setItem] = useState('');
  const [amount, setAmount] = useState('850000');
  const [formError, setFormError] = useState('');

  useEffect(() => {
    document.title = 'AgaOps Panel | Demo Custom Web Application | Web by Aga';
  }, []);

  const q = query.trim().toLowerCase();
  const visible = orders.filter(
    (o) =>
      (filter === 'Semua' || o.status === filter) &&
      (!q || `${o.code} ${o.client} ${o.item}`.toLowerCase().includes(q))
  );
  const totalRevenue = orders.reduce((s, o) => s + o.amount, 0);
  const activeCount = orders.filter((o) => o.status !== 'Selesai').length;
  const doneCount = orders.filter((o) => o.status === 'Selesai').length;

  const cycleStatus = (code: string) => {
    setOrders((prev) => prev.map((o) => (o.code === code ? { ...o, status: nextStatus[o.status] } : o)));
  };

  const adjustStock = (sku: string, delta: number) => {
    setStocks((prev) => prev.map((s) => (s.sku === sku ? { ...s, qty: Math.max(0, s.qty + delta) } : s)));
  };

  const addOrder = (e: FormEvent) => {
    e.preventDefault();
    if (client.trim().length < 2 || item.trim().length < 2) {
      setFormError('Isi nama usaha dan item transaksi minimal 2 huruf.');
      return;
    }
    setFormError('');
    const numericAmount = Math.max(50000, Number(amount.replace(/\D/g, '')) || 500000);
    const nextCode = `ORD-${2401 + orders.length}`;
    setOrders((prev) => [
      { code: nextCode, client: client.trim(), item: item.trim(), amount: numericAmount, status: 'Menunggu' },
      ...prev,
    ]);
    setClient('');
    setItem('');
    setAmount('850000');
  };

  return (
    <div className="min-h-screen bg-[#0B1218] font-sans text-[#E6EDF3]">
      <DemoBar title="AgaOps Panel (Custom Web Application)" />

      {/* Operator Systems Header */}
      <header className="border-b border-white/10 bg-[#0F1922]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-6 sm:px-8">
          <div>
            <p className="inline-flex items-center gap-2 text-xs font-semibold text-[#5EEAD4]">
              <Database className="size-3.5" aria-hidden="true" />
              Simulasi Custom Web Application · Database & Panel Operasional
            </p>
            <h1 className="font-grotesk mt-1.5 text-2xl font-bold tracking-tight text-white sm:text-4xl">
              AgaOps · Kelola Antrean Order & Mutasi Stok
            </h1>
          </div>

          <WhatsAppLink
            previewOnEmpty
            message="Halo Web by Aga, saya tertarik membuat Custom Web Application (seperti demo AgaOps Panel) sesuai alur kerja bisnis kami."
            className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#14B8A6] px-6 text-xs font-bold text-[#051B19] transition-base hover:bg-[#2DD4BF] sm:text-sm"
          >
            Diskusi Alur Sistem Anda
          </WhatsAppLink>
        </div>
      </header>

      <main className="mx-auto max-w-7xl space-y-8 px-4 py-8 sm:px-8 sm:py-10">
        {/* Top Metrics (Plain layout, vertical dividers) */}
        <section className="grid gap-4 border-y border-white/10 py-6 sm:grid-cols-3">
          <div>
            <p className="text-xs text-[#94A3B8]">Total Nilai Order Tercatat</p>
            <p className="font-grotesk mt-1 text-3xl font-bold text-white tabular-nums">
              Rp{totalRevenue.toLocaleString('id-ID')}
            </p>
          </div>
          <div className="sm:border-l sm:border-white/10 sm:pl-6">
            <p className="text-xs text-[#94A3B8]">Order Aktif Berjalan</p>
            <p className="font-grotesk mt-1 text-3xl font-bold text-[#5EEAD4] tabular-nums">{activeCount} transaksi</p>
          </div>
          <div className="sm:border-l sm:border-white/10 sm:pl-6">
            <p className="text-xs text-[#94A3B8]">Selesai Terkirim</p>
            <p className="font-grotesk mt-1 text-3xl font-bold text-white tabular-nums">{doneCount} transaksi</p>
          </div>
        </section>

        <div className="grid gap-6 lg:grid-cols-[1.35fr_0.65fr]">
          {/* Interactive Order Management Panel */}
          <section className="rounded-2xl border border-white/10 bg-[#111D27] p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-grotesk flex items-center gap-2 text-lg font-bold text-white">
                  <Layers className="size-4 text-[#5EEAD4]" aria-hidden="true" />
                  Antrean Order Live
                </h2>
                <p className="mt-0.5 text-xs text-[#94A3B8]">
                  Klik status order di kanan baris untuk memajukan progres alur kerja.
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {(['Semua', 'Menunggu', 'Diproses', 'Selesai'] as const).map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setFilter(tab)}
                    className={`min-h-8 rounded-full px-3 text-xs font-semibold transition-base ${
                      filter === tab
                        ? 'bg-[#14B8A6] text-[#051B19]'
                        : 'border border-white/12 bg-white/5 text-[#CBD5E1] hover:bg-white/10'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-4">
              <label htmlFor="ops-search" className="sr-only">
                Cari order
              </label>
              <input
                id="ops-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Cari kode order, nama outlet, atau barang..."
                className="w-full rounded-xl border border-white/12 bg-[#0B1218] px-3.5 py-2.5 text-xs text-white placeholder:text-[#64748B]"
              />
            </div>

            {visible.length === 0 ? (
              <div className="mt-5 rounded-xl border border-white/10 bg-[#0C151D] p-6 text-center">
                <p className="text-sm font-semibold text-white">Tidak ada transaksi yang cocok dengan filter ini.</p>
                <p className="mt-1 text-xs text-[#94A3B8]">
                  Reset pencarian atau pilih tab Semua untuk melihat seluruh antrean.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setFilter('Semua');
                    setQuery('');
                  }}
                  className="mt-3 inline-flex min-h-9 items-center rounded-full bg-[#14B8A6] px-4 text-xs font-bold text-[#051B19]"
                >
                  Tampilkan Semua Order
                </button>
              </div>
            ) : (
              <div className="mt-4 space-y-2.5">
                {visible.map((o) => (
                  <div
                    key={o.code}
                    className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/8 bg-[#0C151D] px-4 py-3.5"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs font-bold text-[#5EEAD4]">{o.code}</span>
                        <span className="text-sm font-bold text-white">{o.client}</span>
                      </div>
                      <p className="mt-0.5 text-xs text-[#94A3B8]">{o.item}</p>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className="text-sm font-bold text-white tabular-nums">
                        Rp{o.amount.toLocaleString('id-ID')}
                      </span>
                      <button
                        type="button"
                        onClick={() => cycleStatus(o.code)}
                        title="Klik untuk ubah status"
                        className={`inline-flex min-h-8 items-center gap-1.5 rounded-full border px-3 text-xs font-semibold transition-base hover:opacity-85 ${statusBadge[o.status]}`}
                      >
                        <RefreshCw className="size-3" aria-hidden="true" />
                        {o.status}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* Right column: Add new order + interactive stock adjuster */}
          <aside className="space-y-5">
            <form onSubmit={addOrder} noValidate className="rounded-2xl border border-white/10 bg-[#111D27] p-5">
              <h2 className="font-grotesk flex items-center gap-2 text-base font-bold text-white">
                <Plus className="size-4 text-[#5EEAD4]" aria-hidden="true" />
                Input Transaksi Baru
              </h2>
              <div className="mt-4 space-y-3">
                <div>
                  <label htmlFor="ops-client" className="block text-xs font-medium text-[#CBD5E1]">
                    Nama Klien / Outlet
                  </label>
                  <input
                    id="ops-client"
                    type="text"
                    required
                    value={client}
                    onChange={(e) => setClient(e.target.value)}
                    placeholder="Nama usaha atau cabang"
                    className="mt-1 w-full rounded-xl border border-white/15 bg-[#0B1218] px-3 py-2 text-sm text-white placeholder:text-[#64748B]"
                  />
                </div>
                <div>
                  <label htmlFor="ops-item" className="block text-xs font-medium text-[#CBD5E1]">
                    Item & Jumlah
                  </label>
                  <input
                    id="ops-item"
                    type="text"
                    required
                    value={item}
                    onChange={(e) => setItem(e.target.value)}
                    placeholder="Nama barang dan jumlah"
                    className="mt-1 w-full rounded-xl border border-white/15 bg-[#0B1218] px-3 py-2 text-sm text-white placeholder:text-[#64748B]"
                  />
                </div>
                <div>
                  <label htmlFor="ops-amount" className="block text-xs font-medium text-[#CBD5E1]">
                    Nominal (Rp)
                  </label>
                  <input
                    id="ops-amount"
                    type="number"
                    min={50000}
                    step={50000}
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-white/15 bg-[#0B1218] px-3 py-2 text-sm text-white tabular-nums"
                  />
                </div>
                {formError && (
                  <p role="alert" className="rounded-lg border border-amber-400/30 bg-amber-500/10 px-3 py-2 text-xs text-amber-200">
                    {formError}
                  </p>
                )}
                <button
                  type="submit"
                  className="inline-flex min-h-10 w-full items-center justify-center gap-2 rounded-full bg-white px-4 text-xs font-bold text-[#0B1218] transition-base hover:bg-[#5EEAD4] active:scale-[0.98]"
                >
                  Simpan ke Antrean
                </button>
              </div>
            </form>

            <div className="rounded-2xl border border-white/10 bg-[#111D27] p-5">
              <h2 className="font-grotesk flex items-center gap-2 text-base font-bold text-white">
                <Package className="size-4 text-[#5EEAD4]" aria-hidden="true" />
                Mutasi Stok Gudang
              </h2>
              <p className="mt-0.5 text-xs text-[#94A3B8]">Simulasi tambah atau kurangi stok harian.</p>
              <ul className="mt-3.5 space-y-2.5 text-xs">
                {stocks.map((s) => {
                  const low = s.qty < s.min;
                  return (
                    <li
                      key={s.sku}
                      className="flex items-center justify-between gap-2 rounded-xl border border-white/8 bg-[#0C151D] px-3 py-2.5"
                    >
                      <div className="min-w-0">
                        <p className="truncate font-medium text-[#E2E8F0]">{s.sku}</p>
                        <span
                          className={`mt-0.5 inline-flex items-center gap-1 font-bold tabular-nums ${
                            low ? 'text-amber-300' : 'text-emerald-300'
                          }`}
                        >
                          {low ? (
                            <AlertTriangle className="size-3" aria-hidden="true" />
                          ) : (
                            <CheckCircle2 className="size-3" aria-hidden="true" />
                          )}
                          {s.qty} unit {low ? '(Perlu restock)' : ''}
                        </span>
                      </div>
                      <div className="flex shrink-0 items-center gap-1">
                        <button
                          type="button"
                          onClick={() => adjustStock(s.sku, -5)}
                          aria-label={`Kurangi stok ${s.sku}`}
                          className="grid size-7 place-items-center rounded-lg border border-white/12 bg-white/5 text-white hover:bg-white/15"
                        >
                          <Minus className="size-3" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          onClick={() => adjustStock(s.sku, 10)}
                          aria-label={`Tambah stok ${s.sku}`}
                          className="grid size-7 place-items-center rounded-lg bg-[#14B8A6] text-[#051B19] hover:bg-[#2DD4BF]"
                        >
                          <Plus className="size-3" aria-hidden="true" />
                        </button>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          </aside>
        </div>
      </main>

      <footer className="border-t border-white/10 bg-[#0F1922] py-6 text-xs text-[#94A3B8]">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p className="font-semibold text-white">AgaOps · Simulasi Panel Operasional Custom Web App</p>
          <p>Konsep demo interaktif Paket Custom Web Application buatan Web by Aga.</p>
        </div>
      </footer>
    </div>
  );
}
