import { CalendarDays, CheckCircle2, Clock, MapPin, ShieldCheck, Stethoscope } from 'lucide-react';
import { useEffect, useState, type FormEvent } from 'react';
import { DemoBar } from '../../components/ui/DemoBar';
import { WhatsAppLink } from '../../components/ui/WhatsAppLink';

interface DentalService {
  readonly id: string;
  readonly name: string;
  readonly duration: string;
  readonly price: number;
  readonly desc: string;
}

const services: readonly DentalService[] = [
  {
    id: 'scaling',
    name: 'Scaling & Polishing Gigi',
    duration: '45 menit',
    price: 250000,
    desc: 'Pembersihan karang gigi menyeluruh rahang atas dan bawah dengan alat ultrasonik nyaman.',
  },
  {
    id: 'tambal',
    name: 'Tambal Gigi Estetik',
    duration: '45 menit',
    price: 300000,
    desc: 'Tambalan komposit sewarna gigi asli untuk gigi berlubang ringan hingga sedang.',
  },
  {
    id: 'bleaching',
    name: 'In-Office Teeth Whitening',
    duration: '75 menit',
    price: 1250000,
    desc: 'Perawatan pencerahan warna gigi terpantau dokter dengan gel ramah gigi sensitif.',
  },
  {
    id: 'konsultasi-behel',
    name: 'Konsultasi & Rencana Ortodonti',
    duration: '30 menit',
    price: 150000,
    desc: 'Pemeriksaan susunan gigi dan rekomendasi perawatan behel atau aligner transparan.',
  },
];

const slots = ['09:00', '10:30', '13:00', '14:30', '16:00', '18:30'] as const;
const doctors = ['drg. Nadia Pratama', 'drg. Bima Santoso', 'Dokter yang tersedia'] as const;

