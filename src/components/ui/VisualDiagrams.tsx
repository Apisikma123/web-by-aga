import {
  ArrowRight,
  ChatCircle,
  CheckCircle,
  Code,
  Database,
  FileText,
  Globe,
  HardDrives,
  Key,
  ShieldCheck,
  Wallet,
} from '@phosphor-icons/react';

type DiagramLang = 'en' | 'id';

/** Architecture diagram distinguishing fixed-scope static websites from custom database apps. */
export function StaticVsCustomDiagram({ lang = 'en' }: { readonly lang?: DiagramLang }) {
  const isEn = lang === 'en';

  return (
    <div className="grid gap-4 rounded-2xl border border-forest/15 bg-white p-5 shadow-soft sm:p-6 lg:grid-cols-2">
      <div className="flex flex-col justify-between rounded-xl border border-line bg-mist/60 p-5">
        <div>
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-2 font-display text-base font-bold text-ink">
              <Globe size={20} weight="bold" className="text-forest" aria-hidden="true" />
              {isEn ? 'Static Business Website' : 'Website Profil & Katalog Statis'}
            </span>
            <span className="rounded-full bg-forest px-2.5 py-0.5 text-[11px] font-bold text-[#e7c37e]">
              {isEn ? '$349 - $1,099' : 'Rp199.999 - Rp699.999'}
            </span>
          </div>
          <p className="mt-2 text-xs leading-relaxed text-ink-muted sm:text-[13px]">
            {isEn
              ? 'Built for speed, clarity, and direct WhatsApp contact without mandatory monthly server costs.'
              : 'Cocok untuk profil usaha, portofolio, menu QR, atau katalog produk tanpa sewa VPS bulanan wajib.'}
          </p>
        </div>

        <div className="mt-4 grid grid-cols-3 gap-2 border-t border-line pt-4 text-center">
          <div className="rounded-lg bg-white px-2 py-2.5 text-[11px] font-semibold text-ink">
            {isEn ? 'Pages & Catalog' : 'Halaman & Katalog'}
          </div>
          <div className="rounded-lg bg-white px-2 py-2.5 text-[11px] font-semibold text-ink">
            {isEn ? 'Edge CDN ($0/mo)' : 'Cloudflare Gratis'}
          </div>
          <div className="rounded-lg bg-white px-2 py-2.5 text-[11px] font-semibold text-forest">
            {isEn ? 'WhatsApp Lead' : 'Kontak WhatsApp'}
          </div>
        </div>
      </div>

      <div className="flex flex-col justify-between rounded-xl border border-[#e7c37e]/35 bg-[#06181e] p-5 text-white">
        <div>
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-2 font-display text-base font-bold text-white">
              <Database size={20} weight="bold" className="text-[#e7c37e]" aria-hidden="true" />
              {isEn ? 'Custom Business Web Application' : 'Aplikasi Web Custom (Database)'}
            </span>
            <span className="rounded-full border border-[#e7c37e]/45 px-2.5 py-0.5 text-[11px] font-bold text-[#e7c37e]">
              {isEn ? 'From $2,499' : 'Mulai Rp1.939.999'}
            </span>
          </div>
          <p className="mt-2 text-xs leading-relaxed text-white/80 sm:text-[13px]">
            {isEn
              ? 'Scoped via written specification whenever operations require user accounts, live booking locks, or SQL databases.'
              : 'Dihitung dari spesifikasi tertulis saat usaha butuh login admin/user, kunci jadwal anti-bentrok, atau database SQL.'}
          </p>
        </div>

        <div className="mt-4 grid grid-cols-3 gap-2 border-t border-white/15 pt-4 text-center">
          <div className="rounded-lg border border-white/15 bg-white/[0.06] px-2 py-2.5 text-[11px] font-semibold text-white">
            {isEn ? 'Auth & Roles' : 'Login & Peran'}
          </div>
          <div className="rounded-lg border border-white/15 bg-white/[0.06] px-2 py-2.5 text-[11px] font-semibold text-white">
            {isEn ? 'SQL & Server Host' : 'Database & Server'}
          </div>
          <div className="rounded-lg border border-[#e7c37e]/40 bg-[#0a343f] px-2 py-2.5 text-[11px] font-semibold text-[#e7c37e]">
            {isEn ? 'Written SOW' : 'Kontrak SOW'}
          </div>
        </div>
      </div>
    </div>
  );
}

