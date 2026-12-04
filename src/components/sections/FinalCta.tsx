import { waMessages } from '../../config/site';
import { WhatsAppLink } from '../ui/WhatsAppLink';
import { btn } from '../ui/button';

export function FinalCta() {
  return (
    <section className="overflow-x-clip px-3 pb-3 sm:px-4 sm:pb-4" aria-labelledby="cta-title">
      <div className="scroll-expand-frame relative overflow-hidden rounded-3xl bg-forest px-5 py-20 text-center text-white sm:px-8 sm:py-28">
        <div className="relative z-10">
          <h2 id="cta-title" className="font-display mx-auto max-w-3xl text-balance text-3xl font-bold leading-tight tracking-[-0.02em] sm:text-5xl">
            Siap Membuat Bisnis Anda Tampil Lebih Profesional?
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg">
            Konsultasikan kebutuhan website Anda bersama Web by Aga. Gratis konsultasi awal sebelum memilih paket.
          </p>
          <WhatsAppLink message={waMessages.general} className={btn('lime', 'mt-9 min-h-14 px-8 text-base font-bold')}>
            <img
              src="/icons/brands/whatsapp-dark.svg"
              alt=""
              width={20}
              height={20}
              aria-hidden="true"
              className="size-5"
            />
            Konsultasi Gratis via WhatsApp
          </WhatsAppLink>
        </div>
      </div>
    </section>
  );
}
