import { ArrowRight, CheckCircle, WarningCircle } from '@phosphor-icons/react';
import { Container } from '../ui/Container';

interface BeforeAfterComparisonProps {
  readonly lang: 'id' | 'en';
}

const copyByLang = {
  id: {
    heading: 'Perubahan alur informasi bisnis sebelum dan sesudah punya website.',
    subtitle:
      'Ilustrasi perbandingan alur informasi usaha sehari-hari (bukan klaim tangkapan layar website lama klien).',
    beforeBadge: 'SEBELUM · INFORMASI TERSEBAR',
    beforeTitle: 'Calon pelanggan bingung, admin menjawab hal yang sama berulang kali',
    beforeItems: [
      {
        title: 'Layanan tersebar di chat',
        detail: 'Daftar jasa, syarat, dan estimasi harus diketik ulang atau dikirim satu per satu lewat WhatsApp.',
      },
      {
        title: 'Daftar produk hanya berupa PDF',
        detail: 'File PDF berat di HP, sulit dicari berdasarkan kode SKU, dan cepat kedaluwarsa saat harga berubah.',
      },
      {
        title: 'Foto proyek tercecer',
        detail: 'Dokumentasi hasil kerja tertimbun di galeri HP atau feed media sosial sehingga sulit dicek calon klien.',
      },
      {
        title: 'Calon pelanggan bertanya berulang kali',
        detail: 'Chat masuk masih mentah tanpa tahu wilayah kerja, spesifikasi unit, atau layanan yang sesuai.',
      },
    ],
    afterBadge: 'SESUDAH · WEBSITE TERSTRUKTUR',
    afterTitle: 'Informasi rapi dalam 1 tautan, WhatsApp menerima inquiry yang lebih terarah',
    afterItems: [
      {
        title: 'Layanan tersusun dalam halaman yang jelas',
        detail: 'Jenis jasa, cakupan pekerjaan, dan batasan langsung terbaca dari layar HP dalam hitungan detik.',
      },
      {
        title: 'Katalog dapat dicari',
        detail: 'Pembeli dapat memfilter kategori dan mencari nama/kode produk sebelum menekan tombol pesan.',
      },
      {
        title: 'Dokumentasi proyek mudah diperiksa',
        detail: 'Portofolio dan spesialisasi tertata rapi untuk membantu calon klien menilai kesiapan tim Anda.',
      },
      {
        title: 'Area layanan & kontak mudah ditemukan',
        detail: 'Wilayah operasional, lokasi Maps, dan tombol WhatsApp selalu siap disentuh dengan satu jempol.',
      },
      {
        title: 'WhatsApp menerima inquiry yang lebih terarah',
        detail: 'Calon pelanggan menghubungi admin dengan konteks layanan, produk, atau unit yang sudah dipilih.',
      },
    ],
    disclaimer:
      'Catatan transparansi: perbandingan di atas menggambarkan penataan alur informasi website secara umum, bukan klaim hasil proyek klien tertentu.',
  },
  en: {
    heading: 'How business information changes before and after a structured website.',
    subtitle:
      'Illustrative comparison of day-to-day inquiry workflows (not presented as a client before-redesign screenshot).',
    beforeBadge: 'BEFORE · SCATTERED INFORMATION',
    beforeTitle: 'Prospects stay unsure while your team repeats the same answers',
    beforeItems: [
      {
        title: 'Services buried across chat threads',
        detail: 'Staff retype scope details, service areas, and basic terms in every new message.',
      },
      {
        title: 'Product lists locked in heavy PDFs',
        detail: 'Hard to read on mobile phones, impossible to filter by SKU, and slow to update.',
      },
      {
        title: 'Project photos scattered across feeds',
        detail: 'Past builds get buried in social posts where buyers cannot quickly inspect capabilities.',
      },
      {
        title: 'Repetitive, unqualified inquiries',
        detail: 'Contacts arrive without clarity on unit capacity, service area, or basic requirements.',
      },
    ],
    afterBadge: 'AFTER · STRUCTURED WEBSITE',
    afterTitle: 'Clear presentation in one link, sending better-prepared inquiries to WhatsApp',
    afterItems: [
      {
        title: 'Services organized on clear, scannable pages',
        detail: 'Buyers understand what you offer and who you serve from a phone screen within seconds.',
      },
      {
        title: 'Searchable catalogs and unit directories',
        detail: 'Visitors filter categories and inspect technical specs before requesting a quote.',
      },
      {
        title: 'Verifiable project proof easy to review',
        detail: 'Case documentation and core specialties sit cleanly alongside direct contact actions.',
      },
      {
        title: 'Service areas and contact paths up front',
        detail: 'Coverage, terms, and one-tap inquiry links stay easy to reach without digging.',
      },
      {
        title: 'Focused, structured inquiries on WhatsApp',
        detail: 'Prospects reach out already naming the service, SKU, or equipment unit they need.',
      },
    ],
    disclaimer:
      'Transparency note: this comparison illustrates general information-flow structure and is not a claim of specific client metrics.',
  },
} as const;

