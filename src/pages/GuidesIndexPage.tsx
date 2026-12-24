import {
  ArrowUpRight,
  BookOpen,
  ChatCircle,
  Clock,
  Coins,
  Compass,
  Globe,
  Receipt,
  ShieldCheck,
  ShoppingBag,
  Tag,
  WhatsappLogo,
} from '@phosphor-icons/react';
import { Link } from 'react-router-dom';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { Container } from '../components/ui/Container';
import { Icon3DBadge } from '../components/ui/Icon3DBadge';
import { WhatsAppLink } from '../components/ui/WhatsAppLink';
import { btn } from '../components/ui/button';
import { waMessages } from '../config/site';
import { guideArticles } from '../data/guides';
import { getRouteSeo } from '../data/seo';

const guideIcons = [Coins, Globe, ShoppingBag, Compass, Receipt, Tag, ShieldCheck, BookOpen];

export default function GuidesIndexPage() {
  const meta = getRouteSeo('/panduan');

  return (
    <div className="bg-paper text-ink">
      <section className="border-b border-white/10 bg-[#06181e] pb-12 pt-24 text-white sm:pb-16 sm:pt-32">
        <Container>
          <Breadcrumbs items={meta.breadcrumbs} dark />
          <div className="mt-2.5 flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.12em] text-[#e7c37e]">
            <BookOpen className="size-4 shrink-0" weight="duotone" aria-hidden="true" />
            <span>Edukasi &amp; Referensi Bisnis</span>
          </div>
          <h1 className="font-display mt-2.5 max-w-4xl text-balance text-3xl font-bold leading-[1.1] tracking-[-0.025em] text-white sm:text-5xl">
            Panduan Praktis Website untuk UMKM &amp; Bisnis Indonesia.
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/85 sm:text-base">
            Penjelasan faktual seputar biaya pembuatan website, perbedaan paket, pilihan domain .my.id vs .com, serta katalog produk WhatsApp berdasarkan praktik pengerjaan di Web by Aga.
          </p>
        </Container>
      </section>

      <section className="border-b border-line bg-paper py-10 sm:py-14">
        <Container>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {guideArticles.map((article, idx) => {
              const GuideIcon = guideIcons[idx % guideIcons.length] ?? BookOpen;
              return (
              <article
                key={article.slug}
                className="flex flex-col justify-between rounded-2xl border border-line bg-white p-5 shadow-soft transition-base hover:border-forest/40"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <Icon3DBadge
                      icon={GuideIcon}
                      tone={idx % 2 === 0 ? 'petrol' : 'champagne'}
                      size="sm"
                    />
                    <div className="flex flex-col items-end gap-0.5 text-right text-[11px] font-bold uppercase tracking-wider text-accent">
                      <span>{article.category}</span>
                      <span className="inline-flex items-center gap-1 font-medium normal-case tracking-normal text-ink-muted">
                        <Clock className="size-3.5" weight="bold" aria-hidden="true" />
                        {article.readingMinutes} menit baca
                      </span>
                    </div>
                  </div>
                  <h2 className="font-display mt-3.5 text-lg font-bold leading-snug text-ink">
                    <Link to={`/panduan/${article.slug}`} className="hover:text-forest">
                      {article.title}
                    </Link>
                  </h2>
                  <p className="mt-2.5 text-xs leading-relaxed text-ink-muted sm:text-[13px]">
                    {article.directAnswer}
                  </p>
                </div>

                <div className="mt-4 border-t border-line pt-3">
                  <Link
                    to={`/panduan/${article.slug}`}
                    className="inline-flex min-h-11 items-center gap-1 text-xs font-bold text-forest underline decoration-forest/35 hover:text-accent"
                  >
                    Baca Panduan Lengkap
                    <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </article>
              );
            })}
          </div>
        </Container>
      </section>

      <section className="bg-mist py-10 sm:py-12">
        <Container className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-forest/15 bg-white p-6 sm:flex-row sm:items-center sm:p-8">
          <div className="flex items-start gap-4">
            <Icon3DBadge icon={ChatCircle} tone="petrol" size="md" className="hidden sm:inline-flex" />
            <div>
              <h2 className="font-display text-xl font-bold text-ink sm:text-2xl">
                Sudah Menemukan Konsep yang Cocok untuk Usaha Anda?
              </h2>
              <p className="mt-1 text-xs text-ink-muted sm:text-sm">
                Konsultasi awal gratis bersama Muhammad Aga Putra tanpa komitmen wajib.
              </p>
            </div>
          </div>
          <WhatsAppLink
            message={waMessages.general}
            trackLabel="Guides Hub CTA"
            className={btn('forest', 'min-h-11 shrink-0 px-6 text-xs font-bold sm:text-sm')}
          >
            <WhatsappLogo className="size-4 shrink-0" weight="fill" aria-hidden="true" />
            Diskusikan Proyek via WhatsApp
          </WhatsAppLink>
        </Container>
      </section>
    </div>
  );
}
