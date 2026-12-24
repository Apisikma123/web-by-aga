import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import { WarningCircle, ArrowRight, ArrowUpRight, Check, CheckCircle, ClipboardText, Copy, Info, InstagramLogo } from '@phosphor-icons/react';
import { Link, useSearchParams } from 'react-router-dom';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { Container } from '../components/ui/Container';
import { Icon3DBadge } from '../components/ui/Icon3DBadge';
import { WhatsAppLink } from '../components/ui/WhatsAppLink';
import { btn } from '../components/ui/button';
import { buildWhatsAppUrl, hasWhatsAppConfigured, siteConfig } from '../config/site';
import { formatRupiah, pricingPackages } from '../data/pricing';
import { getRouteSeo } from '../data/seo';
import { trackEvent } from '../lib/analytics';
import { getStandardBundle } from '../lib/calculator';

interface IdInquiryValues {
  name: string;
  businessName: string;
  email: string;
  city: string;
  service: string;
  description: string;
  budget: string;
  timeline: string;
}

type FieldKey = keyof IdInquiryValues;
type FieldErrors = Partial<Record<FieldKey, string>>;

interface ServiceOption {
  readonly value: string;
  readonly label: string;
  readonly tip: string;
  readonly placeholder: string;
}

const timelineOptions = [
  'Fleksibel / tahap rencana',
  '2 sampai 4 minggu',
  '1 sampai 2 bulan',
  '3+ bulan',
] as const;

