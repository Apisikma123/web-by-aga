import { waMessages } from '../../config/site';
import { WhatsAppLink } from '../ui/WhatsAppLink';
import { btn } from '../ui/button';

export function FinalCta() {
  return (
    <section className="overflow-x-clip px-3 pb-3 sm:px-4 sm:pb-4" aria-labelledby="cta-title">
      <div className="scroll-expand-frame relative overflow-hidden rounded-3xl bg-forest px-5 py-16 text-center text-white sm:px-8 sm:py-22">
        <div className="relative z-10">
          <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.12em] text-lime/90">
            Mulai Konsultasi Proyek
          </p>
          <h2 id="cta-title" className="font-display mx-auto max-w-3xl text-balance text-3xl font-bold leading-tight tracking-[-0.02em] sm:text-5xl">
            Siap merapikan informasi usaha Anda ke dalam website resmi?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-white/85 sm:text-base">
            Ceritakan bidang usaha Anda melalui WhatsApp — Anda berkomunikasi langsung dengan saya untuk menentukan paket yang paling sesuai.
          </p>
          <WhatsAppLink
            message={waMessages.general}
            trackLabel="ID Final CTA Konsultasi WhatsApp"
            className={btn('lime', 'mt-8 min-h-12 px-8 text-sm font-bold sm:text-base')}
          >
            <img
              src="/icons/brands/whatsapp-dark.svg"
              alt=""
              width={20}
              height={20}
              aria-hidden="true"
              className="size-5"
            />
            Konsultasi via WhatsApp
          </WhatsAppLink>
        </div>
      </div>
    </section>
  );
}
