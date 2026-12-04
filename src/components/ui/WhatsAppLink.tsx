import type { ReactNode } from 'react';
import { buildWhatsAppUrl } from '../../config/site';

interface WhatsAppLinkProps {
  message: string;
  className?: string;
  children: ReactNode;
}

/**
 * Link WhatsApp dengan pesan otomatis. Jika nomor di src/config/site.ts
 * belum diisi, dirender sebagai tombol nonaktif agar tidak ada link palsu.
 */
export function WhatsAppLink({ message, className, children }: WhatsAppLinkProps) {
  const url = buildWhatsAppUrl(message);

  if (!url) {
    return (
      <button type="button" disabled title="Nomor WhatsApp belum diatur" className={className}>
        {children}
      </button>
    );
  }

  return (
    <a href={url} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
    </a>
  );
}
