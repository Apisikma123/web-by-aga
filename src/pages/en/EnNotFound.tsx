import { Link } from 'react-router-dom';
import { Container } from '../../components/ui/Container';
import { btn } from '../../components/ui/button';

export default function EnNotFound() {
  return (
    <section className="flex min-h-[75dvh] items-center bg-paper pb-16 pt-28 text-ink">
      <Container className="max-w-2xl text-center">
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-accent">
          404 · Page Not Found
        </p>
        <h1 className="font-display mt-3 text-3xl font-bold tracking-[-0.025em] text-ink sm:text-5xl">
          The page you requested could not be found.
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-ink-muted sm:text-base">
          Return to the international homepage, browse our core web development services, or read about Web by Aga.
        </p>
        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <Link to="/en" className={btn('forest', 'min-h-12 px-6 text-sm font-bold')}>
            Back to English Home
          </Link>
          <Link to="/en/services" className={btn('outline', 'min-h-12 px-6 text-sm font-semibold')}>
            Explore Services
          </Link>
          <Link to="/en/about" className={btn('outline', 'min-h-12 px-6 text-sm font-semibold')}>
            About Studio
          </Link>
        </div>
      </Container>
    </section>
  );
}