/** Connected workflow schematic mapping inquiry through source code handover. */
export function WorkflowProcessDiagram({ lang = 'en' }: { readonly lang?: DiagramLang }) {
  const isEn = lang === 'en';
  const nodes = isEn
    ? [
        { num: '01', title: 'WhatsApp Brief', sub: 'Goals & scope check', icon: ChatCircle },
        { num: '02', title: 'Written SOW', sub: 'Limits & quote fixed', icon: FileText },
        { num: '03', title: '50% Deposit', sub: 'Build slot locked', icon: Wallet },
        { num: '04', title: 'Staging Review', sub: 'Desktop & mobile QA', icon: Code },
        { num: '05', title: '50% Balance', sub: 'Final launch approval', icon: CheckCircle },
        { num: '06', title: 'Code Handover', sub: 'Domain + 14-day warranty', icon: Key },
      ]
    : [
        { num: '01', title: 'Diskusi WhatsApp', sub: 'Cek kebutuhan & bahan', icon: ChatCircle },
        { num: '02', title: 'Ringkasan Tertulis', sub: 'Harga & batas paket jelas', icon: FileText },
        { num: '03', title: 'DP 50% Total', sub: 'Jadwal pengerjaan aktif', icon: Wallet },
        { num: '04', title: 'Pratinjau Staging', sub: 'Cek HP/desktop & revisi', icon: Code },
        { num: '05', title: 'Pelunasan 50%', sub: 'Konfirmasi sebelum tayang', icon: CheckCircle },
        { num: '06', title: 'Serah Terima', sub: 'Domain + file + garansi 14hr', icon: Key },
      ];

  return (
    <div className="rounded-2xl border border-white/15 bg-[#06181e]/75 p-5 sm:p-6">
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-6">
        {nodes.map((node, i) => {
          const Icon = node.icon;
          return (
            <div
              key={node.num}
              className="relative flex flex-col justify-between rounded-xl border border-white/12 bg-white/[0.04] p-4"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex size-7 items-center justify-center rounded-md bg-[#e7c37e] font-mono text-xs font-bold text-[#06181e]">
                  {node.num}
                </span>
                <Icon size={18} weight="bold" className="text-[#e7c37e]" aria-hidden="true" />
              </div>
              <div className="mt-3">
                <p className="font-display text-sm font-bold text-white">{node.title}</p>
                <p className="mt-1 text-[11px] leading-relaxed text-white/75">{node.sub}</p>
              </div>
              {i < nodes.length - 1 && (
                <ArrowRight
                  size={14}
                  weight="bold"
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-2.5 top-1/2 hidden -translate-y-1/2 text-[#e7c37e]/75 lg:block"
                />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

/** Visual asset ownership and zero lock-in handover diagram. */
export function HandoverOwnershipDiagram({ lang = 'en' }: { readonly lang?: DiagramLang }) {
  const isEn = lang === 'en';

  return (
    <div className="grid gap-4 rounded-2xl border border-line bg-paper p-5 sm:grid-cols-3 sm:p-6">
      <div className="rounded-xl border border-line bg-white p-4">
        <HardDrives size={22} weight="bold" className="text-forest" aria-hidden="true" />
        <p className="mt-2.5 font-display text-sm font-bold text-ink">
          {isEn ? 'Client Registrar & Hosting' : 'Akun Domain & Hosting Klien'}
        </p>
        <p className="mt-1 text-xs leading-relaxed text-ink-muted">
          {isEn
            ? 'Your business domain and hosting account stay registered in your own name and billing access.'
            : 'Domain dan akun hosting terdaftar atas nama usaha Anda sendiri, tidak ditahan developer.'}
        </p>
      </div>

      <div className="rounded-xl border border-line bg-white p-4">
        <Code size={22} weight="bold" className="text-forest" aria-hidden="true" />
        <p className="mt-2.5 font-display text-sm font-bold text-ink">
          {isEn ? 'Source Repository & Assets' : 'File Website & Catatan Teknis'}
        </p>
        <p className="mt-1 text-xs leading-relaxed text-ink-muted">
          {isEn
            ? 'Clean source code and deployment notes are delivered directly upon final balance payment.'
            : 'Setelah pelunasan 50% terakhir, seluruh source code dan panduan ringkas diserahkan penuh.'}
        </p>
      </div>

      <div className="rounded-xl border border-forest/20 bg-mist p-4">
        <ShieldCheck size={22} weight="bold" className="text-forest" aria-hidden="true" />
        <p className="mt-2.5 font-display text-sm font-bold text-ink">
          {isEn ? '14-Day Scope Defect Warranty' : 'Garansi Bug Teknis 14 Hari'}
        </p>
        <p className="mt-1 text-xs leading-relaxed text-ink-muted">
          {isEn
            ? 'Covers functional bugs inside signed scope; new features or external changes are quoted separately.'
            : 'Menanggung perbaikan bug teknis sesuai ruang lingkup yang disepakati tertulis sebelum mulai.'}
        </p>
      </div>
    </div>
  );
}
