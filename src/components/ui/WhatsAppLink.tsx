import { Check, Copy, ChatCircle, X } from '@phosphor-icons/react';
import { useEffect, useState, type ReactNode } from 'react';
import { buildWhatsAppUrl, hasWhatsAppConfigured } from '../../config/site';
import { trackWhatsAppClick } from '../../lib/analytics';

interface WhatsAppLinkProps {
  message: string;
  className?: string;
  children: ReactNode;
  /** Di halaman demo, klik tetap membuka pratinjau pesan otomatis saat nomor WA belum diisi. */
  previewOnEmpty?: boolean;
  /** Label konteks CTA untuk event tracking analitik. */
  trackLabel?: string;
  /** Lokasi CTA non-sensitif untuk GA4 tracking. */
  trackLocation?: string;
  /** Nama paket bila CTA berasal dari kartu paket. */
  packageName?: string;
  /** Event konversi spesifik selain whatsapp_click. */
  eventName?: 'whatsapp_click' | 'whatsapp_package_click' | 'inquiry_direct_click';
}

/**
 * Link WhatsApp dengan pesan otomatis memakai semantic anchor `<a>` agar dapat diakses,
 * diindeks, serta dilacak via event `whatsapp_click`.
 */
export function WhatsAppLink({
  message,
  className,
  children,
  previewOnEmpty = false,
  trackLabel = 'Diskusikan Proyek',
  trackLocation,
  packageName,
  eventName = 'whatsapp_click',
}: WhatsAppLinkProps) {
  const configured = hasWhatsAppConfigured();
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  if (!configured && !previewOnEmpty) {
    return (
      <button type="button" disabled title="Nomor WhatsApp belum diatur" className={className}>
        {children}
      </button>
    );
  }

  if (!configured && previewOnEmpty) {
    const handleCopy = async () => {
      try {
        await navigator.clipboard.writeText(message);
        setCopied(true);
        window.setTimeout(() => setCopied(false), 1800);
      } catch {
        setCopied(false);
      }
    };

    return (
      <>
        <button type="button" onClick={() => setOpen(true)} className={className}>
          {children}
        </button>

        {open && (
          <div
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-50 grid place-items-center bg-black/60 p-4"
            role="dialog"
            aria-modal="true"
            aria-label="Pratinjau Pesan WhatsApp Otomatis"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-md rounded-2xl border border-[#D6E0E2] bg-white p-6 text-left text-[#0B1E24] shadow-float"
            >
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Tutup pratinjau WhatsApp"
                className="absolute right-4 top-4 grid size-9 place-items-center rounded-full border border-[#D6E0E2] text-[#0B1E24] hover:bg-[#EEF3F4]"
              >
                <X className="size-4" aria-hidden="true" />
              </button>

              <p className="flex items-center gap-2 text-xs font-bold text-[#0A343F]">
                <ChatCircle className="size-4" aria-hidden="true" />
                Simulasi Pesan WhatsApp (Mode Demo)
              </p>
              <h2 className="mt-1.5 text-lg font-bold tracking-tight">Pesan Siap Terkirim ke Admin</h2>
              <p className="mt-1 text-xs text-[#465B62]">
                Di website asli usaha Anda, tombol ini langsung membuka aplikasi WhatsApp dengan format berikut:
              </p>

              <pre className="mt-4 max-h-52 overflow-y-auto whitespace-pre-wrap rounded-xl border border-[#D6E0E2] bg-[#FAF9F6] p-3.5 font-sans text-xs leading-relaxed text-[#0B1E24]">
                {message}
              </pre>

              <div className="mt-4 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-[#D6E0E2] px-4 text-xs font-semibold text-[#0B1E24] hover:bg-[#EEF3F4]"
                >
                  {copied ? <Check className="size-3.5 text-[#0A343F]" aria-hidden="true" /> : <Copy className="size-3.5" aria-hidden="true" />}
                  {copied ? 'Tersalin' : 'Salin Teks'}
                </button>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="inline-flex min-h-10 items-center rounded-full bg-[#0A343F] px-5 text-xs font-bold text-white hover:bg-[#134A59]"
                >
                  Tutup
                </button>
              </div>
            </div>
          </div>
        )}
      </>
    );
  }

  const targetUrl = buildWhatsAppUrl(message) ?? '#kontak';

  return (
    <a
      href={targetUrl}
      target="_blank"
      rel="noopener noreferrer"
      data-cta="whatsapp"
      onClick={() =>
        trackWhatsAppClick({
          label: trackLabel,
          location: trackLocation,
          packageName,
          eventName,
        })
      }
      className={className ? `cursor-pointer ${className}` : 'cursor-pointer'}
    >
      {children}
    </a>
  );
}