function buildServiceOptions(): readonly ServiceOption[] {
  const pkgTipMap: Readonly<Record<string, { tip: string; placeholder: string }>> = {
    PKG_WEB_MINI: {
      tip: 'Cocok untuk usaha jasa/lokal yang butuh 1 halaman ringkas (maks. 5 layanan teks + Pin Maps & QR + WA, tanpa galeri/booking/SEO).',
      placeholder:
        '1) Jenis usaha: Servis AC panggilan.\n2) Tujuan: Agar pelanggan lihat layanan & area sebelum WA.\n3) Isi: 5 layanan utama, jam operasional, kota.\n4) Aksi pengunjung: Langsung chat WhatsApp.\n5) Referensi: Belum ada / link IG...',
    },
    PKG_MENU_DIGITAL: {
      tip: 'Cocok untuk kafe/resto yang ingin menu rapi (maks. 25 item) dan QR meja siap cetak.',
      placeholder:
        '1) Jenis usaha: Kedai kopi & bakery.\n2) Tujuan: Menu mudah dibuka lewat HP & QR meja.\n3) Isi: ~20 minuman & makanan beserta harga.\n4) Aksi pengunjung: Pilih menu lalu pesan via WA.\n5) Referensi: Instagram @...',
    },
    PKG_BOOKING_LITE: {
      tip: 'Cocok untuk salon, klinik ringan, atau jasa panggilan dengan form WA statis (tanpa kunci jadwal database otomatis).',
      placeholder:
        '1) Jenis usaha: Salon kecantikan.\n2) Tujuan: Pelanggan kirim permintaan jadwal rapi.\n3) Isi: Maks. 8 layanan utama & harga.\n4) Aksi pengunjung: Isi form jadwal lalu lanjut ke WA.\n5) Referensi: ...',
    },
    PKG_PROFIL_USAHA: {
      tip: 'Cocok untuk CV, PT, kontraktor, atau bisnis jasa yang butuh profil perusahaan 1 halaman lebih lengkap.',
      placeholder:
        '1) Jenis usaha: CV kontraktor / konsultan.\n2) Tujuan: Memperjelas profil usaha & layanan.\n3) Isi: Tentang usaha, keunggulan, maks. 6 layanan.\n4) Aksi pengunjung: Menghubungi admin via WA.\n5) Referensi: ...',
    },
    PKG_PORTOFOLIO: {
      tip: 'Cocok untuk arsitek, studio, fotografer, atau kontraktor (maks. 12 proyek foto).',
      placeholder:
        '1) Jenis usaha: Studio interior / fotografi.\n2) Tujuan: Menampilkan hasil kerja dengan rapi.\n3) Isi: ~10 proyek terbaru beserta deskripsi singkat.\n4) Aksi pengunjung: Mengirim pertanyaan proyek via WA.\n5) Referensi: ...',
    },
    PKG_KATALOG_PRODUK: {
      tip: 'Cocok untuk toko fashion, retail, atau supplier yang ingin menampilkan maks. 20 produk + filter & tombol WA.',
      placeholder:
        '1) Jenis usaha: Toko fashion / supplier alat.\n2) Tujuan: Pembeli cek katalog sebelum chat admin.\n3) Isi: ~18 produk, kategori, varian atau spek singkat.\n4) Aksi pengunjung: Tanya ketersediaan/order via WA.\n5) Referensi: ...',
    },
    PKG_KOST_RENTAL: {
      tip: 'Cocok untuk usaha kost, sewa kendaraan, atau alat dengan info unit & konfirmasi manual via WA.',
      placeholder:
        '1) Jenis usaha: Rental mobil / kost bulanan.\n2) Tujuan: Menampilkan pilihan unit & syarat sewa.\n3) Isi: Tipe unit, kapasitas, tarif, area layanan.\n4) Aksi pengunjung: Cek ketersediaan manual via WA.\n5) Referensi: ...',
    },
    PKG_DIGITAL_LENGKAP: {
      tip: 'Multi-bagian lengkap (maks. 15 proyek, Pin Maps & QR, 4x revisi minor gratis). Belum termasuk SEO & form booking.',
      placeholder:
        '1) Jenis usaha: Bisnis layanan & katalog berkembang.\n2) Tujuan: Tampilan profesional menyeluruh.\n3) Isi: Profil, layanan, galeri proyek, kontak.\n4) Aksi pengunjung: Lihat info lengkap lalu chat WA.\n5) Referensi: ...',
    },
    PKG_CUSTOM_APP: {
      tip: 'Untuk sistem dengan login, database, booking anti-nabrak, atau toko online/checkout (wajib Server Pro cPanel & spesifikasi tertulis).',
      placeholder:
        '1) Jenis usaha: Operasional multi-cabang / toko online.\n2) Tujuan: Mengganti catatan manual menjadi sistem web.\n3) Isi: Data pesanan, pengguna/role, laporan.\n4) Aksi pengunjung: Login, transaksi, atau pantau status.\n5) Referensi: Alur kerja saat ini...',
    },
  };

  const pkgOptions: ServiceOption[] = pricingPackages.map((pkg) => {
    const bundle = getStandardBundle(pkg.id);
    const totalLabel = pkg.startingFrom
      ? `Mulai ${formatRupiah(bundle.firstYearTotal)}`
      : formatRupiah(bundle.firstYearTotal);
    const helper = pkgTipMap[pkg.id] ?? {
      tip: 'Ceritakan kebutuhan usaha Anda dengan bahasa sederhana.',
      placeholder:
        '1) Jenis usaha: ...\n2) Tujuan website: ...\n3) Info/produk/layanan: ...\n4) Aksi pengunjung: ...\n5) Referensi (jika ada): ...',
    };
    return {
      value: pkg.id,
      label: `${pkg.name} (${totalLabel})`,
      tip: helper.tip,
      placeholder: helper.placeholder,
    };
  });

  pkgOptions.push({
    value: 'BELUM_YAKIN',
    label: 'Belum yakin / Minta rekomendasi paket yang pas',
    tip: 'Tidak perlu istilah teknis. Ceritakan saja jenis usaha dan apa yang ingin Anda rapikan secara online.',
    placeholder:
      '1) Jenis usaha: ...\n2) Tujuan website: ...\n3) Info/layanan/produk yang perlu tampil: ...\n4) Apa yang pengunjung lakukan: ...\n5) Website/Instagram saat ini: ...',
  });

  return pkgOptions;
}

function validateField(key: FieldKey, v: IdInquiryValues): string | undefined {
  switch (key) {
    case 'name':
      return v.name.trim().length < 2 ? 'Masukkan nama Anda (minimal 2 karakter).' : undefined;
    case 'email':
      return v.email.trim().length > 0 && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())
        ? 'Masukkan alamat email yang valid atau kosongkan kolom ini.'
        : undefined;
    case 'city':
      return v.city.trim().length < 2 ? 'Masukkan kota atau wilayah usaha Anda.' : undefined;
    case 'service':
      return !v.service ? 'Pilih layanan atau paket yang paling mendekati.' : undefined;
    case 'description':
      return v.description.trim().length < 20
        ? 'Ceritakan kebutuhan usaha Anda minimal 20 karakter.'
        : undefined;
    default:
      return undefined;
  }
}

