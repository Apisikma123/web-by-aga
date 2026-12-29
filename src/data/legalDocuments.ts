export type LegalDocKey = 'en-terms' | 'en-privacy' | 'id-terms' | 'id-privacy';

export interface LegalSection {
  readonly id: string;
  readonly heading: string;
  readonly paragraphs: readonly string[];
  readonly bullets?: readonly string[];
}

export interface LegalDocSpec {
  readonly key: LegalDocKey;
  readonly path: string;
  readonly lang: 'en' | 'id';
  readonly eyebrow: string;
  readonly title: string;
  readonly lead: string;
  readonly scopeBadge: string;
  readonly scopeNotice: string;
  readonly meta: {
    readonly version: string;
    readonly lastReviewed: string;
    readonly operator: string;
    readonly contactChannelLabel: string;
  };
  readonly sections: readonly LegalSection[];
  readonly relatedLinks: readonly { readonly label: string; readonly to: string }[];
  readonly inquiryCta: { readonly label: string; readonly to: string };
}

export const legalDocuments: Readonly<Record<LegalDocKey, LegalDocSpec>> = {
  'id-privacy': {
    key: 'id-privacy',
    path: '/id/privacy',
    lang: 'id',
    eyebrow: 'Web by Aga · Pemberitahuan Privasi',
    title: 'Pemberitahuan Privasi — Web by Aga',
    lead: 'Pemberitahuan ini menjelaskan bagaimana informasi pengunjung dan calon pelanggan ditangani ketika menggunakan website Web by Aga.',
    scopeBadge: 'Terakhir diperbarui: 27 Desember 2026',
    scopeNotice:
      'Web by Aga adalah layanan pengembangan website independen yang dikelola langsung oleh Muhammad Aga Putra. Proyek dibahas terlebih dahulu secara tertulis melalui kanal resmi sebelum pengerjaan dimulai.',
    meta: {
      version: 'Aktif · 27 Desember 2026',
      lastReviewed: '2026-12-27',
      operator: 'Web by Aga — Muhammad Aga Putra (Indonesia)',
      contactChannelLabel: 'WhatsApp: https://wa.me/6285169084136',
    },
    sections: [
      {
        id: 'tentang-web-by-aga',
        heading: '1. Tentang Web by Aga',
        paragraphs: [
          'Web by Aga adalah layanan pengembangan website independen yang dikelola langsung oleh Muhammad Aga Putra.',
          'Pemberitahuan ini menjelaskan bagaimana informasi pengunjung dan calon pelanggan ditangani ketika menggunakan website Web by Aga.',
        ],
      },
      {
        id: 'informasi-pengunjung',
        heading: '2. Informasi yang Diberikan Pengunjung',
        paragraphs: [
          'Pengunjung dapat memberikan informasi secara sukarela melalui komunikasi WhatsApp atau fitur Project Brief Builder.',
          'Informasi yang mungkin diberikan meliputi nama, informasi bisnis, kebutuhan website, dan detail proyek.',
          'Project Brief Builder memproses informasi di browser pengunjung. Informasi tersebut tidak disimpan ke database server Web by Aga melalui fitur tersebut. Jika pengunjung memilih membuka WhatsApp atau menyalin brief, informasi akan diteruskan sesuai tindakan yang dipilih pengunjung.',
        ],
      },
      {
        id: 'google-analytics',
        heading: '3. Google Analytics',
        paragraphs: [
          'Web by Aga dapat menggunakan Google Analytics 4 (GA4) untuk memahami penggunaan website dan meningkatkan pengalaman pengunjung.',
          'Saat diaktifkan, GA4 dapat memproses informasi penggunaan seperti halaman yang dikunjungi, interaksi, browser, perangkat, serta perkiraan lokasi. Google Analytics dapat menggunakan cookie atau identifier untuk membedakan kunjungan.',
          'Web by Aga tidak bermaksud mengirimkan nama, nomor telepon, alamat email, atau isi percakapan pribadi ke GA4.',
          'Pengunjung dapat menolak penggunaan analytics opsional melalui pilihan privasi yang tersedia di website.',
        ],
      },
      {
        id: 'layanan-pihak-ketiga',
        heading: '4. Layanan Pihak Ketiga',
        paragraphs: [
          'Website dapat mengarahkan pengunjung ke layanan pihak ketiga, termasuk WhatsApp dan Google Analytics.',
          'Penggunaan layanan tersebut mengikuti kebijakan privasi penyedia masing-masing.',
          'Web by Aga tidak mengendalikan seluruh praktik pemrosesan data oleh penyedia eksternal tersebut.',
        ],
      },
      {
        id: 'penggunaan-informasi',
        heading: '5. Penggunaan Informasi',
        paragraphs: ['Informasi yang diberikan secara sukarela dapat digunakan untuk:'],
        bullets: [
          'Menanggapi pertanyaan dan permintaan penawaran.',
          'Memahami kebutuhan proyek.',
          'Menyusun scope pekerjaan.',
          'Berkomunikasi mengenai pengerjaan website.',
          'Meningkatkan kualitas website dan layanan.',
        ],
      },
      {
        id: 'permintaan-informasi-pribadi',
        heading: '6. Permintaan Terkait Informasi Pribadi',
        paragraphs: [
          'Untuk pertanyaan atau permintaan terkait informasi yang diberikan kepada Web by Aga, pengunjung dapat menghubungi melalui WhatsApp: https://wa.me/6285169084136',
        ],
      },
      {
        id: 'pembaruan-privasi',
        heading: '7. Pembaruan',
        paragraphs: [
          'Pemberitahuan ini dapat diperbarui apabila fitur website atau cara pengelolaan informasi berubah.',
        ],
      },
    ],
    relatedLinks: [
      { label: 'Syarat Layanan (/id/terms)', to: '/id/terms' },
      { label: 'Form Ringkasan Proyek (/id/inquiry)', to: '/id/inquiry' },
      { label: 'Daftar Harga & Kalkulator', to: '/harga-pembuatan-website' },
      { label: 'Privacy Notice (English)', to: '/en/privacy' },
    ],
    inquiryCta: {
      label: 'Lihat Harga & Hitung Paket',
      to: '/harga-pembuatan-website',
    },
  },

  'id-terms': {
    key: 'id-terms',
    path: '/id/terms',
    lang: 'id',
    eyebrow: 'Web by Aga · Syarat Layanan',
    title: 'Web by Aga — Syarat Layanan',
    lead: 'Syarat layanan pengembangan website independen Web by Aga yang dikerjakan langsung oleh Muhammad Aga Putra.',
    scopeBadge: 'Terakhir diperbarui: 27 Desember 2026',
    scopeNotice:
      'Setiap proyek mengikuti paket, penawaran, dan scope tertulis yang disepakati sebelum pengerjaan dimulai.',
    meta: {
      version: 'Aktif · 27 Desember 2026',
      lastReviewed: '2026-12-27',
      operator: 'Web by Aga — Muhammad Aga Putra (Indonesia)',
      contactChannelLabel: 'WhatsApp: https://wa.me/6285169084136',
    },
    sections: [
      {
        id: 'tentang-layanan',
        heading: '1. Tentang Layanan',
        paragraphs: [
          'Web by Aga merupakan layanan pengembangan website independen yang dikerjakan langsung oleh Muhammad Aga Putra.',
          'Layanan dapat mencakup website profil bisnis, katalog produk, website rental, website jasa, landing page, dan aplikasi web custom.',
        ],
      },
      {
        id: 'scope-pekerjaan',
        heading: '2. Scope Pekerjaan',
        paragraphs: [
          'Setiap proyek mengikuti paket, penawaran, dan scope tertulis yang disepakati sebelum pengerjaan.',
          'Scope menjelaskan fitur, jumlah halaman atau item, materi yang disediakan, batas revisi, biaya, serta hal-hal yang tidak termasuk.',
          'Permintaan di luar scope awal dapat memerlukan penawaran dan persetujuan biaya tambahan sebelum dikerjakan.',
        ],
      },
      {
        id: 'pembayaran',
        heading: '3. Pembayaran',
        paragraphs: ['Untuk paket standar, pembayaran menggunakan skema:'],
        bullets: [
          '50% uang muka sebelum pengerjaan dimulai.',
          '50% pelunasan sesuai tahapan yang tercantum dalam penawaran, sebelum serah terima final.',
        ],
      },
      {
        id: 'materi-klien',
        heading: '4. Materi dari Klien',
        paragraphs: [
          'Jika suatu proyek menggunakan milestone berbeda, ketentuannya dicantumkan secara tertulis dalam penawaran.',
          'Klien bertanggung jawab menyediakan informasi bisnis, teks, gambar, logo, dan materi lain yang diperlukan serta berhak digunakan.',
          'Keterlambatan pemberian materi atau persetujuan dapat memengaruhi jadwal pengerjaan.',
        ],
      },
      {
        id: 'revisi-perubahan-scope',
        heading: '5. Revisi dan Perubahan Scope',
        paragraphs: [
          'Jumlah revisi yang termasuk dalam layanan mengikuti paket yang dipilih.',
          'Revisi tambahan, fitur baru, perubahan besar, atau pekerjaan di luar kesepakatan awal akan dibicarakan dan disetujui terlebih dahulu sebelum dikerjakan.',
        ],
      },
      {
        id: 'domain-hosting-biaya-tambahan',
        heading: '6. Domain, Hosting, dan Biaya Tambahan',
        paragraphs: [
          'Biaya domain, perpanjangan, hosting, server, layanan pihak ketiga, dan layanan opsional mengikuti rincian penawaran.',
          'Paket tanpa biaya hosting bulanan wajib tidak berarti semua layanan pihak ketiga bebas biaya selamanya. Biaya perpanjangan atau layanan tambahan akan dijelaskan dalam penawaran.',
        ],
      },
      {
        id: 'source-code-kepemilikan',
        heading: '7. Source Code dan Kepemilikan',
        paragraphs: [
          'Setelah seluruh pembayaran diselesaikan, source code dan akses atau kepemilikan aset proyek diserahkan kepada klien sesuai scope dan kesepakatan tertulis.',
          'Ketentuan khusus terkait akun registrar, layanan hosting, atau lisensi pihak ketiga mengikuti aturan penyedia masing-masing.',
        ],
      },
      {
        id: 'garansi-bug',
        heading: '8. Garansi Bug',
        paragraphs: [
          'Paket yang menyertakan garansi mendapatkan dukungan perbaikan bug selama 14 hari sesuai ketentuan penawaran.',
          'Garansi mencakup masalah teknis yang berasal dari implementasi pekerjaan dan masih berada dalam scope yang disepakati.',
          'Fitur baru, perubahan kebutuhan, perubahan oleh pihak lain, serta gangguan penyedia layanan pihak ketiga tidak otomatis termasuk dalam garansi.',
        ],
      },
      {
        id: 'seo-hasil-bisnis',
        heading: '9. SEO dan Hasil Bisnis',
        paragraphs: [
          'Web by Aga berupaya membangun website dengan struktur teknis dan konten sesuai scope.',
          'Namun, Web by Aga tidak menjamin posisi tertentu di mesin pencari, waktu pengindeksan, jumlah pengunjung, citation AI, jumlah inquiry, atau penjualan tertentu. Hasil tersebut dipengaruhi banyak faktor di luar kendali pengembang.',
        ],
      },
      {
        id: 'pembatalan-ketentuan-khusus',
        heading: '10. Pembatalan dan Ketentuan Khusus',
        paragraphs: [
          'Ketentuan pembatalan, perubahan jadwal, dan pengembalian pembayaran mengikuti penawaran atau kesepakatan tertulis yang disetujui sebelum pembayaran.',
        ],
      },
      {
        id: 'kontak-layanan',
        heading: '11. Kontak',
        paragraphs: [
          'Pertanyaan mengenai layanan dan ketentuan dapat disampaikan melalui WhatsApp: https://wa.me/6285169084136',
        ],
      },
    ],
    relatedLinks: [
      { label: 'Pemberitahuan Privasi (/id/privacy)', to: '/id/privacy' },
      { label: 'Daftar Harga & Kalkulator', to: '/harga-pembuatan-website' },
      { label: 'Form Ringkasan Proyek (/id/inquiry)', to: '/id/inquiry' },
      { label: 'Terms of Service (English)', to: '/en/terms' },
    ],
    inquiryCta: {
      label: 'Lihat Harga & Hitung di Kalkulator',
      to: '/harga-pembuatan-website#kalkulator',
    },
  },

  'en-privacy': {
    key: 'en-privacy',
    path: '/en/privacy',
    lang: 'en',
    eyebrow: 'Web by Aga · Privacy Notice',
    title: 'Web by Aga — Privacy Notice (English)',
    lead: 'This notice explains how visitor and prospective-client information is handled when using the Web by Aga website.',
    scopeBadge: 'Last updated: December 27, 2026',
    scopeNotice:
      'Web by Aga is an independent website development service operated directly by Muhammad Aga Putra.',
    meta: {
      version: 'Active · December 27, 2026',
      lastReviewed: '2026-12-27',
      operator: 'Web by Aga — Muhammad Aga Putra (Indonesia)',
      contactChannelLabel: 'WhatsApp: https://wa.me/6285169084136',
    },
    sections: [
      {
        id: 'about-web-by-aga',
        heading: '1. About Web by Aga',
        paragraphs: [
          'Web by Aga is an independent website development service operated directly by Muhammad Aga Putra.',
          'This notice explains how visitor and prospective-client information is handled when using the Web by Aga website.',
        ],
      },
      {
        id: 'information-you-provide',
        heading: '2. Information You Provide',
        paragraphs: [
          'Visitors may voluntarily provide information through WhatsApp communication or the Project Brief Builder.',
          'This may include a name, business information, website requirements, and project details.',
          'The Project Brief Builder processes information locally in the visitor\'s browser. This feature does not submit or store the brief in a Web by Aga server database. If a visitor chooses to open WhatsApp or copy the brief, the information is handled according to that action.',
        ],
      },
      {
        id: 'google-analytics',
        heading: '3. Google Analytics',
        paragraphs: [
          'Web by Aga may use Google Analytics 4 (GA4) to understand website usage and improve the visitor experience.',
          'When enabled, GA4 may process usage information such as visited pages, interactions, browser, device, and approximate location. Google Analytics may use cookies or identifiers to distinguish visits.',
          'Web by Aga does not intend to send names, phone numbers, email addresses, or private conversation content to GA4.',
          'Visitors may decline optional analytics through the privacy choices provided on the website.',
        ],
      },
      {
        id: 'third-party-services',
        heading: '4. Third-Party Services',
        paragraphs: [
          'The website may direct visitors to third-party services, including WhatsApp and Google Analytics.',
          'Use of those services is subject to their respective privacy policies.',
          'Web by Aga does not control every data-processing practice of external providers.',
        ],
      },
      {
        id: 'how-information-is-used',
        heading: '5. How Information Is Used',
        paragraphs: ['Information voluntarily provided may be used to:'],
        bullets: [
          'Respond to inquiries and quotation requests.',
          'Understand project requirements.',
          'Prepare a written project scope.',
          'Communicate during website development.',
          'Improve the website and services.',
        ],
      },
      {
        id: 'privacy-requests',
        heading: '6. Privacy Requests',
        paragraphs: [
          'For questions or requests regarding information provided directly to Web by Aga, contact WhatsApp: https://wa.me/6285169084136',
        ],
      },
      {
        id: 'updates',
        heading: '7. Updates',
        paragraphs: [
          'This notice may be updated when website features or information-handling practices change.',
        ],
      },
    ],
    relatedLinks: [
      { label: 'Terms of Service (/en/terms)', to: '/en/terms' },
      { label: 'Project Brief Builder (/en/inquiry)', to: '/en/inquiry' },
      { label: 'Services Overview (/en/services)', to: '/en/services' },
      { label: 'Pemberitahuan Privasi (Indonesia)', to: '/id/privacy' },
    ],
    inquiryCta: {
      label: 'Prepare a Project Brief',
      to: '/en/inquiry',
    },
  },

  'en-terms': {
    key: 'en-terms',
    path: '/en/terms',
    lang: 'en',
    eyebrow: 'Web by Aga · Terms of Service',
    title: 'Web by Aga — Terms of Service (English)',
    lead: 'Terms of service governing projects and engagements with Web by Aga, an independent website development service operated directly by Muhammad Aga Putra.',
    scopeBadge: 'Last updated: December 27, 2026',
    scopeNotice:
      'Each project follows the package, quotation, and written scope agreed before development begins.',
    meta: {
      version: 'Active · December 27, 2026',
      lastReviewed: '2026-12-27',
      operator: 'Web by Aga — Muhammad Aga Putra (Indonesia, UTC+7)',
      contactChannelLabel: 'WhatsApp: https://wa.me/6285169084136',
    },
    sections: [
      {
        id: 'about-the-service',
        heading: '1. About the Service',
        paragraphs: [
          'Web by Aga is an independent website development service operated directly by Muhammad Aga Putra.',
          'Services may include business profile websites, product catalogs, rental websites, service websites, landing pages, and custom web applications.',
        ],
      },
      {
        id: 'project-scope',
        heading: '2. Project Scope',
        paragraphs: [
          'Each project follows the package, quotation, and written scope agreed before development begins.',
          'The scope describes features, page or item limits, supplied materials, revision limits, fees, and exclusions.',
          'Requests outside the original scope may require a separate quotation and approval before work begins.',
        ],
      },
      {
        id: 'payment',
        heading: '3. Payment',
        paragraphs: ['Standard packages generally use the following payment structure:'],
        bullets: [
          '50% deposit before development begins.',
          '50% balance according to the milestone stated in the quotation, before final handover.',
        ],
      },
      {
        id: 'client-materials',
        heading: '4. Client Materials',
        paragraphs: [
          'Projects with different milestones will have their payment terms stated in writing.',
          'Clients are responsible for providing accurate business information, text, images, logos, and other materials they are authorized to use.',
          'Delays in providing materials or approvals may affect the project schedule.',
        ],
      },
      {
        id: 'revisions-and-scope-changes',
        heading: '5. Revisions and Scope Changes',
        paragraphs: [
          'Included revisions follow the selected package.',
          'Additional revisions, new features, major changes, or work outside the agreed scope will be discussed and approved before implementation.',
        ],
      },
      {
        id: 'domain-hosting-additional-costs',
        heading: '6. Domain, Hosting, and Additional Costs',
        paragraphs: [
          'Domain registration, renewals, hosting, servers, third-party services, and optional services follow the quotation.',
          'A package with no mandatory monthly hosting fee does not mean that every third-party service remains free indefinitely. Renewal and additional service costs will be disclosed in the quotation.',
        ],
      },
      {
        id: 'source-code-and-ownership',
        heading: '7. Source Code and Ownership',
        paragraphs: [
          'After full payment, project source code and the relevant asset access or ownership will be handed over according to the agreed scope.',
          'Specific arrangements for registrar accounts, hosting services, and third-party licenses remain subject to their respective providers\' terms.',
        ],
      },
      {
        id: 'bug-warranty',
        heading: '8. Bug Warranty',
        paragraphs: [
          'Packages that include a warranty receive 14 days of bug-fix support under the quotation terms.',
          'The warranty covers technical issues attributable to the delivered implementation and within the agreed scope.',
          'New features, changed requirements, modifications by other parties, and third-party service interruptions are not automatically covered.',
        ],
      },
      {
        id: 'seo-and-business-results',
        heading: '9. SEO and Business Results',
        paragraphs: [
          'Web by Aga aims to build websites with technical structure and content appropriate to the agreed scope.',
          'However, Web by Aga does not guarantee a specific search ranking, indexing timeline, visitor volume, AI citation, inquiry volume, or sales result. These outcomes depend on factors beyond the developer\'s control.',
        ],
      },
      {
        id: 'cancellations-and-special-terms',
        heading: '10. Cancellations and Special Terms',
        paragraphs: [
          'Cancellation, rescheduling, and refund terms follow the written quotation or agreement accepted before payment.',
        ],
      },
      {
        id: 'contact',
        heading: '11. Contact',
        paragraphs: [
          'For service or terms-related questions, contact WhatsApp: https://wa.me/6285169084136',
        ],
      },
    ],
    relatedLinks: [
      { label: 'Privacy Notice (/en/privacy)', to: '/en/privacy' },
      { label: 'USD Starting Pricing (/en/pricing)', to: '/en/pricing' },
      { label: 'How Projects Work (/en/process)', to: '/en/process' },
      { label: 'Syarat Layanan (Indonesia)', to: '/id/terms' },
    ],
    inquiryCta: {
      label: 'Prepare a Project Brief',
      to: '/en/inquiry',
    },
  },
};
