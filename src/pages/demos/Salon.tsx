import { CalendarCheck } from '@phosphor-icons/react/dist/ssr/CalendarCheck';
import { CheckCircle } from '@phosphor-icons/react/dist/ssr/CheckCircle';
import { Clock } from '@phosphor-icons/react/dist/ssr/Clock';
import { MapPin } from '@phosphor-icons/react/dist/ssr/MapPin';
import { Scissors } from '@phosphor-icons/react/dist/ssr/Scissors';
import { WhatsappLogo } from '@phosphor-icons/react/dist/ssr/WhatsappLogo';
import { useEffect, useState, type FormEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import { DemoBar } from '../../components/ui/DemoBar';
import { DemoProofSection, DemoTopCallStrip } from '../../components/ui/DemoConversionKit';
import { demoConversion } from '../../data/demoConversion';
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

  const isShot = searchParams.get('shot') === '1';
  const headerTop = isShot ? 'top-0' : 'top-12';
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
    <div className="min-h-[100dvh] overflow-x-clip bg-[#111011] font-sans text-[#F3EFEA]">
      <DemoBar title="Atelier Rapi (Barbershop, Salon & Beauty Studio)" />
      <DemoTopCallStrip config={demoConversion.salon} />

      <header className={`sticky ${headerTop} z-40 border-b border-white/10 bg-[#111011]/95 backdrop-blur-md`}>
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-2 px-3 sm:gap-4 sm:px-8">
          <a href="#utama" className="inline-flex min-w-0 items-center gap-2 font-cormorant text-xl font-medium tracking-wide text-white sm:gap-2.5 sm:text-2xl">
            <Scissors className="size-4 shrink-0 text-[#D8A48F]" aria-hidden="true" />
            <span className="truncate">Atelier Rapi</span>
          </a>

          <nav aria-label="Navigasi Atelier Rapi" className="hidden items-center gap-7 text-sm font-medium text-[#BDB4AC] md:flex">
            <a href="#menu" className="transition-base hover:text-white">
              Menu Perawatan
            </a>
            <a href="#reservasi" className="transition-base hover:text-white">
              Pilih Jadwal
            </a>
          </nav>

          <a
            href="#reservasi"
            className="inline-flex min-h-9 shrink-0 items-center whitespace-nowrap bg-[#D8A48F] px-3 text-[11px] font-bold uppercase tracking-wider text-[#111011] transition-base hover:bg-[#E5B8A5] active:scale-[0.98] sm:min-h-10 sm:px-5 sm:text-xs"
          >
            Reservasi Kursi
          </a>
        </div>
      </header>

      <main>
        {/* Full-Bleed Fashion Lookbook Cover (Centered Masthead + Editorial Treatment Ribbon - NO 50/50 split) */}
        <section
          id="utama"
          className={`relative isolate flex w-full flex-col justify-between overflow-hidden border-b border-white/10 bg-[#111011] ${
            isShot ? 'min-h-[calc(100dvh-4rem)]' : 'min-h-[calc(100dvh-7rem)]'
          }`}
        >
          <img
            src="/images/demos/salon/hero.webp"
            alt="Interior studio pangkas rambut dan salon modern Atelier Rapi dengan kursi kerja tertata"
            width={1344}
            height={756}
            loading="eager"
            fetchPriority="high"
            className="pointer-events-none absolute inset-0 -z-20 h-full w-full object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-[#111011]/62 via-[#111011]/55 to-[#111011]/95"
          />

          <div className="mx-auto flex w-full max-w-4xl flex-1 flex-col items-center justify-center px-4 py-14 text-center sm:px-8">
            <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#D8A48F]">
              Demo Konsep: Barbershop, Hair Salon &amp; Beauty
            </p>
            <h1 className="font-cormorant mt-4 text-balance text-5xl font-medium leading-[1.02] text-white sm:text-6xl xl:text-[4.75rem]">
              Rambut kurang rapi &amp; malas antre? <span className="inline-block pb-1 italic text-[#D8A48F]">Kunci kursi hari ini.</span>
            </h1>
            <p className="mt-4 max-w-[46ch] text-sm leading-relaxed text-[#E3DBD5] sm:text-base">
              Pilih perawatan dan stylist favorit Anda, lihat durasi serta tarif sejak awal, lalu kunci kursi langsung via WhatsApp.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <a
                href="#menu"
                className="inline-flex min-h-12 items-center whitespace-nowrap bg-[#D8A48F] px-8 text-xs font-bold uppercase tracking-[0.14em] text-[#111011] transition-base hover:bg-[#E5B8A5] active:scale-[0.98]"
              >
                Reservasi Kursi
              </a>
              <a
                href="#reservasi"
                className="inline-flex min-h-12 items-center whitespace-nowrap border border-white/30 bg-[#111011]/55 px-7 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-base hover:border-[#D8A48F] active:scale-[0.98]"
              >
                Cek Jam Tersedia
              </a>
            </div>
          </div>

          <div className="relative z-10 border-t border-white/12 bg-[#111011]/88 backdrop-blur-md">
            <div className="mx-auto grid max-w-[1440px] grid-cols-3 divide-x divide-white/12 px-4 sm:px-8">
              {studioTabs.map((item, idx) => (
                <a
                  key={item.id}
                  href="#menu"
                  onClick={() => handleTab(item.id)}
                  className="group flex flex-col items-center justify-between gap-1 px-1.5 py-3 text-center sm:flex-row sm:px-6 sm:py-4 sm:text-left"
                >
                  <span className="font-cormorant text-base font-medium text-white transition-base group-hover:text-[#D8A48F] sm:text-xl">
                    0{idx + 1}. {item.label}
                  </span>
                  <span className="text-[11px] uppercase tracking-wider text-[#D8A48F]">Tarif &rarr;</span>
                </a>
              ))}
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
                        ? 'bg-[#D8A48F] text-[#111011]'
                        : 'border border-[#2F3A33] bg-[#1A181A] text-[#DDE3DD] hover:border-[#D8A48F]'
                    }`}
                  >
                    {item.id === 'beauty' ? (
                      <CheckCircle className="size-4" aria-hidden="true" />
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
                          ? 'border-[#D8A48F] bg-[#231F23]'
                          : 'border-[#27302A] bg-[#1A181A] hover:border-[#49574E]'
                      }`}
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <span className="inline-flex items-center gap-2 font-archivo text-lg font-bold text-white">
                          <CheckCircle
                            className={`size-5 shrink-0 ${active ? 'text-[#D8A48F]' : 'text-[#556359]'}`}
                            aria-hidden="true"
                          />
                          {item.name}
                        </span>
                        <span className="text-base font-bold text-[#D8A48F] tabular-nums">
                          {formatRupiah(item.price)}
                        </span>
                      </div>
                      <p className="mt-2 text-sm leading-relaxed text-[#A7B2AA]">{item.note}</p>
                      <p className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#CFD8D1]">
                        <Clock className="size-4 text-[#D8A48F]" aria-hidden="true" />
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
                className="rounded-md border border-[#2C362F] bg-[#1A181A] p-6 sm:p-7"
              >
                <h3 className="flex items-center gap-2 font-archivo text-xl font-bold text-white">
                  <CalendarCheck className="size-5 text-[#D8A48F]" aria-hidden="true" />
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
                        className="mt-1.5 w-full rounded-md border border-[#354139] bg-[#111011] px-3 py-2.5 text-sm text-white"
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
                        className="mt-1.5 w-full rounded-md border border-[#354139] bg-[#111011] px-3 py-2.5 text-sm text-white"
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
                                ? 'border-[#D8A48F] bg-[#D8A48F] text-[#111011]'
                                : 'border-[#354139] bg-[#111011] text-[#DDE3DD] hover:border-[#D8A48F]'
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
                      className="mt-1.5 w-full rounded-md border border-[#354139] bg-[#111011] px-3.5 py-2.5 text-sm text-white placeholder:text-[#7E8C82]"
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
                    <span className="font-archivo text-2xl font-extrabold text-[#D8A48F] tabular-nums">
                      {formatRupiah(total)}
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-2.5">
                    <button
                      type="submit"
                      className="inline-flex min-h-11 items-center justify-center rounded-md border border-[#354139] bg-[#111011] px-4 text-xs font-bold text-white hover:border-[#D8A48F] active:scale-[0.98]"
                    >
                      Cek Data
                    </button>
                    <WhatsAppLink
                      previewOnEmpty
                      message={waMessage}
                      className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-md bg-[#D8A48F] px-5 text-xs font-extrabold text-[#111011] transition-base hover:bg-[#E5B8A5] active:scale-[0.98]"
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

      <DemoProofSection config={demoConversion.salon} />

      <footer className="border-t border-[#27302A] bg-[#101311] py-8 text-xs text-[#A7B2AA]">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p className="inline-flex items-center gap-1.5 font-semibold text-white">
            <MapPin className="size-4 text-[#D8A48F]" aria-hidden="true" />
            Atelier Rapi · Buka Selasa - Minggu 10.00 - 20.30 WIB
          </p>
          <p>Contoh konsep website barbershop, salon &amp; beauty studio oleh Web by Aga.</p>
        </div>
      </footer>
    </div>
  );
}