function validateAll(v: IdInquiryValues): FieldErrors {
  const errs: FieldErrors = {};
  const requiredKeys: readonly FieldKey[] = ['name', 'email', 'city', 'service', 'description'];
  for (const k of requiredKeys) {
    const msg = validateField(k, v);
    if (msg) errs[k] = msg;
  }
  return errs;
}

export default function IdInquiryPage() {
  const meta = getRouteSeo('/id/inquiry');
  const [searchParams] = useSearchParams();
  const options = useMemo(() => buildServiceOptions(), []);
  const paramPaket = searchParams.get('paket') ?? searchParams.get('service') ?? '';
  const initialService = options.some((o) => o.value === paramPaket) ? paramPaket : 'BELUM_YAKIN';

  const [values, setValues] = useState<IdInquiryValues>({
    name: '',
    businessName: '',
    email: '',
    city: '',
    service: initialService,
    description: '',
    budget: '',
    timeline: '',
  });
  const [touched, setTouched] = useState<Partial<Record<FieldKey, boolean>>>({});
  const [errors, setErrors] = useState<FieldErrors>({});
  const [preparedBrief, setPreparedBrief] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const briefRef = useRef<HTMLDivElement>(null);
  const startedRef = useRef(false);

  useEffect(() => {
    if (options.some((o) => o.value === paramPaket)) {
      setValues((prev) => ({ ...prev, service: paramPaket }));
    }
  }, [options, paramPaket]);

  const setField = (key: FieldKey, val: string) => {
    if (!startedRef.current) {
      startedRef.current = true;
      trackEvent('inquiry_form_start', { service: values.service, location: '/id/inquiry' });
    }
    const next = { ...values, [key]: val };
    setValues(next);
    if (errors[key] || touched[key]) {
      const msg = validateField(key, next);
      setErrors((prev) => {
        const copy = { ...prev };
        if (msg) copy[key] = msg;
        else delete copy[key];
        return copy;
      });
    }
  };

  const handleBlur = (key: FieldKey) => {
    setTouched((prev) => ({ ...prev, [key]: true }));
    const msg = validateField(key, values);
    setErrors((prev) => {
      const copy = { ...prev };
      if (msg) copy[key] = msg;
      else delete copy[key];
      return copy;
    });
  };

  const isFieldValid = (key: FieldKey): boolean =>
    Boolean(touched[key] && !errors[key] && values[key].trim().length > 0 && !validateField(key, values));

  const buildBrief = (v: IdInquiryValues): string => {
    const svcLabel = options.find((o) => o.value === v.service)?.label ?? v.service;
    const lines = [
      'RINGKASAN KEBUTUHAN WEBSITE: WEB BY AGA',
      '----------------------------------------',
      `Nama: ${v.name.trim()}`,
    ];
    if (v.businessName.trim()) lines.push(`Nama Usaha: ${v.businessName.trim()}`);
    if (v.email.trim()) lines.push(`Email: ${v.email.trim()}`);
    lines.push(`Kota/Wilayah: ${v.city.trim()}`);
    lines.push(`Paket/Kebutuhan: ${svcLabel}`);
    if (v.budget.trim()) lines.push(`Perkiraan Anggaran: ${v.budget.trim()}`);
    if (v.timeline) lines.push(`Target Waktu: ${v.timeline}`);
    lines.push('', 'Cerita Kebutuhan Usaha:', v.description.trim());
    return lines.join('\n');
  };

  const validateAndPrepare = (): string | null => {
    const nextErrors = validateAll(values);
    setTouched({ name: true, email: true, city: true, service: true, description: true });
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setPreparedBrief(null);
      return null;
    }
    const brief = buildBrief(values);
    setErrors({});
    setPreparedBrief(brief);
    return brief;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setCopied(false);
    const brief = validateAndPrepare();
    if (!brief) return;

    const waHref = buildWhatsAppUrl(brief);
    if (waHref && typeof window !== 'undefined') {
      const opened = window.open(waHref, '_blank', 'noopener,noreferrer');
      if (opened) {
        trackEvent('whatsapp_click', { label: 'ID Inquiry Continue to WhatsApp', location: '/id/inquiry' });
      }
    }

    window.requestAnimationFrame(() => {
      briefRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
  };

  const handleCopy = async () => {
    const text = preparedBrief ?? validateAndPrepare();
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      trackEvent('brief_copied_or_downloaded', { service: values.service, action: 'copy' });
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const activeOpt = options.find((o) => o.value === values.service) ?? options[options.length - 1]!;
  const errorEntries = Object.entries(errors);
  const waReady = hasWhatsAppConfigured();

  return (
    <div className="overflow-x-clip bg-paper text-ink">
      <section className="border-b border-white/10 bg-[#06181e] pb-12 pt-24 text-white sm:pb-16 sm:pt-28">
        <Container>
          <Breadcrumbs items={meta.breadcrumbs} dark />
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#e7c37e]">
            Penyusun Ringkasan Proyek WhatsApp
          </p>
          <h1 className="font-display mt-3 max-w-4xl text-balance text-3xl font-bold leading-[1.08] tracking-[-0.025em] text-white sm:text-5xl">
            Siapkan ringkasan usaha Anda, lalu lanjutkan ke WhatsApp.
          </h1>
          <p className="mt-4 max-w-[62ch] text-sm leading-relaxed text-white/85 sm:text-base">
            Isi pertanyaan singkat dengan bahasa sehari-hari (tanpa istilah teknis) agar kami bisa menyarankan paket yang paling sesuai dan menyiapkan rincian biaya tertulis lewat WhatsApp resmi Web by Aga.
          </p>
        </Container>
      </section>

      <section className="py-14 sm:py-18">
        <Container className="grid gap-10 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl border border-ink/14 bg-white p-6 shadow-soft sm:p-8"
            >
              <div className="flex items-start gap-3.5 rounded-xl border border-forest/20 bg-mist p-4 text-xs leading-relaxed text-ink">
                <Icon3DBadge icon={ClipboardText} tone="petrol" size="sm" />
                <p className="pt-0.5">
                  <strong>Cara Kerjanya:</strong> Ringkasan disusun langsung di browser Anda tanpa menyimpan data di server atau mengirim otomatis. Saat Anda klik <strong>Lanjutkan ke WhatsApp</strong>, pesan siap ditinjau dan Anda sendiri yang menekan <strong>Kirim</strong>.
                </p>
              </div>

              {errorEntries.length > 0 && (
                <div
                  role="alert"
                  aria-live="assertive"
                  className="mt-4 rounded-xl border border-[#9f1239]/30 bg-[#fff1f2] p-4 text-xs text-[#881337]"
                >
                  <p className="flex items-center gap-1.5 font-bold">
                    <WarningCircle className="size-4" aria-hidden="true" />
                    Periksa {errorEntries.length} kolom wajib berikut:
                  </p>
                  <ul className="mt-1.5 list-disc space-y-0.5 pl-5">
                    {errorEntries.map(([key, msg]) => (
                      <li key={key}>{msg}</li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <label htmlFor="id-inq-name" className="block text-xs font-bold text-ink">
                      Nama Anda <span className="text-accent">*</span>
                    </label>
                    {isFieldValid('name') && (
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-forest">
                        <CheckCircle className="size-3.5" aria-hidden="true" /> OK
                      </span>
                    )}
                  </div>
                  <input
                    id="id-inq-name"
                    type="text"
                    required
                    value={values.name}
                    onChange={(e) => setField('name', e.target.value)}
                    onBlur={() => handleBlur('name')}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'id-err-name' : undefined}
                    placeholder="Contoh: Budi Santoso"
                    className={`mt-1.5 min-h-11 w-full rounded-xl border bg-paper px-3.5 text-sm text-ink placeholder:text-ink-muted/75 ${
                      errors.name ? 'border-[#9f1239]' : 'border-line'
                    }`}
                  />
                  {errors.name && (
                    <p id="id-err-name" className="mt-1 text-xs font-semibold text-[#9f1239]">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <div className="flex items-center justify-between gap-2">
                    <label htmlFor="id-inq-email" className="block text-xs font-bold text-ink">
                      Email <span className="font-normal text-ink-muted">(Opsional)</span>
                    </label>
                    {isFieldValid('email') && (
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-forest">
                        <CheckCircle className="size-3.5" aria-hidden="true" /> OK
                      </span>
                    )}
                  </div>
                  <input
                    id="id-inq-email"
                    type="email"
                    value={values.email}
                    onChange={(e) => setField('email', e.target.value)}
                    onBlur={() => handleBlur('email')}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'id-err-email' : undefined}
                    placeholder="nama@usaha.com (opsional)"
                    className={`mt-1.5 min-h-11 w-full rounded-xl border bg-paper px-3.5 text-sm text-ink placeholder:text-ink-muted/75 ${
                      errors.email ? 'border-[#9f1239]' : 'border-line'
                    }`}
                  />
                  {errors.email && (
                    <p id="id-err-email" className="mt-1 text-xs font-semibold text-[#9f1239]">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <div className="flex items-center justify-between gap-2">
                    <label htmlFor="id-inq-city" className="block text-xs font-bold text-ink">
                      Kota / Wilayah Usaha <span className="text-accent">*</span>
                    </label>
                    {isFieldValid('city') && (
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-forest">
                        <CheckCircle className="size-3.5" aria-hidden="true" /> OK
                      </span>
                    )}
                  </div>
                  <input
                    id="id-inq-city"
                    type="text"
                    required
                    value={values.city}
                    onChange={(e) => setField('city', e.target.value)}
                    onBlur={() => handleBlur('city')}
                    aria-invalid={Boolean(errors.city)}
                    aria-describedby={errors.city ? 'id-err-city' : undefined}
                    placeholder="Contoh: Bandung, Surabaya, Bekasi"
                    className={`mt-1.5 min-h-11 w-full rounded-xl border bg-paper px-3.5 text-sm text-ink placeholder:text-ink-muted/75 ${
                      errors.city ? 'border-[#9f1239]' : 'border-line'
                    }`}
                  />
                  {errors.city && (
                    <p id="id-err-city" className="mt-1 text-xs font-semibold text-[#9f1239]">
                      {errors.city}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="id-inq-business" className="block text-xs font-bold text-ink">
                    Nama Usaha <span className="font-normal text-ink-muted">(Opsional)</span>
                  </label>
                  <input
                    id="id-inq-business"
                    type="text"
                    value={values.businessName}
                    onChange={(e) => setField('businessName', e.target.value)}
                    placeholder="Contoh: CV Maju Jaya Teknik"
                    className="mt-1.5 min-h-11 w-full rounded-xl border border-line bg-paper px-3.5 text-sm text-ink placeholder:text-ink-muted/75"
                  />
                </div>
              </div>

              <div className="mt-5">
                <label htmlFor="id-inq-service" className="block text-xs font-bold text-ink">
                  Paket / Kebutuhan Website <span className="text-accent">*</span>
                </label>
                <select
                  id="id-inq-service"
                  required
                  value={values.service}
                  onChange={(e) => setField('service', e.target.value)}
                  onBlur={() => handleBlur('service')}
                  aria-invalid={Boolean(errors.service)}
                  aria-describedby={errors.service ? 'id-err-service' : undefined}
                  className="mt-1.5 min-h-11 w-full rounded-xl border border-line bg-paper px-3.5 text-sm text-ink"
                >
                  {options.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
                {errors.service && (
                  <p id="id-err-service" className="mt-1 text-xs font-semibold text-[#9f1239]">
                    {errors.service}
                  </p>
                )}
              </div>

              <div className="mt-5">
                <div className="flex items-center justify-between gap-2">
                  <label htmlFor="id-inq-desc" className="block text-xs font-bold text-ink">
                    Ceritakan Kebutuhan Usaha Anda <span className="text-accent">*</span>
                  </label>
                  {isFieldValid('description') && (
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-forest">
                      <CheckCircle className="size-3.5" aria-hidden="true" /> OK
                    </span>
                  )}
                </div>
                <div id="id-desc-helper" className="mt-1.5 rounded-xl border border-line bg-mist px-3.5 py-2.5 text-[11px] leading-relaxed text-ink-muted">
                  <p className="font-semibold text-ink">Cukup tulis 3 hal singkat (tanpa istilah teknis):</p>
                  <ul className="mt-1 list-disc space-y-0.5 pl-4">
                    <li>Jenis usaha dan layanan/produk utama Anda.</li>
                    <li>Hal yang ingin pengunjung lakukan (misal chat WA, lihat menu/katalog, atau cek lokasi).</li>
                    <li>Tautan Instagram/website lama jika sudah ada.</li>
                  </ul>
                  <p className="mt-1.5 border-t border-line pt-1.5 text-forest">{activeOpt.tip}</p>
                </div>
                <textarea
                  id="id-inq-desc"
                  required
                  rows={6}
                  value={values.description}
                  onChange={(e) => setField('description', e.target.value)}
                  onBlur={() => handleBlur('description')}
                  aria-invalid={Boolean(errors.description)}
                  aria-describedby={errors.description ? 'id-desc-helper id-err-desc' : 'id-desc-helper'}
                  placeholder={activeOpt.placeholder}
                  className={`mt-2 w-full rounded-xl border bg-paper p-3.5 text-sm text-ink placeholder:text-ink-muted/75 ${
                    errors.description ? 'border-[#9f1239]' : 'border-line'
                  }`}
                />
                {errors.description && (
                  <p id="id-err-desc" className="mt-1 text-xs font-semibold text-[#9f1239]">
                    {errors.description}
                  </p>
                )}
              </div>

              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="id-inq-budget" className="block text-xs font-bold text-ink">
                    Perkiraan Anggaran <span className="font-normal text-ink-muted">(Opsional)</span>
                  </label>
                  <input
                    id="id-inq-budget"
                    type="text"
                    value={values.budget}
                    onChange={(e) => setField('budget', e.target.value)}
                    placeholder="Contoh: Rp490.000 - Rp700.000"
                    className="mt-1.5 min-h-11 w-full rounded-xl border border-line bg-paper px-3.5 text-sm text-ink placeholder:text-ink-muted/75"
                  />
                </div>

                <div>
                  <label htmlFor="id-inq-timeline" className="block text-xs font-bold text-ink">
                    Target Waktu <span className="font-normal text-ink-muted">(Opsional)</span>
                  </label>
                  <select
                    id="id-inq-timeline"
                    value={values.timeline}
                    onChange={(e) => setField('timeline', e.target.value)}
                    className="mt-1.5 min-h-11 w-full rounded-xl border border-line bg-paper px-3.5 text-sm text-ink"
                  >
                    <option value="">Pilih target waktu (opsional)</option>
                    {timelineOptions.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                  <p className="mt-1 text-[11px] text-ink-muted">
                    Jadwal pengerjaan pasti disepakati tertulis setelah materi usaha lengkap dan DP 50% terverifikasi.
                  </p>
                </div>
              </div>

              <p className="mt-5 rounded-xl border border-line bg-mist px-4 py-3 text-xs leading-relaxed text-ink">
                <strong>Catatan Sebelum Melanjutkan:</strong> Form ini hanya menyusun ringkasan pesan secara lokal di browser (tidak disimpan ke database). Ini <strong>bukan</strong> kontrak, tagihan, atau jadwal kerja otomatis. Gunakan <strong>Salin Ringkasan</strong> jika ingin menempelkan pesan ke WhatsApp atau Instagram DM secara manual. DP 50% baru diminta setelah ruang lingkup, total harga, dan jadwal disepakati tertulis. Lihat{' '}
                <Link to="/id/privacy" className="font-semibold text-forest underline hover:text-accent">
                  Pemberitahuan Privasi
                </Link>{' '}
                dan{' '}
                <Link to="/id/terms" className="font-semibold text-forest underline hover:text-accent">
                  Ketentuan Penggunaan Situs
                </Link>
                .
              </p>

              <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                <button type="submit" className={btn('forest', 'min-h-12 flex-1 text-sm font-bold')}>
                  <img src="/icons/brands/whatsapp-white.svg" alt="" width={18} height={18} aria-hidden="true" className="size-4.5" />
                  Lanjutkan ke WhatsApp
                  <ArrowRight className="size-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={handleCopy}
                  className={btn('outline', 'min-h-12 text-xs font-semibold sm:px-5')}
                >
                  {copied ? <Check className="size-4" aria-hidden="true" /> : <Copy className="size-4" aria-hidden="true" />}
                  {copied ? 'Ringkasan Disalin' : 'Salin Ringkasan'}
                </button>
              </div>
            </form>
          </div>

          <aside className="min-w-0 lg:col-span-5">
            {preparedBrief ? (
              <div
                ref={briefRef}
                role="region"
                aria-label="Ringkasan pesan WhatsApp siap dikirim"
                className="min-w-0 rounded-2xl border border-forest/25 bg-white p-5 shadow-float sm:p-6"
              >
                <p className="inline-flex items-center gap-1.5 rounded-full bg-mist px-3 py-1 text-xs font-bold text-forest">
                  <Info className="size-4" aria-hidden="true" />
                  Pesan Siap Ditinjau di WhatsApp
                </p>
                <h2 className="font-display mt-3 text-xl font-bold text-ink">
                  Cek pesan sebelum menekan Kirim
                </h2>
                <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">
                  Tidak ada pesan terkirim otomatis. Periksa ringkasan di bawah, buka WhatsApp, lalu tekan <strong>Kirim</strong> secara manual.
                </p>
                <pre className="mt-4 max-h-72 overflow-y-auto whitespace-pre-wrap break-words rounded-xl border border-line bg-paper p-4 font-sans text-xs leading-relaxed text-ink">
                  {preparedBrief}
                </pre>
                <div className="mt-4 flex flex-col gap-2.5">
                  {waReady && (
                    <WhatsAppLink
                      message={preparedBrief}
                      trackLabel="ID Inquiry Brief Continue to WhatsApp"
                      className={btn('forest', 'min-h-12 w-full text-xs font-bold sm:text-sm')}
                    >
                      <img src="/icons/brands/whatsapp-white.svg" alt="" width={18} height={18} aria-hidden="true" className="size-4.5" />
                      Lanjutkan ke WhatsApp
                      <ArrowUpRight className="size-4" aria-hidden="true" />
                    </WhatsAppLink>
                  )}
                  <button
                    type="button"
                    onClick={handleCopy}
                    className={btn('outline', 'min-h-11 w-full text-xs font-semibold')}
                  >
                    {copied ? <Check className="size-4" aria-hidden="true" /> : <Copy className="size-4" aria-hidden="true" />}
                    {copied ? 'Ringkasan Disalin' : 'Salin Ringkasan'}
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-5">
                <div className="rounded-2xl border border-line bg-mist p-6">
                  <h2 className="font-display text-xl font-bold text-ink">Alur Setelah Anda Mengirim Pesan</h2>
                  <ol className="mt-4 space-y-3 text-xs leading-relaxed text-ink-muted sm:text-sm">
                    <li>
                      <strong className="text-ink">1. Cek kesesuaian paket:</strong> Kami pastikan apakah paket Rp200.000-Rp700.000 cukup atau butuh penawaran custom.
                    </li>
                    <li>
                      <strong className="text-ink">2. Rincian tertulis:</strong> Batas fitur, revisi, total harga tahun pertama, dan jadwal disepakati dulu.
                    </li>
                    <li>
                      <strong className="text-ink">3. Skema bayar 50/50:</strong> DP 50% di awal dari total investasi setelah sepakat, sisa 50% sebelum website online.
                    </li>
                  </ol>
                </div>
                <div className="rounded-2xl border border-line bg-white p-6">
                  <h3 className="font-display text-base font-bold text-ink">Kontak Resmi Lainnya</h3>
                  <div className="mt-4 flex flex-col gap-2.5">
                    {waReady && (
                      <WhatsAppLink
                        message="Halo Aga, saya ingin konsultasi pembuatan website untuk usaha saya."
                        trackLabel="ID Inquiry Sidebar Direct WA"
                        className={btn('forest', 'min-h-11 w-full justify-between px-4 text-xs font-bold')}
                      >
                        <span className="inline-flex min-w-0 items-center gap-2 truncate">
                          <img src="/icons/brands/whatsapp-white.svg" alt="" width={16} height={16} aria-hidden="true" className="size-4 shrink-0" />
                          <span className="truncate">Chat WhatsApp Langsung</span>
                        </span>
                        <ArrowUpRight className="size-4 shrink-0" aria-hidden="true" />
                      </WhatsAppLink>
                    )}
                    <a
                      href={siteConfig.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={btn('outline', 'min-h-11 w-full justify-between px-4 text-xs font-semibold')}
                    >
                      <span className="inline-flex min-w-0 items-center gap-2 truncate">
                        <InstagramLogo className="size-4 shrink-0" aria-hidden="true" />
                        <span className="truncate">Instagram (@website_by_aga)</span>
                      </span>
                      <ArrowUpRight className="size-4 shrink-0" aria-hidden="true" />
                    </a>
                  </div>
                  <p className="mt-4 text-[11px] text-ink-muted">
                    Lihat dulu{' '}
                    <Link to="/harga-pembuatan-website" className="font-semibold text-forest underline">
                      Daftar Harga Lengkap
                    </Link>{' '}
                    atau{' '}
                    <Link to="/id#contoh" className="font-semibold text-forest underline">
                      Contoh Demo Konsep
                    </Link>
                    .
                  </p>
                </div>
              </div>
            )}
          </aside>
        </Container>
      </section>
    </div>
  );
}