export function BeforeAfterComparison({ lang }: BeforeAfterComparisonProps) {
  const c = copyByLang[lang];

  return (
    <section
      id={lang === 'id' ? 'sebelum-sesudah' : 'before-after'}
      className="border-b border-line bg-mist py-12 sm:py-16"
    >
      <Container>
        <div className="max-w-2xl">
          <h2 className="font-display text-balance text-2xl font-bold leading-[1.1] tracking-[-0.025em] text-ink sm:text-4xl">
            {c.heading}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-ink-muted">{c.subtitle}</p>
        </div>

        <div className="mt-7 grid gap-5 lg:grid-cols-12 lg:items-stretch">
          {/* SEBELUM */}
          <article className="flex flex-col rounded-2xl border border-ink/12 bg-white p-5 sm:p-6 lg:col-span-5">
            <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.12em] text-accent">
              <WarningCircle size={16} weight="bold" aria-hidden="true" />
              <span>{c.beforeBadge}</span>
            </div>
            <h3 className="font-display mt-2.5 text-lg font-bold leading-snug text-ink sm:text-xl">
              {c.beforeTitle}
            </h3>
            <ul className="mt-4 space-y-3 border-t border-line pt-4">
              {c.beforeItems.map((item) => (
                <li key={item.title} className="flex items-start gap-2.5">
                  <span
                    className="mt-1.5 size-2 shrink-0 rounded-full bg-accent/70"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-sm font-bold text-ink">{item.title}</p>
                    <p className="mt-0.5 text-xs leading-relaxed text-ink-muted sm:text-[13px]">
                      {item.detail}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </article>

          {/* VISUAL FLOW CONNECTOR */}
          <div className="hidden items-center justify-center lg:col-span-1 lg:flex" aria-hidden="true">
            <span className="grid size-11 place-items-center rounded-full border border-forest/20 bg-white text-forest shadow-soft">
              <ArrowRight size={20} weight="bold" />
            </span>
          </div>

          {/* SESUDAH */}
          <article className="flex flex-col rounded-2xl border border-forest bg-forest p-5 text-white shadow-soft sm:p-6 lg:col-span-6">
            <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.12em] text-[#e7c37e]">
              <CheckCircle size={16} weight="bold" aria-hidden="true" />
              <span>{c.afterBadge}</span>
            </div>
            <h3 className="font-display mt-2.5 text-lg font-bold leading-snug text-white sm:text-xl">
              {c.afterTitle}
            </h3>
            <ul className="mt-4 space-y-3 border-t border-white/15 pt-4">
              {c.afterItems.map((item) => (
                <li key={item.title} className="flex items-start gap-2.5">
                  <CheckCircle
                    size={16}
                    weight="bold"
                    className="mt-0.5 shrink-0 text-[#e7c37e]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-sm font-bold text-white">{item.title}</p>
                    <p className="mt-0.5 text-xs leading-relaxed text-white/80 sm:text-[13px]">
                      {item.detail}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </article>
        </div>

        <p className="mt-4 text-xs leading-relaxed text-ink-muted">{c.disclaimer}</p>
      </Container>
    </section>
  );
}
