import { CalendarCheck } from '@phosphor-icons/react/dist/ssr/CalendarCheck';
import { CheckCircle } from '@phosphor-icons/react/dist/ssr/CheckCircle';
import { Clock } from '@phosphor-icons/react/dist/ssr/Clock';
import { MapPin } from '@phosphor-icons/react/dist/ssr/MapPin';
import { Scissors } from '@phosphor-icons/react/dist/ssr/Scissors';
import { Sparkle } from '@phosphor-icons/react/dist/ssr/Sparkle';
import { WhatsappLogo } from '@phosphor-icons/react/dist/ssr/WhatsappLogo';
import { useEffect, useState, type FormEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import { DemoBar } from '../../components/ui/DemoBar';
import { WhatsAppLink } from '../../components/ui/WhatsAppLink';
import { formatRupiah } from '../../data/pricing';

type StudioTab = 'barber' | 'salon' | 'beauty';

interface Treatment {
  readonly id: string;
  readonly tab: StudioTab;
  readonly name: string;
  readonly price: number;
  readonly mins: number;
  readonly note: string;
}

const studioTabs: readonly { id: StudioTab; label: string }[] = [
  { id: 'barber', label: 'Barbershop' },
  { id: 'salon', label: 'Salon & Hair Care' },
  { id: 'beauty', label: 'Beauty & MUA' },
];

const treatments: readonly Treatment[] = [
  {
    id: 'barber-cut',
    tab: 'barber',
    name: 'Precision Haircut, Wash & Tonic Massage',
    price: 55000,
    mins: 45,
    note: 'Konsultasi bentuk wajah, potong detail gunting & clipper, keramas hangat, dan styling.',
  },
  {
    id: 'barber-beard',
    tab: 'barber',
    name: 'Haircut + Hot Towel Beard Trim',
    price: 85000,
    mins: 60,
    note: 'Perapian jenggot dengan handuk hangat, pisau steril baru, serta serum pelembap kulit.',
  },
  {
    id: 'barber-perm',
    tab: 'barber',
    name: 'Down Perm / Natural Texture Styling',
    price: 160000,
    mins: 75,
    note: 'Merapikan rambut samping agar jatuh natural dan mudah ditata setiap pagi.',
  },
  {
    id: 'salon-cut',
    tab: 'salon',
    name: 'Ladies Haircut, Hair Spa & Blow Dry',
    price: 145000,
    mins: 75,
    note: 'Potong rambut presisi, pijat kulit kepala, masker nutrisi, dan blow natural tahan lama.',
  },
  {
    id: 'salon-color',
    tab: 'salon',
    name: 'Basic Hair Coloring & Keratin Shield',
    price: 380000,
    mins: 120,
    note: 'Pewarnaan merata dengan formula rendah amonia plus pelindung batang rambut.',
  },
  {
    id: 'salon-creambath',
    tab: 'salon',
    name: 'Scalp Detox & Botanical Creambath',
    price: 115000,
    mins: 60,
    note: 'Mengangkat penumpukan minyak kulit kepala dan melembutkan ujung rambut kering.',
  },
  {
    id: 'beauty-mua',
    tab: 'beauty',
    name: 'Makeup Wisuda, Lamaran & Pesta',
    price: 350000,
    mins: 90,
    note: 'Base complexion ringan tahan lama, hairdo atau hijab styling rapi siap difoto.',
  },
  {
    id: 'beauty-lash',
    tab: 'beauty',
    name: 'Lash Lift Keratin & Brow Shaping',
    price: 175000,
    mins: 60,
    note: 'Melentikkan bulu mata asli tanpa ekstensi berat disertai perapian bentuk alis.',
  },
  {
    id: 'beauty-nail',
    tab: 'beauty',
    name: 'Manicure Gel Polish & Cuticle Care',
    price: 135000,
    mins: 60,
    note: 'Pembersihan kutikula steril, bentuk kuku rapi, dan cat gel kilap awet hingga 3 minggu.',
  },
];

const stylists = ['Bebas (Tercepat)', 'Raka (Senior Barber)', 'Nadia (Hair Stylist)', 'Tari (MUA & Beauty)'] as const;
const timeSlots = ['10:00', '11:30', '13:30', '15:00', '17:00', '19:00'] as const;

export default function SalonDemo() {
  const [searchParams] = useSearchParams();
  const [tab, setTab] = useState<StudioTab>('barber');
  const [pickedIds, setPickedIds] = useState<string[]>(['barber-cut']);
  const [stylist, setStylist] = useState<string>(stylists[0]);
  const [date, setDate] = useState<string>('2026-12-13');
  const [slot, setSlot] = useState<string>(timeSlots[2]);
  const [clientName, setClientName] = useState<string>('');
  const [err, setErr] = useState<string>('');
  const [ok, setOk] = useState<boolean>(false);

  useEffect(() => {
    document.title = 'Atelier Rapi | Demo Barbershop, Salon & Beauty Studio | Web by Aga';
  }, []);

  const headerTop = searchParams.get('shot') === '1' ? 'top-0' : 'top-12';
  const visible = treatments.filter((t) => t.tab === tab);
  const selected = visible.filter((t) => pickedIds.includes(t.id));
  const activeList = selected.length > 0 ? selected : [visible[0]!];
  const total = activeList.reduce((acc, item) => acc + item.price, 0);
  const totalMins = activeList.reduce((acc, item) => acc + item.mins, 0);

  const handleTab = (next: StudioTab) => {
    setTab(next);
    const first = treatments.find((t) => t.tab === next);
    setPickedIds(first ? [first.id] : []);
    setOk(false);
  };

  const toggleItem = (id: string) => {
    setOk(false);
    setPickedIds((prev) => (prev.includes(id) ? (prev.length > 1 ? prev.filter((x) => x !== id) : prev) : [...prev, id]));
  };

  const handleValidate = (e: FormEvent) => {
    e.preventDefault();
    if (clientName.trim().length < 2) {
      setErr('Isi nama Anda minimal 2 huruf agar kursi dan stylist dapat disiapkan.');
      setOk(false);
      return;
    }
    setErr('');
    setOk(true);
  };

  const waMessage = `Halo Atelier Rapi (Demo Barbershop & Salon),\n- Nama: ${
    clientName.trim() || 'Tamu Baru'
  }\n- Treatment: ${activeList.map((i) => i.name).join(', ')}\n- Stylist/Barber: ${stylist}\n- Jadwal: ${date} pukul ${slot} WIB\n- Estimasi: ${formatRupiah(
    total
  )} (${totalMins} menit)`;

  return (
    <div className="min-h-[100dvh] overflow-x-clip bg-[#151916] font-sans text-[#F2F4F0]">
      <DemoBar title="Atelier Rapi (Barbershop, Salon & Beauty Studio)" />

      <header className={`sticky ${headerTop} z-40 border-b border-[#27302A] bg-[#151916]/95 backdrop-blur-md`}>
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-8">
          <a href="#utama" className="inline-flex items-center gap-2.5 font-archivo text-lg font-bold tracking-tight text-white">
            <span className="grid size-9 place-items-center rounded-md bg-[#D97C54] text-[#151916]">
              <Scissors className="size-5" aria-hidden="true" />
            </span>
            <span>Atelier Rapi</span>
          </a>

          <nav aria-label="Navigasi Atelier Rapi" className="hidden items-center gap-7 text-sm font-semibold text-[#A7B2AA] md:flex">
            <a href="#menu" className="transition-base hover:text-white">
              Menu Perawatan
            </a>
            <a href="#reservasi" className="transition-base hover:text-white">
              Pilih Jadwal
            </a>
          </nav>

          <a
            href="#reservasi"
            className="inline-flex min-h-10 shrink-0 items-center whitespace-nowrap rounded-md bg-[#D97C54] px-4 text-xs font-extrabold text-[#151916] transition-base hover:bg-[#E7916B] active:scale-[0.98]"
          >
            Reservasi Kursi
          </a>
        </div>
      </header>

      <main>
        {/* Asymmetric Split Hero */}
        <section id="utama" className="border-b border-[#27302A]">
          <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 pb-12 pt-10 sm:px-8 lg:grid-cols-[1.04fr_0.96fr] lg:gap-14 lg:py-16">
            <div>
              <h1 className="font-archivo text-balance text-3xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl">
                Barbershop, Salon &amp; Beauty Studio Terjadwal.
              </h1>
              <p className="mt-4 max-w-[46ch] text-base leading-relaxed text-[#A7B2AA]">
                Pilih treatment dan stylist favorit Anda, lihat tarif dan durasi di awal, lalu kunci jam kedatangan lewat WhatsApp.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href="#menu"
                  className="inline-flex min-h-12 items-center whitespace-nowrap rounded-md bg-[#D97C54] px-6 text-sm font-extrabold text-[#151916] transition-base hover:bg-[#E7916B] active:scale-[0.98]"
                >
                  Reservasi Kursi
                </a>
                <a
                  href="#menu"
                  className="inline-flex min-h-12 items-center whitespace-nowrap rounded-md border border-[#354139] bg-[#1E241F] px-6 text-sm font-semibold text-white transition-base hover:border-[#D97C54] active:scale-[0.98]"
                >
                  Daftar Harga
                </a>
              </div>
            </div>

            <div className="overflow-hidden rounded-md border border-[#2C362F] bg-[#1E241F]">
              <img
                src="/images/demos/salon/hero.webp"
                alt="Interior studio pangkas rambut dan salon modern Atelier Rapi dengan kursi kerja tertata"
                width={1344}
                height={756}
                loading="eager"
                className="aspect-[16/10] w-full object-cover"
              />
            </div>
          </div>
        </section>

        {/* Interactive Treatment Picker & Chair Booking */}
        <section id="menu" className="py-14 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-8">
            <div className="max-w-2xl">
              <h2 className="font-archivo text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                Pilih Layanan &amp; Atur Jadwal Kunjungan
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#A7B2AA] sm:text-base">
                Cocok untuk barbershop, salon rambut, beauty studio, nail art, lash studio, spa, hingga makeup artist.
              </p>
            </div>

            <div role="tablist" aria-label="Kategori perawatan" className="mt-7 flex flex-wrap gap-2">
              {studioTabs.map((item) => {
                const active = item.id === tab;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => handleTab(item.id)}
                    className={`inline-flex min-h-11 items-center gap-2 whitespace-nowrap rounded-md px-5 text-sm font-bold transition-base active:scale-[0.98] ${
                      active
                        ? 'bg-[#D97C54] text-[#151916]'
                        : 'border border-[#2F3A33] bg-[#1E241F] text-[#DDE3DD] hover:border-[#D97C54]'
                    }`}
                  >
                    {item.id === 'beauty' ? (
                      <Sparkle className="size-4" aria-hidden="true" />
                    ) : (
                      <Scissors className="size-4" aria-hidden="true" />
                    )}
                    {item.label}
                  </button>
                );
              })}
            </div>

            <div className="mt-8 grid gap-8 lg:grid-cols-[1.08fr_0.92fr] lg:items-start">
              <div className="space-y-3">
                {visible.map((item) => {
                  const active = activeList.some((s) => s.id === item.id);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => toggleItem(item.id)}
                      aria-pressed={active}
                      className={`w-full rounded-md border p-5 text-left transition-base ${
                        active
                          ? 'border-[#D97C54] bg-[#222923]'
                          : 'border-[#27302A] bg-[#1B201C] hover:border-[#49574E]'
                      }`}
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <span className="inline-flex items-center gap-2 font-archivo text-lg font-bold text-white">
                          <CheckCircle
                            className={`size-5 shrink-0 ${active ? 'text-[#D97C54]' : 'text-[#556359]'}`}
                            aria-hidden="true"
                          />
                          {item.name}
                        </span>
                        <span className="text-base font-bold text-[#D97C54] tabular-nums">
                          {formatRupiah(item.price)}
                        </span>
                      </div>
                      <p className="mt-2 text-sm leading-relaxed text-[#A7B2AA]">{item.note}</p>
                      <p className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#CFD8D1]">
                        <Clock className="size-4 text-[#D97C54]" aria-hidden="true" />
                        Durasi {item.mins} menit
                      </p>
                    </button>
                  );
                })}
              </div>

              <form
                id="reservasi"
                onSubmit={handleValidate}
                noValidate
                className="rounded-md border border-[#2C362F] bg-[#1B201C] p-6 sm:p-7"
              >
                <h3 className="flex items-center gap-2 font-archivo text-xl font-bold text-white">
                  <CalendarCheck className="size-5 text-[#D97C54]" aria-hidden="true" />
                  Detail Reservasi Studio
                </h3>

                <div className="mt-5 space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="sl-date" className="block text-xs font-semibold text-[#CFD8D1]">
                        Tanggal Kunjungan
                      </label>
                      <input
                        id="sl-date"
                        type="date"
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        className="mt-1.5 w-full rounded-md border border-[#354139] bg-[#151916] px-3 py-2.5 text-sm text-white"
                      />
                    </div>
                    <div>
                      <label htmlFor="sl-stylist" className="block text-xs font-semibold text-[#CFD8D1]">
                        Pilih Barber / Stylist
                      </label>
                      <select
                        id="sl-stylist"
                        value={stylist}
                        onChange={(e) => setStylist(e.target.value)}
                        className="mt-1.5 w-full rounded-md border border-[#354139] bg-[#151916] px-3 py-2.5 text-sm text-white"
                      >
                        {stylists.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <span className="block text-xs font-semibold text-[#CFD8D1]">Pilih Jam (WIB)</span>
                    <div className="mt-2 grid grid-cols-3 gap-2">
                      {timeSlots.map((t) => {
                        const active = t === slot;
                        return (
                          <button
                            key={t}
                            type="button"
                            onClick={() => setSlot(t)}
                            className={`min-h-10 rounded-md border text-xs font-bold tabular-nums transition-base ${
                              active
                                ? 'border-[#D97C54] bg-[#D97C54] text-[#151916]'
                                : 'border-[#354139] bg-[#151916] text-[#DDE3DD] hover:border-[#D97C54]'
                            }`}
                          >
                            {t}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="sl-name" className="block text-xs font-semibold text-[#CFD8D1]">
                      Nama Pemesan
                    </label>
                    <input
                      id="sl-name"
                      type="text"
                      value={clientName}
                      onChange={(e) => {
                        setClientName(e.target.value);
                        setOk(false);
                      }}
                      placeholder="Contoh: Dimas / Sinta"
                      className="mt-1.5 w-full rounded-md border border-[#354139] bg-[#151916] px-3.5 py-2.5 text-sm text-white placeholder:text-[#7E8C82]"
                    />
                  </div>

                  {err && (
                    <p role="alert" className="rounded-md border border-[#7F1D1D] bg-[#2B1416] px-3.5 py-2.5 text-xs font-semibold text-[#FCA5A5]">
                      {err}
                    </p>
                  )}

                  {ok && (
                    <p className="flex items-center gap-2 rounded-md border border-[#14532D] bg-[#11261B] px-3.5 py-2.5 text-xs font-semibold text-[#86EFAC]">
                      <CheckCircle className="size-4 shrink-0" aria-hidden="true" />
                      Jadwal siap dikirim. Klik Reservasi Kursi untuk melihat pesan WhatsApp.
                    </p>
                  )}

                  <div className="flex items-baseline justify-between border-t border-[#2C362F] pt-4">
                    <span className="text-xs text-[#A7B2AA]">
                      {activeList.length} treatment · {totalMins} menit
                    </span>
                    <span className="font-archivo text-2xl font-extrabold text-[#D97C54] tabular-nums">
                      {formatRupiah(total)}
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-2.5">
                    <button
                      type="submit"
                      className="inline-flex min-h-11 items-center justify-center rounded-md border border-[#354139] bg-[#151916] px-4 text-xs font-bold text-white hover:border-[#D97C54] active:scale-[0.98]"
                    >
                      Cek Data
                    </button>
                    <WhatsAppLink
                      previewOnEmpty
                      message={waMessage}
                      className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-md bg-[#D97C54] px-5 text-xs font-extrabold text-[#151916] transition-base hover:bg-[#E7916B] active:scale-[0.98]"
                    >
                      <WhatsappLogo className="size-4" aria-hidden="true" />
                      Reservasi Kursi
                    </WhatsAppLink>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#27302A] bg-[#101311] py-8 text-xs text-[#A7B2AA]">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p className="inline-flex items-center gap-1.5 font-semibold text-white">
            <MapPin className="size-4 text-[#D97C54]" aria-hidden="true" />
            Atelier Rapi · Buka Selasa - Minggu 10.00 - 20.30 WIB
          </p>
          <p>Contoh konsep website barbershop, salon &amp; beauty studio oleh Web by Aga.</p>
        </div>
      </footer>
    </div>
  );
}
