import type { DemoConversionConfig } from '../components/ui/DemoConversionKit';

export type DemoSlug =
  | 'alat-berat'
  | 'bengkel'
  | 'booking'
  | 'cargo'
  | 'catalog'
  | 'catering'
  | 'contractor'
  | 'custom-app'
  | 'industrial-catalog'
  | 'interior'
  | 'laundry'
  | 'lengkap'
  | 'menu-qr'
  | 'mini'
  | 'percetakan'
  | 'petcare'
  | 'photography'
  | 'rental'
  | 'salon'
  | 'servis'
  | 'wedding'
  | 'en-contractor'
  | 'en-equipment-rental'
  | 'en-industrial-catalog'
  | 'en-restaurant-bistro'
  | 'en-retail-catalog';

export const demoConversion: Record<DemoSlug, DemoConversionConfig> = {
  'alat-berat': {
    theme: 'dark',
    radius: 'none',
    stripSurface: 'border-white/12 bg-[#0D0E10] text-white',
    sectionSurface: 'border-white/10 bg-[#121315] text-white',
    cardSurface: 'border-white/12 bg-[#1A1C20] text-white',
    primaryBtn: 'bg-[#EAB308] text-[#121315] hover:bg-[#FACC15]',
    secondaryBtn: 'border border-white/25 bg-white/8 text-white hover:border-[#EAB308]',
    accentText: 'text-[#EAB308]',
    problemLine: 'Unit proyek telat atau butuh excavator mendadak? Pool siap mobilisasi hari ini.',
    waMessage: 'Halo Garuda Heavy (Demo), kami butuh mobilisasi unit alat berat untuk lokasi proyek. Mohon info ketersediaan hari ini.',
    proofHeading: 'Dokumentasi Mobilisasi Unit & Ulasan Kontraktor',
    jobs: [
      {
        image: '/images/demos/alat-berat/hero.webp',
        alt: 'Excavator bekerja di area pematangan lahan proyek',
        title: 'Mobilisasi Excavator PC200 untuk Pematangan Lahan',
        location: 'Cikarang, Bekasi',
        detail: 'Pengiriman lowbed pagi hari lengkap operator bersertifikat SIO untuk pekerjaan cut and fill 14 hari.',
      },
      {
        image: '/images/demos/en-apex/unit-forklift.webp',
        alt: 'Forklift di area pergudangan industri',
        title: 'Sewa Forklift 5 Ton Bongkar Mesin Pabrik',
        location: 'Karawang Timur',
        detail: 'Unit siap pakai dengan checklist hidrolik sebelum keluar pool agar jadwal bongkar tidak tertunda.',
      },
    ],
    beforeAfter: {
      title: 'Before & After: Penanganan Jadwal Gali Saluran Proyek',
      before: 'Pekerjaan galian sempat tertahan 2 hari karena unit vendor sebelumnya rusak tanpa pengganti.',
      after: 'Unit PC75 pengganti tiba di lokasi dalam 6 jam beserta mekanik siaga dan catatan jam kerja transparan.',
      result: 'Target galian selesai sesuai jadwal mingguan tanpa biaya lembur tambahan.',
    },
    reviews: [
      {
        quote: 'Unit datang sesuai jam yang disepakati, dokumen operator lengkap, dan admin cepat kirim rekap jam alat.',
        name: 'Hendra Wijaya',
        role: 'Site Manager Kontraktor Sipil, Bekasi',
      },
      {
        quote: 'Butuh forklift mendadak untuk bongkar kontainer, pagi telepon dan siang unit sudah kerja di gudang.',
        name: 'Darmawan Putra',
        role: 'Kepala Gudang Logistik, Karawang',
      },
    ],
  },

  bengkel: {
    theme: 'dark',
    radius: 'sm',
    stripSurface: 'border-[#242D37] bg-[#0B0E12] text-white',
    sectionSurface: 'border-[#242D37] bg-[#11151A] text-white',
    cardSurface: 'border-[#242D37] bg-[#181E26] text-white',
    primaryBtn: 'bg-[#F27441] text-[#0B0D10] hover:bg-[#FF8857]',
    secondaryBtn: 'border border-white/25 bg-white/8 text-white hover:border-[#F27441]',
    accentText: 'text-[#F27441]',
    problemLine: 'Mesin brebet, rem bunyi, atau bodi kusam? Booking bay & tangani hari ini.',
    waMessage: 'Halo Garasi Presisi (Demo), kendaraan saya butuh pengecekan hari ini. Boleh info slot bay terdekat?',
    proofHeading: 'Hasil Pengerjaan Bengkel & Ulasan Pemilik Kendaraan',
    jobs: [
      {
        image: '/images/demos/bengkel/hero.webp',
        alt: 'Pengerjaan servis rutin kendaraan di bay bengkel',
        title: 'Tune Up Lengkap & Kuras Oli Transmisi MPV',
        location: 'Bay Servis 2, Jakarta Selatan',
        detail: 'Pengecekan scan OBD, bersihkan throttle body, dan ganti oli terukur selesai dalam 90 menit.',
      },
      {
        image: '/images/demos/bengkel/detailing.webp',
        alt: 'Hasil poles dan detailing bodi mobil mengilap',
        title: 'Paint Correction & Coating Bodi Mobil Harian',
        location: 'Ruang Detailing, Jakarta Selatan',
        detail: 'Menghilangkan swirl mark dan jamur kaca agar cat kembali jernih terlindungi.',
      },
    ],
    beforeAfter: {
      title: 'Before & After: Servis Rem & Kaki-Kaki + Poles Bodi',
      before: 'Rem berdecit saat macet, tarikan mesin berat, dan kap mesin penuh baret halus bekas cuci sembarangan.',
      after: 'Kampas rem baru terpasang, ruang bakar bersih, serta bodi kembali rata dan mengilap.',
      result: 'Estimasi biaya disetujui sebelum bongkar, selesai tepat waktu di hari yang sama.',
    },
    reviews: [
      {
        quote: 'Sebelum ganti komponen selalu dikirim foto kondisi part lama dan estimasi biayanya, jadi tenang.',
        name: 'Rizky Pratama',
        role: 'Pemilik Innova Reborn, Tebet',
      },
      {
        quote: 'Booking lewat WhatsApp pagi hari, datang langsung masuk bay tanpa nunggu antrean panjang.',
        name: 'Nadia Kusuma',
        role: 'Pemilik Honda HR-V, Kemang',
      },
    ],
  },

  booking: {
    theme: 'light',
    radius: 'full',
    stripSurface: 'border-[#DCE5F0] bg-white text-[#0F172A]',
    sectionSurface: 'border-[#DCE5F0] bg-[#F5F8FC] text-[#0F172A]',
    cardSurface: 'border-[#DCE5F0] bg-white text-[#0F172A]',
    primaryBtn: 'bg-[#0F5257] text-white hover:bg-[#0A3B3F]',
    secondaryBtn: 'border border-[#0F5257]/30 bg-[#E6F4F3] text-[#0F5257] hover:bg-[#D4ECEA]',
    accentText: 'text-[#0F5257]',
    problemLine: 'Gigi ngilu atau butuh scaling tanpa antre lama? Slot dokter tersedia hari ini.',
    waMessage: 'Halo Klinik Gigi Senyum Prima (Demo), saya ingin cek slot jadwal dokter gigi yang tersedia hari ini.',
    proofHeading: 'Suasana Ruang Tindakan & Ulasan Pasien',
    jobs: [
      {
        image: '/images/demos/booking/clinic.webp',
        alt: 'Ruang perawatan gigi bersih dan steril di klinik',
        title: 'Ruang Tindakan Steril & Peralatan Ultrasonic Scaling',
        location: 'Klinik Utama, Bandung',
        detail: 'Setiap ruang disterilkan antar pasien dengan estimasi durasi tindakan disampaikan sejak awal.',
      },
      {
        image: '/images/demos/servis/care.webp',
        alt: 'Konsultasi perawatan terjadwal tanpa antre',
        title: 'Konsultasi Tambal Estetik & Kontrol Rutin Keluarga',
        location: 'Jadwal Pagi & Sore',
        detail: 'Pendaftaran slot via WhatsApp membantu pasien datang sesuai jam tanpa menunggu berjam-jam.',
      },
    ],
    beforeAfter: {
      title: 'Before & After: Penanganan Karang Gigi & Gigi Berlubang',
      before: 'Gusi mudah berdarah saat sikat gigi dan ngilu ketika minum dingin karena karang gigi menumpuk.',
      after: 'Scaling menyeluruh 45 menit dilanjutkan tambal sewarna gigi tanpa rasa sakit berlebih.',
      result: 'Gusi kembali sehat, jadwal kontrol 6 bulan tercatat rapi lewat WhatsApp klinik.',
    },
    reviews: [
      {
        quote: 'Datang pas jam booking langsung ditangani dokter, penjelasan biaya di depan sangat jelas.',
        name: 'Siti Rahmawati',
        role: 'Pasien Scaling & Tambal, Bandung',
      },
      {
        quote: 'Anak saya biasanya takut ke dokter gigi, di sini ruangannya nyaman dan dokternya sabar sekali.',
        name: 'Agus Setiawan',
        role: 'Orang Tua Pasien, Dago',
      },
    ],
  },

  cargo: {
    theme: 'dark',
    radius: 'sm',
    stripSurface: 'border-white/12 bg-[#070F18] text-white',
    sectionSurface: 'border-white/10 bg-[#09131F] text-white',
    cardSurface: 'border-white/12 bg-[#102033] text-white',
    primaryBtn: 'bg-[#F97316] text-[#09131F] hover:bg-[#FB923C]',
    secondaryBtn: 'border border-white/25 bg-white/8 text-white hover:border-[#F97316]',
    accentText: 'text-[#F97316]',
    problemLine: 'Kargo proyek macet atau butuh truk antarpulau cepat? Cek armada & tarif hari ini.',
    waMessage: 'Halo Nusantara Cargo (Demo), kami butuh penawaran rute pengiriman kargo B2B. Mohon info jadwal keberangkatan terdekat.',
    proofHeading: 'Dokumentasi Pengiriman Kargo & Ulasan Pengirim',
    jobs: [
      {
        image: '/images/demos/cargo/hero.webp',
        alt: 'Armada kontainer dan logistik pengiriman barang',
        title: 'Pengiriman Kontainer 20ft Material Proyek ke Balikpapan',
        location: 'Tanjung Priok ke Balikpapan',
        detail: 'Stuffing di gudang pengirim, segel resmi, serta update posisi kapal berkala ke tim logistik.',
      },
      {
        image: '/images/demos/en-prima/dispatch-logistics.webp',
        alt: 'Proses muat palet logistik B2B di gudang',
        title: 'Angkutan Truk FTL Wingbox Distribusi Pabrik',
        location: 'Tangerang ke Surabaya',
        detail: 'Pengiriman door-to-door dengan surat jalan kembali terdokumentasi rapi.',
      },
    ],
    beforeAfter: {
      title: 'Before & After: Distribusi Rutin Material Antarpulau',
      before: 'Sebelumnya barang sering terlambat masuk gudang cabang dan status surat jalan sulit dilacak.',
      after: 'Jadwal muat dikunci 24 jam sebelumnya, foto segel dikirim saat berangkat, dan POD dikirim saat tiba.',
      result: 'Jadwal bongkar gudang cabang konsisten tepat waktu tiap pekan.',
    },
    reviews: [
      {
        quote: 'Respon tim operasional cepat, posisi truk dan bukti serah terima langsung dikirim ke grup WA kami.',
        name: 'Fajar Nugroho',
        role: 'Supervisor Logistik Manufaktur, Tangerang',
      },
      {
        quote: 'Tarif rute Jakarta ke Makassar jelas dari awal tanpa biaya tambahan mendadak di pelabuhan.',
        name: 'Yuliana Tan',
        role: 'Procurement Distributor Bahan Bangunan, Jakarta',
      },
    ],
  },

  catalog: {
    theme: 'light',
    radius: 'lg',
    stripSurface: 'border-[#13221D]/12 bg-white text-[#13221D]',
    sectionSurface: 'border-[#13221D]/12 bg-[#F9FBF9] text-[#13221D]',
    cardSurface: 'border-[#13221D]/12 bg-white text-[#13221D]',
    primaryBtn: 'bg-[#2E4A36] text-white hover:bg-[#1F3526]',
    secondaryBtn: 'border border-[#13221D]/20 bg-[#EEF4F0] text-[#13221D] hover:border-[#2E4A36]',
    accentText: 'text-[#2E4A36]',
    problemLine: 'Cari furnitur atau kerajinan rotan ready stock untuk rumah & kafe? Pesan hari ini.',
    waMessage: 'Halo Rotan Lestari (Demo), saya ingin cek stok dan estimasi kirim kerajinan rotan hari ini.',
    proofHeading: 'Hasil Pengiriman Produk Asli & Ulasan Pembeli',
    jobs: [
      {
        image: '/images/demos/catalog/hero.webp',
        alt: 'Kerajinan anyaman rotan siap pakai di ruang tamu',
        title: 'Set Lampu & Keranjang Rotan untuk Kafe 40 Kursi',
        location: 'Yogyakarta',
        detail: 'Finishing natural doff tahan lembap dengan pengemasan karton tebal siap kirim luar kota.',
      },
      {
        image: '/images/demos/catalog/basket.webp',
        alt: 'Keranjang anyaman rotan buatan pengrajin lokal',
        title: 'Pesanan Hampers Korporat 120 Keranjang Anyaman',
        location: 'Semarang & Jakarta',
        detail: 'Ukuran seragam, pita custom warna merek, dan pengiriman bertahap sesuai jadwal acara.',
      },
    ],
    beforeAfter: {
      title: 'Before & After: Penataan Sudut Ruang Tamu & Kafe',
      before: 'Sudut ruangan terasa kosong, barang kecil tercecer, dan pencahayaan terasa kaku.',
      after: 'Kap lampu gantung rotan, keranjang penyimpanan, dan nampan anyaman membuat ruang lebih hangat.',
      result: 'Tampilan ruang langsung rapi tanpa renovasi besar.',
    },
    reviews: [
      {
        quote: 'Anyamannya rapat dan halus, tidak ada serat tajam. Pengiriman ke Jakarta aman sampai tujuan.',
        name: 'Dewi Anggraini',
        role: 'Pemilik Kedai Kopi, Jakarta Selatan',
      },
      {
        quote: 'Pesan lewat katalog WhatsApp gampang banget, foto barang asli dikirim dulu sebelum dipacking.',
        name: 'Rina Permata',
        role: 'Pembeli Retail, Surabaya',
      },
    ],
  },

  catering: {
    theme: 'light',
    radius: 'lg',
    stripSurface: 'border-[#141F19]/12 bg-white text-[#141F19]',
    sectionSurface: 'border-[#141F19]/12 bg-[#F8FAF8] text-[#141F19]',
    cardSurface: 'border-[#141F19]/12 bg-white text-[#141F19]',
    primaryBtn: 'bg-[#B54524] text-white hover:bg-[#99381B]',
    secondaryBtn: 'border border-[#141F19]/20 bg-[#EEF3EF] text-[#141F19] hover:border-[#B54524]',
    accentText: 'text-[#B54524]',
    problemLine: 'Acara kantor atau keluarga butuh katering rapi & tepat waktu? Cek slot dapur hari ini.',
    waMessage: 'Halo Dapur Nusantara Catering (Demo), saya ingin cek ketersediaan jadwal dan paket porsi untuk acara kami.',
    proofHeading: 'Dokumentasi Pesanan Acara & Ulasan Pemesan',
    jobs: [
      {
        image: '/images/demos/lengkap/aren-hero.webp',
        alt: 'Hidangan katering tradisional tertata rapi',
        title: '180 Nasi Box Rapat Tahunan Kantor',
        location: 'Sudirman, Jakarta',
        detail: 'Dikirim hangat 45 menit sebelum jam makan siang lengkap label menu dan peralatan makan higienis.',
      },
      {
        image: '/images/demos/menu-qr/croissant-matcha.webp',
        alt: 'Paket snack dan coffee break acara',
        title: 'Coffee Break & Snack Box Seminar 2 Hari',
        location: 'BSD, Tangerang',
        detail: 'Rotasi menu pagi dan sore agar peserta tidak bosan, diantar tepat waktu sebelum sesi istirahat.',
      },
    ],
    beforeAfter: {
      title: 'Before & After: Persiapan Konsumsi Acara 150 Tamu',
      before: 'Panitia sempat khawatir makanan datang telat dan porsi lauk tidak seragam saat acara keluarga.',
      after: 'Menu disepakati lewat rekap WhatsApp, tim dapur kirim foto packing sebelum berangkat, tiba lebih awal.',
      result: 'Tamu puas, porsi pas, dan panitia bisa fokus menjalankan acara.',
    },
    reviews: [
      {
        quote: 'Pengiriman selalu tepat waktu bahkan untuk order pagi jam 7, lauknya masih hangat dan rasanya konsisten.',
        name: 'Ayu Lestari',
        role: 'GA Officer Perusahaan Teknologi, Jakarta',
      },
      {
        quote: 'Pesan 100 box syukuran keluarga, semua tamu memuji ayam bakar dan sambalnya yang pas.',
        name: 'Bambang Suryadi',
        role: 'Pemesan Acara Keluarga, Depok',
      },
    ],
  },

  contractor: {
    theme: 'light',
    radius: 'sm',
    stripSurface: 'border-[#14181D]/15 bg-white text-[#14181D]',
    sectionSurface: 'border-[#14181D]/12 bg-[#F7F8FA] text-[#14181D]',
    cardSurface: 'border-[#14181D]/12 bg-white text-[#14181D]',
    primaryBtn: 'bg-[#14181D] text-[#F5B700] hover:bg-[#262D36]',
    secondaryBtn: 'border-2 border-[#14181D] bg-[#F5B700] text-[#14181D] hover:bg-[#E0A800]',
    accentText: 'text-[#9A6F00]',
    problemLine: 'Takut renovasi molor atau biaya bengkak? RAB terbuka, jadwalkan survei hari ini.',
    waMessage: 'Halo Pilar Karya Konstruksi (Demo), saya ingin menjadwalkan survei lokasi dan diskusi RAB proyek renovasi/bangun.',
    proofHeading: 'Dokumentasi Proyek Lapangan & Ulasan Pemilik Bangunan',
    jobs: [
      {
        image: '/images/demos/contractor/hero.webp',
        alt: 'Pekerjaan konstruksi struktur bangunan di lapangan',
        title: 'Renovasi Total Ruko 3 Lantai & Fasad Kantor',
        location: 'Serpong, Tangerang',
        detail: 'Perkuatan struktur, waterproofing atap, dan pembaruan instalasi listrik dengan laporan progres mingguan.',
      },
      {
        image: '/images/demos/contractor/renovation.webp',
        alt: 'Hasil renovasi bangunan rumah tinggal yang rapi',
        title: 'Pembangunan Rumah Tinggal 2 Lantai 160 m2',
        location: 'Cibubur, Bekasi',
        detail: 'Eksekusi sesuai gambar kerja dan spesifikasi material yang tertulis di RAB awal.',
      },
      {
        image: '/images/demos/contractor/team.webp',
        alt: 'Tim mandor dan pengawas konstruksi meninjau gambar kerja',
        title: 'Pengawasan Lapangan & Serah Terima Terjadwal',
        location: 'Jabodetabek',
        detail: 'Checklist kualitas per termin sebelum pencairan pembayaran tahap berikutnya.',
      },
    ],
    beforeAfter: {
      title: 'Before & After: Renovasi Ruko Bocor & Lembap',
      before: 'Dak atap rembes tiap hujan, plafon lapuk, dan jalur kabel lama tidak rapi.',
      after: 'Waterproofing membran baru, plafon gypsum rata, serta panel MCB dipisah per lantai.',
      result: 'Selesai dalam 8 minggu sesuai kontrak tanpa pembengkakan RAB.',
    },
    reviews: [
      {
        quote: 'Setiap akhir minggu kami dapat laporan foto progres dan pemakaian material, jadi tidak perlu datang tiap hari.',
        name: 'Irwan Hakim',
        role: 'Pemilik Ruko Komersial, Serpong',
      },
      {
        quote: 'Rincian RAB sangat jelas sejak awal, revisi kecil dibahas terbuka sebelum dikerjakan tukang.',
        name: 'Ratna Dewi',
        role: 'Pemilik Rumah Tinggal, Bekasi',
      },
    ],
  },

  'custom-app': {
    theme: 'light',
    radius: 'full',
    stripSurface: 'border-[#E2E5EA] bg-white text-[#16171A]',
    sectionSurface: 'border-[#E2E5EA] bg-white text-[#16171A]',
    cardSurface: 'border-[#E2E5EA] bg-[#F5F6F8] text-[#16171A]',
    primaryBtn: 'bg-[#EF5A29] text-white hover:bg-[#D94B1E]',
    secondaryBtn: 'border border-[#16171A]/20 bg-[#16171A] text-white hover:bg-[#2A2C31]',
    accentText: 'text-[#C2410C]',
    problemLine: 'Order, stok, dan rekap cabang masih tercecer di Excel? Konsultasi sistem custom hari ini.',
    waMessage: 'Halo Web by Aga (Demo AgaOps), saya ingin konsultasi pembuatan aplikasi web custom untuk operasional bisnis kami.',
    proofHeading: 'Dampak Implementasi Aplikasi Operasional & Ulasan Pengguna',
    jobs: [
      {
        image: '/images/demos/industrial-catalog/hero.webp',
        alt: 'Operasional stok gudang dan distribusi tercatat rapi',
        title: 'Digitalisasi Pencatatan Order & Stok 3 Cabang',
        location: 'Contoh Kasus Implementasi',
        detail: 'Kasir cabang input transaksi langsung dari HP atau komputer, owner pantau omzet real-time.',
      },
      {
        image: '/images/demos/contractor/team.webp',
        alt: 'Tim operasional mengecek laporan proyek secara terpusat',
        title: 'Approval Permintaan Barang & Invoice Otomatis',
        location: 'Contoh Kasus Implementasi',
        detail: 'Hak akses dibedakan antara admin, staf lapangan, dan pemilik usaha agar data aman.',
      },
    ],
    beforeAfter: {
      title: 'Before & After: Alur Rekap Harian Multi-Cabang',
      before: 'Admin harus menyalin chat WhatsApp ke spreadsheet tiap malam, sering terjadi salah hitung stok.',
      after: 'Order masuk langsung memotong stok dan menghasilkan ringkasan omzet harian otomatis.',
      result: 'Waktu rekap harian turun dari 2 jam menjadi di bawah 10 menit.',
    },
    reviews: [
      {
        quote: 'Alurnya dibuat persis mengikuti kebiasaan tim kami, jadi staf gudang langsung paham pakai di hari pertama.',
        name: 'Antonius Wibowo',
        role: 'Pemilik Distributor Bahan Kue, Surabaya',
      },
      {
        quote: 'Sekarang tidak perlu tunggu laporan akhir bulan untuk tahu cabang mana yang stoknya hampir habis.',
        name: 'Maya Puspita',
        role: 'Manajer Operasional Retail, Semarang',
      },
    ],
  },

  'industrial-catalog': {
    theme: 'light',
    radius: 'md',
    stripSurface: 'border-[#DCE3EC] bg-white text-[#0F172A]',
    sectionSurface: 'border-[#DCE3EC] bg-[#F5F7FA] text-[#0F172A]',
    cardSurface: 'border-[#DCE3EC] bg-white text-[#0F172A]',
    primaryBtn: 'bg-[#1D4ED8] text-white hover:bg-[#1E40AF]',
    secondaryBtn: 'border border-[#CBD5E1] bg-[#EFF6FF] text-[#1D4ED8] hover:border-[#1D4ED8]',
    accentText: 'text-[#1D4ED8]',
    problemLine: 'Stok alat teknik & APD proyek menipis? Cek SKU & kirim RFQ langsung hari ini.',
    waMessage: 'Halo Prima Teknik Supply (Demo), kami ingin mengajukan daftar RFQ alat teknik / APD proyek. Mohon info ketersediaan hari ini.',
    proofHeading: 'Dokumentasi Pengiriman B2B & Ulasan Tim Procurement',
    jobs: [
      {
        image: '/images/demos/industrial-catalog/hero.webp',
        alt: 'Gudang alat teknik dan perlengkapan industri siap kirim',
        title: 'Suplai 240 Set APD K3 & Helm Proyek Pabrik',
        location: 'Kawasan Industri Cikarang',
        detail: 'Pengiriman lengkap surat jalan, faktur pajak, dan pengecekan ukuran per divisi.',
      },
      {
        image: '/images/demos/en-prima/cat-tools.webp',
        alt: 'Peralatan teknik industri dan kunci mekanik tersusun rapi',
        title: 'Pengadaan Power Tools & Kunci Torsi Maintenance',
        location: 'Gresik, Jawa Timur',
        detail: 'SKU dicocokkan langsung dari katalog online sehingga proses PO lebih cepat.',
      },
    ],
    beforeAfter: {
      title: 'Before & After: Proses Pengajuan Penawaran (RFQ) Proyek',
      before: 'Tim purchasing harus bolak-balik kirim foto barang lewat chat untuk memastikan tipe dan ukuran SKU.',
      after: 'Purchasing pilih kode SKU langsung dari katalog web lalu kirim daftar RFQ rapi dalam satu klik.',
      result: 'Penawaran harga resmi terbit dalam hitungan jam dan kesalahan tipe barang berkurang.',
    },
    reviews: [
      {
        quote: 'Adanya kode SKU dan spesifikasi jelas di web sangat membantu tim purchasing saat bandingkan kebutuhan proyek.',
        name: 'Taufik Hidayat',
        role: 'Purchasing Supervisor Kontraktor MEP, Bekasi',
      },
      {
        quote: 'Stok safety shoes dan sarung tangan selalu siap, pengiriman ke site kami tepat waktu.',
        name: 'Lina Marlina',
        role: 'HSE Coordinator Pabrik, Karawang',
      },
    ],
  },

  interior: {
    theme: 'light',
    radius: 'sm',
    stripSurface: 'border-[#182924]/12 bg-white text-[#182924]',
    sectionSurface: 'border-[#182924]/12 bg-[#F4F6F4] text-[#182924]',
    cardSurface: 'border-[#182924]/12 bg-white text-[#182924]',
    primaryBtn: 'bg-[#182924] text-[#F4F6F4] hover:bg-[#2E4A3E]',
    secondaryBtn: 'border border-[#182924]/25 bg-[#E8EFEA] text-[#182924] hover:border-[#182924]',
    accentText: 'text-[#2E4A3E]',
    problemLine: 'Ruang terasa sempit, gelap, atau penyimpanan berantakan? Konsultasi penataan hari ini.',
    waMessage: 'Halo Ruang Teduh Studio (Demo), saya ingin konsultasi desain dan estimasi pengerjaan interior ruang kami.',
    proofHeading: 'Hasil Pengerjaan Interior & Ulasan Pemilik Ruang',
    jobs: [
      {
        image: '/images/demos/interior/kitchen.webp',
        alt: 'Kitchen set minimalis rapi dengan pencahayaan hangat',
        title: 'Kitchen Set & Pantry Custom Rumah Tipe 90',
        location: 'Bintaro, Tangerang Selatan',
        detail: 'Material plywood finishing HPL tahan uap panas dengan kabinet penuh hingga plafon.',
      },
      {
        image: '/images/demos/interior/bedroom.webp',
        alt: 'Kamar tidur utama bernuansa tenang dan terang',
        title: 'Kamar Utama & Wardrobe Built-In',
        location: 'Pondok Indah, Jakarta',
        detail: 'Memaksimalkan cahaya alami dan lemari tanam agar kamar terasa jauh lebih lapang.',
      },
      {
        image: '/images/demos/interior/hero.webp',
        alt: 'Ruang keluarga bernuansa tropis modern',
        title: 'Penataan Ruang Keluarga & Area Kerja Rumah',
        location: 'Bandung Utara',
        detail: 'Sirkulasi udara lega dengan furnitur custom menyesuaikan ukuran dinding asli.',
      },
    ],
    beforeAfter: {
      title: 'Before & After: Dapur Sempit & Kurang Penyimpanan',
      before: 'Meja dapur penuh peralatan karena tidak ada kabinet atas dan pencahayaan sudut memasak redup.',
      after: 'Kabinet atas-bawah presisi dengan lampu LED bawah kabinet dan laci bumbu tersembunyi.',
      result: 'Area kerja memasak jadi lega, rapi, dan mudah dibersihkan setiap hari.',
    },
    reviews: [
      {
        quote: 'Hasil akhir kabinet sama persis dengan gambar 3D yang disetujui, sambungan HPL sangat halus.',
        name: 'Clara Santoso',
        role: 'Pemilik Rumah, Bintaro',
      },
      {
        quote: 'Tim pasang sangat rapi dan selalu membersihkan area kerja sebelum pulang setiap sore.',
        name: 'Dimas Prakoso',
        role: 'Pemilik Apartemen, Jakarta Selatan',
      },
    ],
  },

  laundry: {
    theme: 'light',
    radius: 'full',
    stripSurface: 'border-[#D8E2F0] bg-white text-[#0D1B2A]',
    sectionSurface: 'border-[#D8E2F0] bg-[#F5F8FC] text-[#0D1B2A]',
    cardSurface: 'border-[#D8E2F0] bg-white text-[#0D1B2A]',
    primaryBtn: 'bg-[#1B56C6] text-white hover:bg-[#1545A1]',
    secondaryBtn: 'border border-[#1B56C6]/30 bg-[#EBF2FF] text-[#1B56C6] hover:bg-[#DCE8FF]',
    accentText: 'text-[#1B56C6]',
    problemLine: 'Cucian menumpuk atau sepatu kotor butuh bersih cepat? Kurir jemput hari ini.',
    waMessage: 'Halo BersihKilo (Demo), saya ingin pesan layanan jemput cucian / shoe care hari ini. Mohon info jam kurir.',
    proofHeading: 'Hasil Pengerjaan Cuci & Ulasan Pelanggan',
    jobs: [
      {
        image: '/images/demos/laundry/hero.webp',
        alt: 'Pakaian bersih terlipat rapi siap antar ke pelanggan',
        title: 'Laundry Express 6 Jam & Setrika Uap Rapi',
        location: 'Antar-Jemput Area Kota',
        detail: 'Satu mesin khusus satu pelanggan tanpa dicampur, pakaian wangi lembut dan siap pakai.',
      },
      {
        image: '/images/demos/servis/care.webp',
        alt: 'Pembersihan sofa dan perlengkapan rumah tangga',
        title: 'Cuci Sofa & Deep Clean Sepatu Harian',
        location: 'Panggilan ke Rumah & Drop-Off',
        detail: 'Mengangkat noda membandel dan bau apek dengan cairan pembersih ramah bahan.',
      },
    ],
    beforeAfter: {
      title: 'Before & After: Deep Clean Sepatu & Sofa Ruang Tamu',
      before: 'Sepatu kanvas menguning terkena hujan dan sofa kain berbau apek setelah lama dipakai.',
      after: 'Midsole dan bahan kanvas kembali cerah, sofa divakum ekstraktor hingga bersih dan segar.',
      result: 'Dijemput pagi dan diantar kembali sesuai jadwal tanpa repot keluar rumah.',
    },
    reviews: [
      {
        quote: 'Sangat membantu saat sibuk kerja, cukup kirim lokasi di WhatsApp dan cucian dijemput tepat waktu.',
        name: 'Fikri Ramadhan',
        role: 'Karyawan Swasta, Jakarta Barat',
      },
      {
        quote: 'Pakaian anak tidak pernah tertukar dan lipatannya rapi, tinggal langsung masuk lemari.',
        name: 'Melati Kusumaningrum',
        role: 'Ibu Rumah Tangga, Tangerang',
      },
    ],
  },

  lengkap: {
    theme: 'light',
    radius: 'lg',
    stripSurface: 'border-[#141A29]/12 bg-white text-[#141A29]',
    sectionSurface: 'border-[#141A29]/12 bg-[#FAF8F4] text-[#141A29]',
    cardSurface: 'border-[#141A29]/12 bg-white text-[#141A29]',
    primaryBtn: 'bg-[#141A29] text-[#E7C37E] hover:bg-[#1F2940]',
    secondaryBtn: 'border border-[#C9923A] bg-[#D4A553] text-[#0D1628] hover:bg-[#E2B86A]',
    accentText: 'text-[#8D5818]',
    problemLine: 'Pasokan gula aren bisnis sering putus atau rasa berubah? Minta sampel & harga B2B hari ini.',
    waMessage: 'Halo PT. Gulali Marpaung (Demo), kami ingin meminta katalog harga grosir dan sampel gula aren B2B.',
    proofHeading: 'Dokumentasi Produksi & Ulasan Mitra Bisnis',
    jobs: [
      {
        image: '/images/demos/lengkap/aren-hero.webp',
        alt: 'Produk gula aren cair dan semut kemasan grosir B2B',
        title: 'Suplai Rutin 500 Liter Gula Aren Cair Jaringan Kafe',
        location: 'Jabodetabek & Bandung',
        detail: 'Tingkat kemanisan Brix terukur per batch dengan kemasan jerigen food-grade tersegel.',
      },
      {
        image: '/images/demos/menu-qr/croissant-matcha.webp',
        alt: 'Aplikasi gula aren pada minuman kopi susu dan bakery',
        title: 'Pasokan Gula Semut Organik untuk Bakery & Hotel',
        location: 'Bali & Surabaya',
        detail: 'Pengiriman terjadwal tiap dua pekan agar stok dapur mitra tidak pernah kosong.',
      },
    ],
    beforeAfter: {
      title: 'Before & After: Konsistensi Rasa Kopi Susu Mitra Kafe',
      before: 'Sebelumnya rasa minuman berubah-ubah antar cabang karena pasokan gula aren berganti pemasok.',
      after: 'Menggunakan batch gula aren cair terstandar dengan aroma konsisten dan jadwal kirim tetap.',
      result: 'Standar rasa di 6 outlet stabil dan efisiensi bahan baku lebih terjaga.',
    },
    reviews: [
      {
        quote: 'Aroma arennya kuat tapi tidak gosong, pelanggan kopi susu kami langsung merasakan bedanya.',
        name: 'Kevin Hartono',
        role: 'Pemilik Jaringan Kedai Kopi, Bandung',
      },
      {
        quote: 'Pengiriman antarpulau selalu rapi dan dokumen pengiriman jelas untuk kebutuhan pembukuan kami.',
        name: 'Putri Wulandari',
        role: 'Purchasing Bakery & Pastry, Surabaya',
      },
    ],
  },

  'menu-qr': {
    theme: 'light',
    radius: 'xl',
    stripSurface: 'border-[#E5DACB] bg-white text-[#16110E]',
    sectionSurface: 'border-[#E5DACB] bg-[#F7F3EC] text-[#16110E]',
    cardSurface: 'border-[#E5DACB] bg-white text-[#16110E]',
    primaryBtn: 'bg-[#16110E] text-[#FAF6EF] hover:bg-[#2B211B]',
    secondaryBtn: 'border border-[#D89A56] bg-[#D89A56] text-[#16110E] hover:bg-[#E7B172]',
    accentText: 'text-[#8D5818]',
    problemLine: 'Malas antre kasir atau mau reservasi meja hari ini? Pesan langsung dari HP Anda.',
    waMessage: 'Halo Kedai Kopi Senja (Demo), saya ingin pesan menu atau reservasi meja hari ini.',
    proofHeading: 'Menu Asli Dapur Kami & Ulasan Pengunjung',
    jobs: [
      {
        image: '/images/demos/menu-qr/croissant-matcha.webp',
        alt: 'Croissant panggang pagi dan minuman matcha segar',
        title: 'Croissant Panggang Pagi & Racikan Kopi Susu Gula Aren',
        location: 'Disajikan Hangat Setiap Hari',
        detail: 'Foto menu sesuai porsi asli yang diantar ke meja pelanggan tanpa tambahan edit berlebihan.',
      },
      {
        image: '/images/demos/lengkap/aren-hero.webp',
        alt: 'Bahan racikan kopi dan gula aren pilihan kedai',
        title: 'Paket Kopi Botol 1 Liter untuk Rapat & Kumpul Keluarga',
        location: 'Takeaway & Kirim Instan',
        detail: 'Pesan cepat lewat menu digital, siap diambil atau dikirim dalam 30 menit.',
      },
    ],
    beforeAfter: {
      title: 'Before & After: Pengalaman Pesan Saat Jam Makan Siang',
      before: 'Tamu harus berdiri antre 15 menit di kasir dan sering lupa menyebutkan pilihan level gula/es.',
      after: 'Scan QR di meja, pilih menu + level gula, dan pesanan langsung diterima kasir dalam hitungan detik.',
      result: 'Pesanan lebih cepat tersaji dan antrean kasir jauh lebih lengang.',
    },
    reviews: [
      {
        quote: 'Enak banget bisa pesan langsung dari meja sambil buka laptop, tidak perlu bolak-balik ke kasir.',
        name: 'Alvin Saputra',
        role: 'Pengunjung Rutin, Yogyakarta',
      },
      {
        quote: 'Croissant selalu masih renyah dan pilihan less sugar langsung tercatat rapi di pesanan.',
        name: 'Nisa Aulia',
        role: 'Pelanggan Kedai, Solo',
      },
    ],
  },

  mini: {
    theme: 'light',
    radius: 'full',
    stripSurface: 'border-[#EAE2E4] bg-white text-[#1C161A]',
    sectionSurface: 'border-[#EAE2E4] bg-[#FAF8F6] text-[#1C161A]',
    cardSurface: 'border-[#EAE2E4] bg-white text-[#1C161A]',
    primaryBtn: 'bg-[#D1543A] text-white hover:bg-[#B8432B]',
    secondaryBtn: 'border border-[#1C161A]/20 bg-[#F3ECEF] text-[#1C161A] hover:border-[#D1543A]',
    accentText: 'text-[#B8432B]',
    problemLine: 'Butuh buket bunga segar kirim hari ini juga? Rangkai cepat & kirim same-day.',
    waMessage: 'Halo Senandung Florist (Demo Website Mini), saya butuh buket bunga kirim hari ini. Boleh info pilihan yang ready?',
    proofHeading: 'Hasil Rangkaian Asli & Ulasan Pembeli',
    compact: true,
    jobs: [
      {
        image: '/images/demos/mini/florist-hero.webp',
        alt: 'Buket mawar segar dan eucalyptus hasil rangkaian studio',
        title: 'Buket Signature Same-Day untuk Wisuda & Pembukaan Toko',
        location: 'Kirim Area Kota Hari yang Sama',
        detail: 'Foto rangkaian asli dikirim ke WhatsApp pemesan sebelum kurir berangkat.',
      },
    ],
    beforeAfter: {
      title: 'Before & After: Pesan Kado Bunga Mendadak',
      before: 'Bingung cari bunga segar mendadak tanpa tahu harga pasti dan takut hasil beda dari foto.',
      after: 'Pilih paket di satu halaman, konfirmasi kartu ucapan via WhatsApp, dan terima foto sebelum kirim.',
      result: 'Buket tiba segar tepat waktu di hari yang sama.',
    },
    reviews: [
      {
        quote: 'Pesan jam 10 pagi untuk pembukaan kafe teman, jam 2 siang sudah sampai dalam kondisi segar dan rapi.',
        name: 'Tari Anggraeni',
        role: 'Pembeli Same-Day, Jakarta',
      },
    ],
  },

  percetakan: {
    theme: 'light',
    radius: 'none',
    stripSurface: 'border-[#D8D8D2] bg-white text-[#141414]',
    sectionSurface: 'border-[#D8D8D2] bg-[#F8F8F6] text-[#141414]',
    cardSurface: 'border-[#D8D8D2] bg-white text-[#141414]',
    primaryBtn: 'bg-[#C92A2A] text-white hover:bg-[#A61E1E]',
    secondaryBtn: 'border border-[#141414] bg-white text-[#141414] hover:bg-[#141414] hover:text-white',
    accentText: 'text-[#C92A2A]',
    problemLine: 'Deadline cetak kemasan, brosur, atau seragam mepet? Cek estimasi & proses hari ini.',
    waMessage: 'Halo Lini Cetak & Konveksi (Demo), saya ingin cek harga dan estimasi waktu produksi cetak/jahit custom.',
    proofHeading: 'Hasil Produksi Cetak & Ulasan Klien Usaha',
    jobs: [
      {
        image: '/images/demos/percetakan/hero.webp',
        alt: 'Hasil cetak kemasan, stiker label, dan materi promosi bisnis',
        title: 'Cetak 2.500 Box Kemasan Makanan & Stiker Label',
        location: 'UMKM Kuliner, Surabaya',
        detail: 'Warna tajam sesuai proof cetak dengan laminasi doff food-grade tahan minyak.',
      },
      {
        image: '/images/demos/industrial-catalog/hero.webp',
        alt: 'Persiapan produksi massal dan pengiriman paket pesanan B2B',
        title: 'Konveksi 80 Seragam Kerja & Bordir Logo Perusahaan',
        location: 'Sidoarjo & Surabaya',
        detail: 'Ukuran lengkap S sampai XXL, jahitan rapi, dan packing terpisah per ukuran.',
      },
    ],
    beforeAfter: {
      title: 'Before & After: Tampilan Kemasan Produk UMKM',
      before: 'Kemasan sebelumnya polos hanya ditempel stiker tipis sehingga mudah terkelupas saat kirim.',
      after: 'Box custom cetak penuh dengan ukuran pas produk dan warna merek yang konsisten.',
      result: 'Produk terlihat jauh lebih meyakinkan di rak toko maupun saat dikirim kurir.',
    },
    reviews: [
      {
        quote: 'Sebelum cetak massal selalu dicek proof warna dulu, hasilnya sesuai dan selesai sebelum deadline pameran.',
        name: 'Bayu Kurniawan',
        role: 'Pemilik Brand Kopi Kemasan, Surabaya',
      },
      {
        quote: 'Jahitan seragam teknisi kami kuat dan bordir logonya rapi, tahun ini kami repeat order lagi.',
        name: 'Endah Pratiwi',
        role: 'HRD Perusahaan Jasa Teknik, Sidoarjo',
      },
    ],
  },

  petcare: {
    theme: 'light',
    radius: 'full',
    stripSurface: 'border-[#D2E6E1] bg-white text-[#102A27]',
    sectionSurface: 'border-[#D2E6E1] bg-[#F4FAF8] text-[#102A27]',
    cardSurface: 'border-[#D2E6E1] bg-white text-[#102A27]',
    primaryBtn: 'bg-[#0F766E] text-white hover:bg-[#0B5B55]',
    secondaryBtn: 'border border-[#0F766E]/30 bg-[#E6F4F1] text-[#0F766E] hover:bg-[#D4ECE6]',
    accentText: 'text-[#0F766E]',
    problemLine: 'Anabul bau, bulu gimbal, atau perlu dicek dokter? Slot grooming tersedia hari ini.',
    waMessage: 'Halo Teras Paw (Demo), saya ingin booking jadwal grooming / klinik untuk anabul saya hari ini.',
    proofHeading: 'Dokumentasi Perawatan Anabul & Ulasan Pemilik',
    jobs: [
      {
        image: '/images/demos/petcare/hero.webp',
        alt: 'Kucing bersih dan nyaman setelah grooming di Teras Paw',
        title: 'Grooming Anti-Kutu & Pengeringan Rendah Bising',
        location: 'Studio Grooming, Semarang',
        detail: 'Menggunakan sampo khusus kulit sensitif, potong kuku, dan pembersihan telinga menyeluruh.',
      },
      {
        image: '/images/demos/booking/clinic.webp',
        alt: 'Ruang pemeriksaan kebersihan dan vaksinasi terjadwal',
        title: 'Vaksinasi Rutin & Pet Hotel dengan Laporan Video',
        location: 'Kamar Terpisah Kucing & Anjing',
        detail: 'Pemilik mendapat kiriman foto serta video makan anabul pagi dan sore lewat WhatsApp.',
      },
    ],
    beforeAfter: {
      title: 'Before & After: Grooming Kucing Bulu Panjang Gimbal',
      before: 'Bulu di area perut dan leher menggumpal parah sehingga anabul tidak nyaman dan mudah gatal.',
      after: 'Detangling lembut tanpa melukai kulit, mandi sampo lembut, bulu kembali mengembang bersih.',
      result: 'Anabul pulang tenang, wangi, dan jadwal grooming berikutnya langsung tercatat.',
    },
    reviews: [
      {
        quote: 'Kucing saya biasanya stres kalau mandi, di sini groomernya sabar dan selalu kirim foto prosesnya.',
        name: 'Shinta Maharani',
        role: 'Pemilik Kucing Persia, Semarang',
      },
      {
        quote: 'Titip anjing 4 hari saat keluar kota, tiap hari dikabari video makan dan jalan paginya.',
        name: 'Yogi Mahendra',
        role: 'Pemilik Golden Retriever, Solo',
      },
    ],
  },

  photography: {
    theme: 'dark',
    radius: 'none',
    stripSurface: 'border-[#27272A] bg-[#09090B] text-white',
    sectionSurface: 'border-[#27272A] bg-[#111114] text-white',
    cardSurface: 'border-[#27272A] bg-[#18181B] text-white',
    primaryBtn: 'bg-[#E0A44B] text-[#09090B] hover:bg-[#EBB768]',
    secondaryBtn: 'border border-white/25 bg-white/8 text-white hover:border-[#E0A44B]',
    accentText: 'text-[#E0A44B]',
    problemLine: 'Butuh fotografer produk, prewedding, atau acara kantor? Cek ketersediaan tanggal hari ini.',
    waMessage: 'Halo Kala Frame (Demo), saya ingin cek ketersediaan jadwal dan paket dokumentasi foto/video.',
    proofHeading: 'Hasil Liputan Nyata & Ulasan Klien',
    jobs: [
      {
        image: '/images/demos/photography/hero.webp',
        alt: 'Hasil pemotretan editorial dengan pencahayaan dramatis',
        title: 'Dokumentasi Peluncuran Produk & Profil Tim Kantor',
        location: 'Jakarta & Bandung',
        detail: 'Pengiriman 25 foto highlight di hari yang sama untuk kebutuhan publikasi media sosial.',
      },
      {
        image: '/images/demos/photography/couple.webp',
        alt: 'Foto pasangan prewedding di lokasi outdoor alami',
        title: 'Sesi Prewedding Outdoor dengan Arahan Pose Natural',
        location: 'Lembang, Bandung',
        detail: 'Rundown lokasi dan waktu cahaya disiapkan sejak awal agar sesi santai dan tepat waktu.',
      },
      {
        image: '/images/demos/photography/portrait.webp',
        alt: 'Potret personal dengan komposisi bersih',
        title: 'Foto Katalog & Portrait Pendiri Merek',
        location: 'Studio Kala Frame',
        detail: 'Tone warna konsisten siap pakai untuk website, profil perusahaan, dan press kit.',
      },
    ],
    beforeAfter: {
      title: 'Before & After: Visual Website & Profil Perusahaan',
      before: 'Sebelumnya profil usaha hanya memakai foto HP seadanya dengan cahaya gelap dan kurang konsisten.',
      after: 'Sesi foto setengah hari menghasilkan foto tim, proses kerja, dan produk beresolusi tinggi.',
      result: 'Tampilan website dan proposal penawaran bisnis langsung terlihat profesional.',
    },
    reviews: [
      {
        quote: 'Pengarahan posenya santai banget buat kami yang kaku depan kamera, hasil fotonya natural semua.',
        name: 'Galih & Laras',
        role: 'Klien Prewedding, Bandung',
      },
      {
        quote: 'File foto highlight acara langsung dikirim malam harinya sehingga tim marketing bisa langsung posting.',
        name: 'Reza Gunawan',
        role: 'Marketing Lead Perusahaan F&B, Jakarta',
      },
    ],
  },

  rental: {
    theme: 'light',
    radius: 'xl',
    stripSurface: 'border-[#D8E2E8] bg-white text-[#0E2233]',
    sectionSurface: 'border-[#D8E2E8] bg-[#F3F6F8] text-[#0E2233]',
    cardSurface: 'border-[#D8E2E8] bg-white text-[#0E2233]',
    primaryBtn: 'bg-[#0E2233] text-white hover:bg-[#183752]',
    secondaryBtn: 'border border-[#0E2233]/20 bg-[#6EE7B7] text-[#081520] hover:bg-[#52DFA7]',
    accentText: 'text-[#0E7454]',
    problemLine: 'Butuh kamar kost siap huni atau mobil sewa hari ini? Cek unit tersedia langsung.',
    waMessage: 'Halo Nusantara Rent & Stay (Demo), saya ingin cek ketersediaan unit kamar kost / mobil sewa hari ini.',
    proofHeading: 'Foto Asli Unit Siap Pakai & Ulasan Penyewa',
    jobs: [
      {
        image: '/images/demos/rental/mpv.webp',
        alt: 'Armada mobil MPV bersih siap jalan untuk sewa harian',
        title: 'Armada MPV Bersih, Servis Rutin & Antar ke Bandara',
        location: 'Yogyakarta & Sekitarnya',
        detail: 'Unit dicek kebersihan kabin, tekanan ban, dan BBM sebelum serah terima kunci.',
      },
      {
        image: '/images/demos/interior/bedroom.webp',
        alt: 'Kamar kost rapi lengkap AC, kasur, dan pencahayaan baik',
        title: 'Kamar Kost Eksklusif Siap Huni Lengkap Wi-Fi & AC',
        location: 'Dekat Kampus & Area Kantor',
        detail: 'Foto asli kamar tanpa sudut menipu, tarif bulanan dan aturan sewa tertulis jelas.',
      },
    ],
    beforeAfter: {
      title: 'Before & After: Proses Cari Unit Sewa Saat Dinas Luar Kota',
      before: 'Sering kecewa karena foto iklan lama berbeda dengan kondisi kamar atau mobil saat tiba di lokasi.',
      after: 'Unit ditampilkan dengan foto aktual, rincian fasilitas lengkap, dan konfirmasi ketersediaan instan via WA.',
      result: 'Serah terima kunci cepat di hari kedatangan tanpa biaya tersembunyi.',
    },
    reviews: [
      {
        quote: 'Mobil diantar tepat waktu ke stasiun, kabin wangi dan AC dingin sepanjang perjalanan dinas 3 hari.',
        name: 'Arief Budiman',
        role: 'Konsultan Lapangan, Yogyakarta',
      },
      {
        quote: 'Kondisi kamar persis sama dengan foto di web, internet kencang dan pengelola cepat tanggap.',
        name: 'Karina Putri',
        role: 'Penghuni Kost Bulanan, Sleman',
      },
    ],
  },

  salon: {
    theme: 'dark',
    radius: 'none',
    stripSurface: 'border-[#27302A] bg-[#0B0C0B] text-white',
    sectionSurface: 'border-[#27302A] bg-[#111011] text-white',
    cardSurface: 'border-[#27302A] bg-[#191819] text-white',
    primaryBtn: 'bg-[#D8A48F] text-[#111011] hover:bg-[#E5B8A5]',
    secondaryBtn: 'border border-white/25 bg-white/8 text-white hover:border-[#D8A48F]',
    accentText: 'text-[#D8A48F]',
    problemLine: 'Rambut butuh dirapikan hari ini tanpa antre lama? Kunci slot kursi sekarang.',
    waMessage: 'Halo Atelier Rapi (Demo), saya ingin booking slot kursi potong rambut / perawatan hari ini.',
    proofHeading: 'Suasana Studio & Ulasan Pelanggan',
    jobs: [
      {
        image: '/images/demos/salon/hero.webp',
        alt: 'Ruang studio barbershop dan salon rapi dengan pencahayaan hangat',
        title: 'Haircut Presisi, Wash & Styling Tanpa Tergesa-gesa',
        location: 'Studio Utama, Jakarta Selatan',
        detail: 'Konsultasi bentuk wajah sebelum potong agar hasil tetap rapi saat rambut mulai tumbuh.',
      },
      {
        image: '/images/demos/photography/portrait.webp',
        alt: 'Hasil styling rambut rapi siap untuk acara dan kerja',
        title: 'Perawatan Rambut & Styling Acara Resmi',
        location: 'Slot Pagi sampai Malam',
        detail: 'Durasi dan tarif tampil sejak awal sehingga jadwal Anda tetap terjaga.',
      },
    ],
    beforeAfter: {
      title: 'Before & After: Potong Rambut Menjelang Acara Penting',
      before: 'Sering habis waktu 1 jam hanya untuk menunggu giliran dan hasil potongan tidak konsisten.',
      after: 'Pilih jam serta stylist di web, datang langsung duduk, selesai rapi dalam 45 menit.',
      result: 'Tampilan segar tepat waktu tanpa mengganggu agenda harian.',
    },
    reviews: [
      {
        quote: 'Paling suka karena sistem jadwalnya disiplin, datang jam 5 sore langsung dikerjakan tanpa nunggu.',
        name: 'Raka Mahesa',
        role: 'Pelanggan Grooming, Jakarta Selatan',
      },
      {
        quote: 'Stylist mendengarkan mau kita dulu sebelum potong, hasilnya gampang ditata sendiri di rumah.',
        name: 'Vina Oktaviani',
        role: 'Pelanggan Hair Treatment, Senopati',
      },
    ],
  },

  servis: {
    theme: 'light',
    radius: 'xl',
    stripSurface: 'border-[#D9E4DE] bg-white text-[#0B2018]',
    sectionSurface: 'border-[#D9E4DE] bg-[#F6F8F6] text-[#0B2018]',
    cardSurface: 'border-[#D9E4DE] bg-white text-[#0B2018]',
    primaryBtn: 'bg-[#14533C] text-white hover:bg-[#0E3D2C]',
    secondaryBtn: 'border border-[#14533C]/30 bg-[#E6F4EE] text-[#14533C] hover:bg-[#D4EBE1]',
    accentText: 'text-[#14533C]',
    problemLine: 'Listrik padam, AC panas, atau pompa air mati? Teknisi siap datang hari ini.',
    waMessage: 'Halo LokaServis Teknik (Demo), saya butuh teknisi panggilan hari ini. Mohon info jadwal terdekat.',
    proofHeading: 'Dokumentasi Perbaikan Nyata & Ulasan Pelanggan',
    jobs: [
      {
        image: '/images/demos/servis/hero.webp',
        alt: 'Teknisi memeriksa unit AC dengan alat ukur tekanan',
        title: 'Perbaikan AC Tidak Dingin & Cuci Total 3 Unit',
        location: 'Bekasi & Jakarta Timur',
        detail: 'Cek tekanan freon, bersihkan saluran pembuangan bocor, dan uji suhu keluar unit.',
      },
      {
        image: '/images/demos/servis/elektronik.webp',
        alt: 'Pengecekan panel listrik dan perangkat elektronik oleh teknisi',
        title: 'Penanganan MCB Sering Turun & Instalasi Pompa Air',
        location: 'Depok & Cibubur',
        detail: 'Pengukuran beban listrik per jalur agar panel rumah kembali aman dan stabil.',
      },
      {
        image: '/images/demos/servis/care.webp',
        alt: 'Serah terima catatan garansi servis setelah pengerjaan selesai',
        title: 'Servis Kulkas & Mesin Cuci Panggilan ke Lokasi',
        location: 'Jabodetabek',
        detail: 'Estimasi biaya disetujui sebelum bongkar dengan nota garansi servis tertulis.',
      },
    ],
    beforeAfter: {
      title: 'Before & After: Penanganan AC Bocor & MCB Sering Jeglek',
      before: 'Air menetes dari unit indoor AC, ruangan tetap gerah, dan listrik ruang kerja sering padam mendadak.',
      after: 'Saluran drainase dibersihkan, kapasitor lemah diganti, dan beban jalur MCB dirapikan di hari yang sama.',
      result: 'AC kembali dingin 18C dan listrik aman dipakai bersamaan tanpa turun lagi.',
    },
    reviews: [
      {
        quote: 'Pompa air mati pagi hari, jam 11 teknisi sudah datang dan selesai beres sebelum siang. Tarif sesuai estimasi awal.',
        name: 'Budi Santoso',
        role: 'Pemilik Rumah, Bekasi Barat',
      },
      {
        quote: 'Paling tenang karena teknisi menjelaskan kerusakan dulu baru ganti sparepart, plus ada nota garansi.',
        name: 'Hesti Wulandari',
        role: 'Pengelola Ruko Kantor, Jakarta Timur',
      },
    ],
  },

  wedding: {
    theme: 'light',
    radius: 'full',
    stripSurface: 'border-[#253324]/12 bg-white text-[#1D2B1D]',
    sectionSurface: 'border-[#253324]/12 bg-[#F8FAF7] text-[#1D2B1D]',
    cardSurface: 'border-[#253324]/12 bg-white text-[#1D2B1D]',
    primaryBtn: 'bg-[#354B34] text-white hover:bg-[#273826]',
    secondaryBtn: 'border border-[#354B34]/25 bg-[#E9F0E7] text-[#273826] hover:bg-[#DCE7D9]',
    accentText: 'text-[#354B34]',
    problemLine: 'Bingung atur banyak vendor menjelang hari H? Diskusikan jadwal & konsep hari ini.',
    waMessage: 'Halo Sekar Wedding Organizer (Demo), kami ingin cek ketersediaan tanggal acara dan diskusi paket WO.',
    proofHeading: 'Dokumentasi Pernikahan Nyata & Ulasan Pasangan',
    jobs: [
      {
        image: '/images/demos/wedding/venue.webp',
        alt: 'Dekorasi venue pernikahan garden tertata rapi dan hangat',
        title: 'Intimate Garden Wedding 250 Tamu',
        location: 'Bandung & Sekitarnya',
        detail: 'Koordinasi 9 vendor utama dari technical meeting hingga penutupan acara tanpa kendala jadwal.',
      },
      {
        image: '/images/demos/wedding/hero.webp',
        alt: 'Momen akad dan resepsi tertata hangat bersama keluarga',
        title: 'Akad Nikah & Resepsi Adat Keluarga',
        location: 'Yogyakarta',
        detail: 'Pendampingan keluarga inti dan pengatur rundown menit demi menit agar suasana tetap tenang.',
      },
      {
        image: '/images/demos/wedding/details.webp',
        alt: 'Detail dekorasi meja dan bunga pernikahan yang rapi',
        title: 'Penataan Detail Meja VIP & Alur Registrasi Tamu',
        location: 'Jakarta Selatan',
        detail: 'Antrean tamu tertib dan alur foto keluarga tersusun sehingga pasangan tidak kelelahan.',
      },
    ],
    beforeAfter: {
      title: 'Before & After: Persiapan 3 Bulan Menuju Hari H',
      before: 'Calon pengantin kewalahan menyamakan jadwal 8 vendor terpisah dan anggaran mulai meleset.',
      after: 'Seluruh vendor masuk satu lembar rundown, checklist H-30 beres, dan tim kru mengambil alih koordinasi hari H.',
      result: 'Keluarga dan pengantin menikmati acara dengan tenang dari awal sampai akhir.',
    },
    reviews: [
      {
        quote: 'Hari H benar-benar tenang, semua urusan katering, musik, dan foto keluarga diurus kru dengan sigap.',
        name: 'Aditya & Sekar',
        role: 'Pasangan Pengantin, Bandung',
      },
      {
        quote: 'Orang tua kami sangat senang karena alur acara adat tertib dan tidak ada momen yang terburu-buru.',
        name: 'Nugroho & Dinda',
        role: 'Pasangan Pengantin, Yogyakarta',
      },
    ],
  },

  'en-contractor': {
    lang: 'en',
    theme: 'light',
    radius: 'none',
    stripSurface: 'border-[#D5CFC3] bg-[#F7F5F0] text-[#181817]',
    sectionSurface: 'border-[#D5CFC3] bg-[#EFECE5] text-[#181817]',
    cardSurface: 'border-[#D5CFC3] bg-[#F7F5F0] text-[#181817]',
    primaryBtn: 'bg-[#181817] text-[#F7F5F0] hover:bg-[#3A3733]',
    secondaryBtn: 'border border-[#181817]/35 bg-white text-[#181817] hover:border-[#181817]',
    accentText: 'text-[#78654C]',
    problemLine: 'Build schedule slipping or MEP scope unclear? Book a site walkthrough today.',
    waMessage: 'Hi Pilar Civil & MEP (Demo), we need a commercial site assessment and scope timeline. Can we talk today?',
    proofHeading: 'Completed Site Jobs & Client Reviews',
    jobs: [
      {
        image: '/images/demos/en-pilar/proj-structural.webp',
        alt: 'Completed steel and concrete commercial warehouse structural frame',
        title: 'Commercial Warehouse Structural Upgrade',
        location: 'Industrial Zone, West Java',
        detail: 'Foundation reinforcement, steel roof truss installation, and weekly progress logs signed by site engineers.',
      },
      {
        image: '/images/demos/en-pilar/proj-mep.webp',
        alt: 'Clean electrical switchgear and mechanical piping room',
        title: 'Switchgear & Chilled-Water MEP Retrofit',
        location: 'Commercial Office Tower',
        detail: 'Upgraded main power distribution and HVAC chilled lines with phased weekend shutdowns.',
      },
      {
        image: '/images/demos/en-pilar/proj-fitout.webp',
        alt: 'Finished modern commercial interior workspace fit-out',
        title: 'Turnkey 1,400 sqm Office Interior Fit-Out',
        location: 'Central Business District',
        detail: 'Delivered architectural partitions, acoustic ceilings, and lighting ready for handover on schedule.',
      },
    ],
    beforeAfter: {
      title: 'Before & After: Commercial Facility Power & Drainage Upgrade',
      before: 'Recurring panel trips halted equipment and poor roof drainage caused leaks across storage bays.',
      after: 'Re-balanced 3-phase switchgear, sealed structural deck, and delivered as-built drawings on handover.',
      result: 'Zero unplanned facility downtime over the following quarter.',
    },
    reviews: [
      {
        quote: 'Weekly photo progress reports and transparent bill-of-quantities kept our budget aligned from week one.',
        name: 'Daniel Tan',
        role: 'Operations Director, Logistics Hub',
      },
      {
        quote: 'Their MEP crew completed the weekend switchgear cutover ahead of Monday morning startup.',
        name: 'Rachel Lim',
        role: 'Facility Manager, Commercial Office',
      },
    ],
  },

  'en-equipment-rental': {
    lang: 'en',
    theme: 'dark',
    radius: 'none',
    stripSurface: 'border-white/12 bg-[#0B0D10] text-white',
    sectionSurface: 'border-white/10 bg-[#121417] text-white',
    cardSurface: 'border-white/12 bg-[#1A1D22] text-white',
    primaryBtn: 'bg-[#F5B81D] text-[#121417] hover:bg-[#E0A30B]',
    secondaryBtn: 'border border-white/25 bg-white/8 text-white hover:border-[#F5B81D]',
    accentText: 'text-[#F5B81D]',
    problemLine: 'Site stalled waiting on heavy equipment? Dispatch yard ready to mobilize today.',
    waMessage: 'Hi Apex Heavy Fleet (Demo), we need heavy equipment availability and lowbed mobilization for our site today.',
    proofHeading: 'Real Fleet Dispatches & Contractor Reviews',
    jobs: [
      {
        image: '/images/demos/en-apex/unit-excavator.webp',
        alt: '20-ton hydraulic excavator operating on earthworks job site',
        title: '20-Ton Excavator Mobilization for Site Clearing',
        location: 'Port Expansion Corridor',
        detail: 'Pre-inspected hydraulic lines, certified operator, and lowbed drop-off before 07:00 shift start.',
      },
      {
        image: '/images/demos/en-apex/unit-crane.webp',
        alt: 'Mobile crane lifting structural steel beam on site',
        title: '25-Ton Mobile Crane Steel Erection Lift',
        location: 'Industrial Park',
        detail: 'Load chart verified prior to dispatch with rigger coordination and daily hour logs.',
      },
      {
        image: '/images/demos/en-apex/unit-forklift.webp',
        alt: 'Heavy duty forklift handling industrial warehouse pallets',
        title: '5-Ton Forklift Fleet for Plant Shutdown Unloading',
        location: 'Manufacturing Yard',
        detail: 'Same-day yard dispatch kept container unloading ahead of demurrage deadlines.',
      },
    ],
    beforeAfter: {
      title: 'Before & After: Urgent Replacement for Downed Site Excavator',
      before: 'A contractor faced two days of idle earthworks crew after another vendor failed to supply a spare unit.',
      after: 'Apex dispatched a serviced 20-ton excavator on lowbed within 6 hours with full operator credentials.',
      result: 'Earthworks milestone recovered on schedule with zero crew standby penalty.',
    },
    reviews: [
      {
        quote: 'Every machine arrived fueled, inspected, and with clean operator paperwork. Zero gate delays.',
        name: 'Marcus Chen',
        role: 'Project Superintendent, Civil Works',
      },
      {
        quote: 'Fast phone dispatch when we needed an extra forklift for container unloading. Clear daily rates.',
        name: 'Steven Alvarez',
        role: 'Plant Logistics Lead',
      },
    ],
  },

  'en-industrial-catalog': {
    lang: 'en',
    theme: 'light',
    radius: 'md',
    stripSurface: 'border-[#DCE2EA] bg-white text-[#111827]',
    sectionSurface: 'border-[#DCE2EA] bg-[#F3F5F8] text-[#111827]',
    cardSurface: 'border-[#DCE2EA] bg-white text-[#111827]',
    primaryBtn: 'bg-[#1D4ED8] text-white hover:bg-[#1E40AF]',
    secondaryBtn: 'border border-[#CBD5E1] bg-[#EFF6FF] text-[#1D4ED8] hover:border-[#1D4ED8]',
    accentText: 'text-[#1D4ED8]',
    problemLine: 'Low on industrial valves, MRO tools, or PPE? Confirm SKUs & get a quote today.',
    waMessage: 'Hi Prima Industrial Supply (Demo), we need stock confirmation and B2B pricing for our RFQ list today.',
    proofHeading: 'Verified B2B Deliveries & Buyer Reviews',
    jobs: [
      {
        image: '/images/demos/en-prima/dispatch-logistics.webp',
        alt: 'Palletized industrial valves and tools staged for warehouse dispatch',
        title: 'Consolidated Valve & Flange Batch for Plant Maintenance',
        location: 'Regional Industrial Estate',
        detail: 'Matched exact PN16 SKU specs and delivered palletized with material certificates.',
      },
      {
        image: '/images/demos/en-prima/cat-ppe.webp',
        alt: 'Certified industrial safety helmets, gloves, and PPE gear',
        title: '200-Crew Safety PPE Restock Order',
        location: 'EPC Contractor Warehouse',
        detail: 'Sorted by crew size with batch labels ready for immediate site distribution.',
      },
      {
        image: '/images/demos/en-prima/cat-electrical.webp',
        alt: 'Industrial electrical enclosures and breaker components',
        title: 'IP65 Enclosures & Panel Breaker Replenishment',
        location: 'Manufacturing Facility',
        detail: 'Same-day confirmation from online SKU shortlist cut procurement turnaround in half.',
      },
    ],
    beforeAfter: {
      title: 'Before & After: Multi-SKU RFQ Turnaround',
      before: 'Buyers spent hours chasing PDF brochures and correcting mismatched part numbers over chat.',
      after: 'Procurement selects exact SKUs in the web catalog and sends one structured RFQ list in seconds.',
      result: 'Formal quotation returned same afternoon with zero SKU mismatch on delivery.',
    },
    reviews: [
      {
        quote: 'Having SKU specs and stock notes visible online saved our purchasing team hours every single week.',
        name: 'Hannah Brooks',
        role: 'Procurement Specialist, Industrial Manufacturing',
      },
      {
        quote: 'Reliable PPE and MRO deliveries with accurate packing lists ready for warehouse receiving.',
        name: 'Kenji Sato',
        role: 'Maintenance Planner, Processing Plant',
      },
    ],
  },

  'en-restaurant-bistro': {
    lang: 'en',
    theme: 'light',
    radius: 'full',
    stripSurface: 'border-[#E3D7C7] bg-[#FAF5EE] text-[#261813]',
    sectionSurface: 'border-[#E3D7C7] bg-[#F4ECE1] text-[#261813]',
    cardSurface: 'border-[#E3D7C7] bg-[#FAF5EE] text-[#261813]',
    primaryBtn: 'bg-[#A14228] text-[#FAF5EE] hover:bg-[#8A3720]',
    secondaryBtn: 'border border-[#261813]/25 bg-white text-[#261813] hover:border-[#A14228]',
    accentText: 'text-[#A14228]',
    problemLine: 'Skip slow queues or book a table for tonight? Tap to call or message staff now.',
    waMessage: 'Hi Saffron & Hearth Bistro (Demo), I would like to reserve a table or place a takeaway inquiry today.',
    proofHeading: 'Fresh From Our Kitchen & Guest Reviews',
    jobs: [
      {
        image: '/images/demos/menu-qr/croissant-matcha.webp',
        alt: 'Fresh morning croissants and iced matcha served at the bistro',
        title: 'Morning Bake Croissants & Single-Origin Espresso',
        location: 'Baked Fresh Daily',
        detail: 'Served straight from the oven with clear allergen tags and zero-wait mobile ordering.',
      },
      {
        image: '/images/demos/lengkap/aren-hero.webp',
        alt: 'Signature palm sugar cold brew and plated seasonal dishes',
        title: 'Group Table Pre-Orders & Office Coffee Boxes',
        location: 'Dine-In & Takeaway',
        detail: 'Guests confirm group dishes ahead via WhatsApp so plates arrive together hot.',
      },
    ],
    beforeAfter: {
      title: 'Before & After: Peak Lunch Ordering & Table Bookings',
      before: 'Guests squinted at zoomed PDF menus and waited 15 minutes just to flag down staff for orders.',
      after: 'Readable thumb-sized mobile menu lets diners shortlist plates and confirm tables in one tap.',
      result: 'Faster table turns and happier lunch crowds without hiring extra front-desk staff.',
    },
    reviews: [
      {
        quote: 'Ordered our team lunch pastries from the phone menu in two minutes and everything was warm on arrival.',
        name: 'Claire Bennett',
        role: 'Regular Guest, Downtown',
      },
      {
        quote: 'Easy table booking by WhatsApp and the sourdough croissants are genuinely flaky every morning.',
        name: 'David Patel',
        role: 'Weekend Diner',
      },
    ],
  },

  'en-retail-catalog': {
    lang: 'en',
    theme: 'light',
    radius: 'none',
    stripSurface: 'border-[#E5E0D6] bg-[#FBFBF9] text-[#161614]',
    sectionSurface: 'border-[#E5E0D6] bg-[#F2EEE7] text-[#161614]',
    cardSurface: 'border-[#E5E0D6] bg-[#FBFBF9] text-[#161614]',
    primaryBtn: 'bg-[#161614] text-[#FBFBF9] hover:bg-[#4B594B]',
    secondaryBtn: 'border border-[#C9C2B5] bg-white text-[#161614] hover:border-[#161614]',
    accentText: 'text-[#4B594B]',
    problemLine: 'Need handcrafted home pieces ready to ship today? Call or ask stock directly.',
    waMessage: 'Hi Soraia Artisan Goods (Demo), I would like to check ready stock and shipping options for an order today.',
    proofHeading: 'Shipped Orders & Customer Reviews',
    jobs: [
      {
        image: '/images/demos/catalog/hero.webp',
        alt: 'Handwoven rattan decor pieces styled in a bright living room',
        title: 'Boutique Hospitality Decor Order (45 Pieces)',
        location: 'Regional Dispatch',
        detail: 'Matched natural weave tones across lamps, trays, and baskets packed in reinforced cartons.',
      },
      {
        image: '/images/demos/catalog/basket.webp',
        alt: 'Close-up of tightly woven artisan rattan storage basket',
        title: 'Direct Retail & Gift Orders with Pre-Ship Photo Check',
        location: 'Worldwide & Local Courier',
        detail: 'Every buyer receives a real packing photo on WhatsApp before the courier picks up.',
      },
    ],
    beforeAfter: {
      title: 'Before & After: Direct Mobile Storefront Inquiries',
      before: 'Shoppers scrolled endlessly through social feeds asking for prices and dimensions item by item.',
      after: 'Clean mobile catalog displays dimensions, finishes, and sends a complete inquiry bag in one tap.',
      result: 'Higher order completion with far fewer repetitive price-check messages.',
    },
    reviews: [
      {
        quote: 'Dimensions were accurate, weave quality is tight, and the pre-shipment photo gave total peace of mind.',
        name: 'Elena Morales',
        role: 'Interior Stylist',
      },
      {
        quote: 'Ordered three pendant lamps via the inquiry bag on mobile. Smooth communication from start to delivery.',
        name: 'Olivia Grant',
        role: 'Boutique Cafe Owner',
      },
    ],
  },
};