export default function BookingDemo() {
  const [serviceId, setServiceId] = useState<string>(services[0]!.id);
  const [date, setDate] = useState<string>('2026-12-08');
  const [slot, setSlot] = useState<string>(slots[1]);
  const [doctor, setDoctor] = useState<string>(doctors[0]);
  const [patientName, setPatientName] = useState('');
  const [patientPhone, setPatientPhone] = useState('');
  const [error, setError] = useState('');
  const [confirmed, setConfirmed] = useState(false);

  useEffect(() => {
    document.title = 'Klinik Gigi Senyum Prima | Demo Booking WhatsApp Lite | Web by Aga';
  }, []);

  const currentService = services.find((s) => s.id === serviceId) ?? services[0]!;

  const handleValidate = (e: FormEvent) => {
    e.preventDefault();
    if (patientName.trim().length < 2) {
      setError('Mohon isi nama pasien minimal 2 huruf.');
      setConfirmed(false);
      return;
    }
    if (!/^[0-9+\s-]{9,16}$/.test(patientPhone.trim())) {
      setError('Mohon masukkan nomor WhatsApp aktif (contoh: 081234567890).');
      setConfirmed(false);
      return;
    }
    setError('');
    setConfirmed(true);
  };

  const waSummary = `Halo Klinik Gigi Senyum Prima (Demo Booking WA Lite),\n- Pasien: ${
    patientName.trim() || 'Pasien Baru'
  }\n- No. WA: ${patientPhone.trim() || '-'}\n- Layanan: ${currentService.name} (Rp${currentService.price.toLocaleString(
    'id-ID'
  )})\n- Jadwal: ${date} pukul ${slot} WIB\n- Dokter: ${doctor}`;

  return (
    <div className="min-h-screen bg-[#F5F8FC] font-sans text-[#0F172A]">
      <DemoBar title="Klinik Gigi Senyum Prima (Booking WhatsApp Lite)" />

      {/* Top Clinical Header */}
      <header className="border-b border-[#DCE5F0] bg-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-8">
          <div className="flex items-center gap-3">
            <span className="grid size-10 place-items-center rounded-xl bg-[#0F4C81] text-white">
              <Stethoscope className="size-5" aria-hidden="true" />
            </span>
            <div>
              <p className="font-display text-base font-bold tracking-tight text-[#0F172A]">Klinik Gigi Senyum Prima</p>
              <p className="text-xs text-[#475569]">Senin - Sabtu · 09.00 - 20.00 WIB</p>
            </div>
          </div>

          <div className="hidden items-center gap-6 text-xs font-semibold text-[#334155] md:flex">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="size-4 text-[#0F4C81]" aria-hidden="true" />
              Sterilisasi Autoclave
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="size-4 text-[#0F4C81]" aria-hidden="true" />
              Jl. Iskandar Muda No. 21
            </span>
            <a
              href="#reservasi"
              className="inline-flex min-h-10 items-center rounded-full bg-[#0F4C81] px-5 text-xs font-bold text-white transition-base hover:bg-[#0B3961]"
            >
              Atur Jadwal
            </a>
          </div>
        </div>
      </header>

      {/* Band 1: Serene Architectural Clinical Split Hero */}
      <section className="border-b border-[#DCE5F0] bg-white">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-10 sm:px-8 lg:grid-cols-[1.02fr_0.98fr] lg:gap-14 lg:py-16">
          <div>
            <p className="text-sm font-semibold text-[#0F4C81]">Praktik Dokter Gigi Keluarga & Estetika</p>
            <h1 className="font-display mt-3 text-balance text-4xl font-bold leading-[1.08] tracking-tight text-[#0F172A] sm:text-5xl">
              Perawatan Gigi Tenang & Terjadwal Tanpa Antre Panjang.
            </h1>
            <p className="mt-4 max-w-[52ch] text-base leading-relaxed text-[#475569]">
              Pilih jenis tindakan, cek estimasi tarif dan durasi di depan, lalu kirim jadwal kunjungan Anda langsung ke
              resepsionis lewat WhatsApp.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href="#reservasi"
                className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#0F4C81] px-7 text-sm font-bold text-white transition-base hover:bg-[#0B3961]"
              >
                Pilih Layanan & Jadwal
              </a>
              <span className="inline-flex min-h-12 items-center rounded-full border border-[#D4DFEC] bg-[#F8FBFF] px-5 text-xs font-semibold text-[#334155]">
                Biaya transparan sejak awal
              </span>
            </div>

            <dl className="mt-8 grid grid-cols-3 gap-4 border-t border-[#E5ECF4] pt-6">
              <div>
                <dt className="text-xs text-[#64748B]">Dokter Praktik</dt>
                <dd className="mt-1 text-sm font-bold text-[#0F172A]">2 Dokter Gigi</dd>
              </div>
              <div>
                <dt className="text-xs text-[#64748B]">Ruang Tindakan</dt>
                <dd className="mt-1 text-sm font-bold text-[#0F172A]">Privat & Steril</dd>
              </div>
              <div>
                <dt className="text-xs text-[#64748B]">Konfirmasi</dt>
                <dd className="mt-1 text-sm font-bold text-[#0F4C81]">Otomatis ke WA</dd>
              </div>
            </dl>
          </div>

          <div className="overflow-hidden rounded-3xl border border-[#DCE5F0] bg-[#EDF2F7] shadow-soft">
            <img
              src="/images/demos/booking/clinic.webp"
              alt="Ruang tindakan Klinik Gigi Senyum Prima yang bersih dan tenang"
              className="aspect-[16/10] w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Band 2: Interactive Treatment Picker & Validated Reservation Form */}
      <main id="reservasi" className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:py-16">
        <section aria-labelledby="booking-services-title">
          <p className="text-xs font-bold text-[#0F4C81]">Langkah 1 · Pilih Tindakan</p>
          <h2 id="booking-services-title" className="font-display mt-1.5 text-2xl font-bold tracking-tight sm:text-3xl">
            Daftar Layanan & Estimasi Biaya
          </h2>

          <div className="mt-6 space-y-3">
            {services.map((item) => {
              const active = item.id === currentService.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setServiceId(item.id)}
                  className={`w-full rounded-2xl border p-5 text-left transition-base ${
                    active
                      ? 'border-[#0F4C81] bg-white shadow-soft ring-2 ring-[#0F4C81]/15'
                      : 'border-[#DCE5F0] bg-white/85 hover:border-[#94A3B8]'
                  }`}
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <span className="text-base font-bold text-[#0F172A]">{item.name}</span>
                    <span className="text-base font-bold text-[#0F4C81] tabular-nums">
                      Rp{item.price.toLocaleString('id-ID')}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#475569] sm:text-sm">{item.desc}</p>
                  <p className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#334155]">
                    <Clock className="size-3.5 text-[#0F4C81]" aria-hidden="true" />
                    Estimasi durasi {item.duration}
                  </p>
                </button>
              );
            })}
          </div>
        </section>

        <section
          aria-labelledby="booking-form-title"
          className="rounded-3xl border border-[#DCE5F0] bg-white p-6 shadow-soft sm:p-8 lg:self-start"
        >
          <p className="text-xs font-bold text-[#0F4C81]">Langkah 2 · Pilih Jadwal & Data Pasien</p>
          <h2 id="booking-form-title" className="font-display mt-1 text-xl font-bold text-[#0F172A]">
            Formulir Reservasi
          </h2>

          <form onSubmit={handleValidate} noValidate className="mt-5 space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="bk-date" className="block text-xs font-semibold text-[#334155]">
                  Tanggal Kunjungan
                </label>
                <div className="relative mt-1.5">
                  <CalendarDays
                    className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-[#64748B]"
                    aria-hidden="true"
                  />
                  <input
                    id="bk-date"
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] py-2.5 pl-9 pr-3 text-sm font-medium text-[#0F172A]"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="bk-doctor" className="block text-xs font-semibold text-[#334155]">
                  Pilihan Dokter
                </label>
                <select
                  id="bk-doctor"
                  value={doctor}
                  onChange={(e) => setDoctor(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-3 py-2.5 text-sm font-medium text-[#0F172A]"
                >
                  {doctors.map((d) => (
                    <option key={d} value={d}>
                      {d}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <span className="block text-xs font-semibold text-[#334155]">Pilih Jam Kunjungan (WIB)</span>
              <div className="mt-2 grid grid-cols-3 gap-2">
                {slots.map((s) => {
                  const active = s === slot;
                  return (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setSlot(s)}
                      className={`min-h-10 rounded-xl border text-xs font-bold tabular-nums transition-base ${
                        active
                          ? 'border-[#0F4C81] bg-[#0F4C81] text-white'
                          : 'border-[#CBD5E1] bg-[#F8FAFC] text-[#334155] hover:border-[#0F4C81]'
                      }`}
                    >
                      {s}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="bk-name" className="block text-xs font-semibold text-[#334155]">
                  Nama Lengkap Pasien
                </label>
                <input
                  id="bk-name"
                  type="text"
                  value={patientName}
                  onChange={(e) => {
                    setPatientName(e.target.value);
                    setConfirmed(false);
                  }}
                  placeholder="Nama lengkap Anda"
                  className="mt-1.5 w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-[#64748B]"
                />
              </div>

              <div>
                <label htmlFor="bk-phone" className="block text-xs font-semibold text-[#334155]">
                  Nomor WhatsApp Aktif
                </label>
                <input
                  id="bk-phone"
                  type="tel"
                  value={patientPhone}
                  onChange={(e) => {
                    setPatientPhone(e.target.value);
                    setConfirmed(false);
                  }}
                  placeholder="08xxxxxxxxxx"
                  className="mt-1.5 w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-[#64748B]"
                />
              </div>
            </div>

            {error && (
              <p role="alert" className="rounded-xl border border-[#FECACA] bg-[#FEF2F2] px-3.5 py-2.5 text-xs font-semibold text-[#B91C1C]">
                {error}
              </p>
            )}

            <div className="rounded-2xl border border-[#DCE5F0] bg-[#F8FAFC] p-4 text-xs">
              <p className="font-bold text-[#0F4C81]">Rekap Otomatis ke WhatsApp Admin</p>
              <dl className="mt-2.5 space-y-1.5 text-[#334155]">
                <div className="flex justify-between gap-2">
                  <dt className="text-[#64748B]">Layanan</dt>
                  <dd className="font-semibold text-[#0F172A]">{currentService.name}</dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-[#64748B]">Jadwal</dt>
                  <dd className="font-semibold text-[#0F172A] tabular-nums">
                    {date} · {slot} WIB
                  </dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-[#64748B]">Dokter</dt>
                  <dd className="font-semibold text-[#0F172A]">{doctor}</dd>
                </div>
                <div className="flex justify-between gap-2 border-t border-[#E2E8F0] pt-1.5">
                  <dt className="text-[#64748B]">Estimasi Biaya</dt>
                  <dd className="font-bold text-[#0F4C81] tabular-nums">
                    Rp{currentService.price.toLocaleString('id-ID')}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="flex flex-wrap gap-2.5">
              <button
                type="submit"
                className="inline-flex min-h-11 items-center justify-center rounded-full border border-[#CBD5E1] bg-white px-5 text-xs font-bold text-[#0F172A] transition-base hover:border-[#0F4C81] active:scale-[0.98]"
              >
                Cek Validasi Data
              </button>
              <WhatsAppLink
                previewOnEmpty
                message={waSummary}
                className="inline-flex min-h-11 flex-1 items-center justify-center rounded-full bg-[#0F4C81] px-5 text-xs font-bold text-white transition-base hover:bg-[#0B3961] active:scale-[0.98]"
              >
                Kirim Booking via WhatsApp
              </WhatsAppLink>
            </div>

            {confirmed && (
              <p className="flex items-center gap-2 rounded-xl bg-[#ECFDF5] px-3.5 py-2.5 text-xs font-semibold text-[#047857]">
                <CheckCircle2 className="size-4 shrink-0" aria-hidden="true" />
                Data valid! Klik tombol biru untuk melihat format rekap WhatsApp ke resepsionis.
              </p>
            )}
          </form>
        </section>
      </main>

      <footer className="border-t border-[#DCE5F0] bg-white py-8 text-xs text-[#64748B]">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p className="font-semibold text-[#0F172A]">Klinik Gigi Senyum Prima · Jl. Iskandar Muda No. 21</p>
          <p>Konsep demo Paket Booking WhatsApp Lite buatan Web by Aga.</p>
        </div>
      </footer>
    </div>
  );
}
