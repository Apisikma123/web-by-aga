import { Link } from 'react-router-dom';
import { Container } from '../components/ui/Container';
import { btn } from '../components/ui/button';

export default function NotFound() {
  return (
    <section className="flex min-h-[75dvh] items-center bg-paper pb-16 pt-28 text-ink">
      <Container className="max-w-2xl text-center">
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-accent">404 · Halaman Tidak Ditemukan</p>
        <h1 className="font-display mt-3 text-3xl font-bold tracking-[-0.025em] text-ink sm:text-5xl">
          Alamat halaman yang Anda tuju tidak tersedia.
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-ink-muted sm:text-base">
          Silakan kembali ke beranda atau lihat daftar layanan pembuatan website UMKM, company profile, dan rincian paket Web by Aga.
        </p>
        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <Link to="/id" className={btn('forest', 'min-h-11 px-6 text-xs font-bold sm:text-sm')}>
            Kembali ke Beranda
          </Link>
          <Link to="/jasa-website-umkm" className={btn('outline', 'min-h-11 px-6 text-xs font-semibold sm:text-sm')}>
            Jasa Website UMKM
          </Link>
          <Link to="/harga-pembuatan-website" className={btn('outline', 'min-h-11 px-6 text-xs font-semibold sm:text-sm')}>
            Daftar Harga
          </Link>
        </div>
      </Container>
    </section>
  );
}
