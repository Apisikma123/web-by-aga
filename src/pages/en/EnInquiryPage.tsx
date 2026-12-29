import { useEffect, useRef, useState, type FormEvent } from 'react';
import { WarningCircle, ArrowRight, ArrowUpRight, Check, CheckCircle, ClipboardText, Copy, Info, InstagramLogo, ChatCircle } from '@phosphor-icons/react';
import { Link, useSearchParams } from 'react-router-dom';
import { Breadcrumbs } from '../../components/ui/Breadcrumbs';
import { Container } from '../../components/ui/Container';
import { Icon3DBadge } from '../../components/ui/Icon3DBadge';
import { WhatsAppLink } from '../../components/ui/WhatsAppLink';
import { btn } from '../../components/ui/button';
import { buildWhatsAppUrl, hasWhatsAppConfigured, PUBLIC_LEGAL_PAGES_ENABLED } from '../../config/site';
import { enPricingAddons } from '../../data/en/pricing';
import { enSite, enWaMessages } from '../../data/en/site';
import { getRouteSeo } from '../../data/seo';
import { trackEvent } from '../../lib/analytics';

interface InquiryValues {
  name: string;
  businessName: string;
  email: string;
  country: string;
  service: string;
  selectedAddons: readonly string[];
  description: string;
  budget: string;
  timeline: string;
  referenceUrl: string;
  honeypot: string;
}

type FieldKey = keyof InquiryValues;
type FieldErrors = Partial<Record<FieldKey, string>>;

const serviceOptions = [
  { value: 'business-websites', label: 'Business Presence / Corporate / Service Website ($349 Launch / $749 Growth)' },
  { value: 'landing-campaign', label: 'Landing Page or Campaign Website ($349 Launch)' },
  { value: 'restaurant-menu', label: 'Restaurant, Cafe or F&B Menu Website ($349 Launch / $749 Growth)' },
  { value: 'booking-appointments', label: 'Salon, Clinic or Service Booking Inquiries ($749 Growth / Custom DB)' },
  { value: 'portfolio-showcase', label: 'Portfolio & Project Showcase Website ($749 Growth)' },
  { value: 'industrial-product-catalogs', label: 'Retail, Fashion or Industrial Product Catalog ($749-$1,099 · Max 25 SKUs)' },
  { value: 'equipment-rental-websites', label: 'Equipment / Fleet Rental Directory ($999 · Manual Confirmation)' },
  { value: 'ecommerce-store', label: 'Ecommerce / Online Store (Custom SOW Quotation · From $2,499)' },
  { value: 'custom-business-web-applications', label: 'Custom Web Application (Custom Functional Spec · From $2,499)' },
  { value: 'unsure', label: 'Other Industry / Not Sure Yet (Recommend Architecture)' },
] as const;

const servicePrompts: Readonly<Record<string, { readonly tip: string; readonly placeholder: string }>> = {
  'business-websites': {
    tip: 'Helpful details: what you offer, main cities/countries served, key pages needed, and any current website or Instagram link.',
    placeholder: '1) Business: Accounting firm for small teams.\n2) Goal: Help prospects understand our services and reach out.\n3) Content: 4 core services, team intro, and FAQ.\n4) Visitor action: Message us on WhatsApp or copy our brief.\n5) Reference: No site yet / https://...',
  },
  'landing-campaign': {
    tip: 'Helpful details: the specific offer or event being promoted, key sections needed, and the action visitors should take.',
    placeholder: '1) Business: Training workshop provider.\n2) Goal: Explain one upcoming course clearly.\n3) Content: Syllabus, dates, fees, and speaker bio.\n4) Visitor action: Request registration details via WhatsApp.\n5) Reference: https://...',
  },
  'restaurant-menu': {
    tip: 'Helpful details: approximate menu item count, dine-in vs takeaway info, dietary labels, opening hours, and WhatsApp order flow.',
    placeholder: '1) Business: Neighborhood bakery & cafe.\n2) Goal: Share our menu clearly before customers message us.\n3) Content: ~25 drinks & pastries, allergen notes, location.\n4) Visitor action: Pick items into a WhatsApp takeaway/table inquiry.\n5) Reference: Instagram @...',
  },
  'booking-appointments': {
    tip: 'Helpful details: service/treatment count, whether manual WhatsApp confirmation is enough or live calendar locking is required.',
    placeholder: '1) Business: Hair salon / wellness studio.\n2) Goal: Show treatments and prices clearly.\n3) Content: 12 treatments, hours, and photos.\n4) Visitor action: Request preferred time via WhatsApp (or ask about live booking).\n5) Reference: https://...',
  },
  'portfolio-showcase': {
    tip: 'Helpful details: how many completed projects you want shown, project categories, and whether photos are ready.',
    placeholder: '1) Business: Interior contractor / architecture studio.\n2) Goal: Present past work neatly for prospective clients.\n3) Content: 8 completed projects across residential & office.\n4) Visitor action: Request a site consultation.\n5) Reference: https://...',
  },
  'industrial-product-catalogs': {
    tip: 'Helpful details: product type (fashion, retail, or industrial B2B), estimated SKU count (max 25 SKUs in standard tier), and whether specs/photos exist in CSV.',
    placeholder: '1) Business: Fashion brand / industrial valve supplier.\n2) Goal: Let buyers browse items and send organized inquiries.\n3) Content: ~20 products across 4 categories with sizes/specs.\n4) Visitor action: Add items to an inquiry list and continue to WhatsApp.\n5) Reference: PDF catalog / https://...',
  },
  'equipment-rental-websites': {
    tip: 'Helpful details: equipment count (max 20 units in standard tier), categories, and whether manual availability checks via WhatsApp fit your dispatch process.',
    placeholder: '1) Business: Forklift & excavator rental.\n2) Goal: Show fleet specs and coverage areas clearly.\n3) Content: 14 units across 3 categories with load specs.\n4) Visitor action: Send dates, site location, and unit inquiry via WhatsApp.\n5) Reference: https://...',
  },
  'ecommerce-store': {
    tip: 'Note: shopping carts, online payments, shipping calculation, and order dashboards are quoted via Custom SOW (never inside static packages).',
    placeholder: '1) Business: Online-first skincare / apparel store.\n2) Goal: Accept online orders directly.\n3) Content: ~40 products, variants, shipping zones.\n4) Visitor action: Add to cart, pay online, receive order status.\n5) Reference: https://...',
  },
  'custom-business-web-applications': {
    tip: 'Helpful details: internal workflow bottleneck, number of staff/user roles, and any required database records or external tools.',
    placeholder: '1) Business: Multi-branch logistics / clinic operation.\n2) Goal: Replace spreadsheet tracking with one web portal.\n3) Content: Customer records, job status, printable summaries.\n4) Visitor action: Staff log in by role to update statuses.\n5) Reference: Existing sheet / workflow notes.',
  },
  unsure: {
    tip: 'No technical terms needed. Share what your business sells and what frustrates you about your current online setup.',
    placeholder: '1) Business: ...\n2) Goal: ...\n3) Content: ...\n4) Visitor action: ...\n5) Reference: ...',
  },
};

const timelineOptions = [
  '',
  'Flexible / Planning stage',
  'Within 2 to 4 weeks',
  '1 to 2 months',
  '3+ months',
] as const;

function validateField(key: FieldKey, v: InquiryValues): string | undefined {
  switch (key) {
    case 'name':
      return v.name.trim().length < 2 ? 'Please enter your name (at least 2 characters).' : undefined;
    case 'email':
      return v.email.trim().length > 0 && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())
        ? 'Please enter a valid work email address or leave this field blank.'
        : undefined;
    case 'country':
      return v.country.trim().length < 2 ? 'Please enter your country.' : undefined;
    case 'service':
      return !v.service ? 'Please select the service track that best matches your project.' : undefined;
    case 'description':
      return v.description.trim().length < 20
        ? 'Please describe your project scope in at least 20 characters.'
        : undefined;
    default:
      return undefined;
  }
}

function validateInquiry(v: InquiryValues): FieldErrors {
  const errs: FieldErrors = {};
  const keysToValidate: readonly FieldKey[] = ['name', 'email', 'country', 'service', 'description'];
  for (const k of keysToValidate) {
    const msg = validateField(k, v);
    if (msg) errs[k] = msg;
  }
  return errs;
}

export default function EnInquiryPage() {
  const meta = getRouteSeo('/en/inquiry');
  const [searchParams] = useSearchParams();
  const initialServiceParam = searchParams.get('service') ?? '';
  const initialAddonsParam = searchParams.get('addons') ?? '';
  const initialEstimateParam = searchParams.get('estimate') ?? '';
  const initialTierParam = searchParams.get('tier') ?? '';
  const initialComplexParam = searchParams.get('complex') ?? '';

  const [values, setValues] = useState<Omit<InquiryValues, 'honeypot'>>({
    name: '',
    businessName: '',
    email: '',
    country: '',
    service: 'business-websites',
    selectedAddons: [],
    description: '',
    budget: '',
    timeline: '',
    referenceUrl: '',
  });
  const [touched, setTouched] = useState<Partial<Record<FieldKey, boolean>>>({});
  const [errors, setErrors] = useState<FieldErrors>({});
  const [preparedBrief, setPreparedBrief] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const briefRef = useRef<HTMLDivElement>(null);
  const formStartedRef = useRef(false);

  useEffect(() => {
    const parsedAddonIds = initialAddonsParam
      ? initialAddonsParam
          .split(',')
          .map((item) => item.split(':')[0] ?? '')
          .filter((id) => enPricingAddons.some((a) => a.id === id))
      : [];
    const prefillNotes: string[] = [];
    if (initialTierParam) prefillNotes.push(`Selected Package: ${initialTierParam}`);
    if (initialEstimateParam) prefillNotes.push(`Calculator Estimate: ${initialEstimateParam}`);
    if (initialComplexParam) prefillNotes.push(`Complex Requirements (Custom quote): ${initialComplexParam}`);

    setValues((prev) => ({
      ...prev,
      service: serviceOptions.some((o) => o.value === initialServiceParam) ? initialServiceParam : prev.service,
      selectedAddons: parsedAddonIds.length > 0 ? parsedAddonIds : prev.selectedAddons,
      budget: initialEstimateParam || prev.budget,
      description:
        prefillNotes.length > 0 && !prev.description
          ? `${prefillNotes.join(' | ')}\n\nProject details: `
          : prev.description,
    }));
  }, [initialAddonsParam, initialComplexParam, initialEstimateParam, initialServiceParam, initialTierParam]);

  const markFormStart = () => {
    if (formStartedRef.current) return;
    formStartedRef.current = true;
    trackEvent('brief_builder_start', { service: values.service, package: values.service, location: '/en/inquiry' });
  };

  const fullValues = (v: Omit<InquiryValues, 'honeypot'>): InquiryValues => ({ ...v, honeypot: '' });

  const setField = (key: keyof Omit<InquiryValues, 'honeypot' | 'selectedAddons'>, val: string) => {
    markFormStart();
    const isCatalogOrRentalSelected =
      val === 'industrial-product-catalogs' || val === 'equipment-rental-websites';
    const nextValues = {
      ...values,
      [key]: val,
      selectedAddons:
        key === 'service' && isCatalogOrRentalSelected
          ? values.selectedAddons.filter((id) => id !== 'us-booking-form')
          : values.selectedAddons,
    };
    setValues(nextValues);
    if (errors[key] || touched[key]) {
      const msg = validateField(key, fullValues(nextValues));
      setErrors((prev) => {
        const next = { ...prev };
        if (msg) next[key] = msg;
        else delete next[key];
        return next;
      });
    }
  };

  const toggleAddon = (addonId: string) => {
    markFormStart();
    setValues((prev) => ({
      ...prev,
      selectedAddons: prev.selectedAddons.includes(addonId)
        ? prev.selectedAddons.filter((id) => id !== addonId)
        : [...prev.selectedAddons, addonId],
    }));
  };

  const handleBlur = (key: keyof Omit<InquiryValues, 'honeypot' | 'selectedAddons'>) => {
    setTouched((prev) => ({ ...prev, [key]: true }));
    const msg = validateField(key, fullValues(values));
    setErrors((prev) => {
      const next = { ...prev };
      if (msg) next[key] = msg;
      else delete next[key];
      return next;
    });
  };

  const isFieldValid = (key: keyof Omit<InquiryValues, 'honeypot' | 'selectedAddons'>): boolean =>
    Boolean(
      touched[key] &&
        !errors[key] &&
        values[key].trim().length > 0 &&
        !validateField(key, fullValues(values))
    );

  const buildBriefText = (v: Omit<InquiryValues, 'honeypot'>): string => {
    const serviceLabel =
      serviceOptions.find((o) => o.value === v.service)?.label ?? v.service;
    const chosenAddonLabels = enPricingAddons
      .filter((a) => v.selectedAddons.includes(a.id))
      .map((a) => `${a.name} (${a.priceLabel}, ${a.unitOrCap})`);
    const lines = [
      'PROJECT INQUIRY BRIEF: WEB BY AGA',
      '----------------------------------------',
      `Name: ${v.name.trim()}`,
    ];
    if (v.businessName.trim()) lines.push(`Business: ${v.businessName.trim()}`);
    if (v.email.trim()) lines.push(`Work Email: ${v.email.trim()}`);
    lines.push(`Country: ${v.country.trim()}`);
    lines.push(`Selected Service: ${serviceLabel}`);
    if (chosenAddonLabels.length > 0) {
      lines.push(`Optional Add-Ons: ${chosenAddonLabels.join('; ')}`);
    }
    if (v.budget.trim()) lines.push(`Budget: ${v.budget.trim()}`);
    if (v.timeline) lines.push(`Expected Timeline: ${v.timeline}`);
    if (v.referenceUrl.trim()) lines.push(`Reference / Current URL: ${v.referenceUrl.trim()}`);
    lines.push('', 'Project Description:', v.description.trim());
    return lines.join('\n');
  };

  const validateAndPrepareBrief = (): string | null => {
    const nextErrors = validateInquiry(fullValues(values));
    setTouched({ name: true, email: true, country: true, service: true, description: true });
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setPreparedBrief(null);
      return null;
    }

    const formattedBrief = buildBriefText(values);
    setErrors({});
    setPreparedBrief(formattedBrief);
    return formattedBrief;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setCopied(false);

    const formattedBrief = validateAndPrepareBrief();
    if (!formattedBrief) return;

    trackEvent('brief_builder_submit', { service: values.service, package: values.service, location: '/en/inquiry' });

    const waHref = buildWhatsAppUrl(formattedBrief);
    if (waHref && typeof window !== 'undefined') {
      const opened = window.open(waHref, '_blank', 'noopener,noreferrer');
      if (opened) {
        trackEvent('whatsapp_click', { label: 'EN Inquiry Submit Continue to WhatsApp', package: values.service, location: '/en/inquiry' });
      }
    }

    window.requestAnimationFrame(() => {
      briefRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
  };

  const handleCopy = async () => {
    const briefToCopy = preparedBrief ?? validateAndPrepareBrief();
    if (!briefToCopy) return;
    try {
      await navigator.clipboard.writeText(briefToCopy);
      setCopied(true);
      trackEvent('brief_copy', { service: values.service, package: values.service, action: 'copy', location: '/en/inquiry' });
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const errorEntries = Object.entries(errors);
  const waReady = hasWhatsAppConfigured();
  const activePrompt = servicePrompts[values.service] ?? servicePrompts.unsure!;

  return (
    <div className="overflow-x-clip bg-paper text-ink">
      <section className="border-b border-white/10 bg-[#06181e] pb-12 pt-24 text-white sm:pb-16 sm:pt-28">
        <Container>
          <Breadcrumbs items={meta.breadcrumbs} dark />
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#e7c37e]">
            Two Ways to Start · Direct Developer Access
          </p>
          <h1 className="font-display mt-3 max-w-4xl text-balance text-3xl font-bold leading-[1.08] tracking-[-0.025em] text-white sm:text-5xl">
            Ask directly on WhatsApp, or prepare a project brief.
          </h1>
          <p className="mt-4 max-w-[60ch] text-sm leading-relaxed text-white/85 sm:text-base">
            Have a quick question? Message me directly on WhatsApp without filling out any form. Ready to share project scope? Use the local browser brief builder below.
          </p>

          <div className="mt-8 grid gap-4 md:grid-cols-2">
            <div className="flex flex-col justify-between rounded-2xl border border-[#e7c37e]/45 bg-white/[0.06] p-5 sm:p-6">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#e7c37e]">Path 1 · No Form Required</p>
                <h2 className="font-display mt-1.5 text-xl font-bold text-white">Direct WhatsApp Inquiry</h2>
                <p className="mt-1.5 text-xs leading-relaxed text-white/80 sm:text-sm">
                  Best for quick questions about scope fit, availability, timelines, or domain/hosting boundaries before sharing full details.
                </p>
              </div>
              <div className="mt-4 flex flex-wrap gap-3">
                <WhatsAppLink
                  message={enWaMessages.general}
                  trackLabel="EN Inquiry Direct WhatsApp Path 1"
                  trackLocation="en-inquiry-path-1"
                  eventName="inquiry_direct_click"
                  className={btn('lime', 'min-h-11 px-5 text-xs font-bold sm:text-sm')}
                >
                  <ChatCircle size={17} weight="fill" aria-hidden="true" className="shrink-0" />
                  Chat Directly on WhatsApp
                </WhatsAppLink>
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-white/20 bg-white/[0.04] p-5 sm:p-6">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#82c9d6]">Path 2 · Local Browser Tool</p>
                <h2 className="font-display mt-1.5 text-xl font-bold text-white">Prepare a Project Brief</h2>
                <p className="mt-1.5 text-xs leading-relaxed text-white/80 sm:text-sm">
                  Fill 4 quick fields below to format a structured scope draft locally in your browser (zero server storage), ready to review before sending.
                </p>
              </div>
              <div className="mt-4">
                <a
                  href="#en-brief-builder"
                  className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/30 px-5 text-xs font-bold text-white transition-base hover:border-[#e7c37e] hover:text-[#e7c37e] sm:text-sm"
                >
                  Go to Brief Builder
                  <ArrowRight size={15} weight="bold" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section id="en-brief-builder" className="py-14 sm:py-18">
        <Container className="grid gap-10 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl border border-ink/14 bg-white p-6 shadow-soft sm:p-8"
            >
              <div className="flex items-start gap-3.5 rounded-xl border border-forest/20 bg-mist p-4 text-xs leading-relaxed text-ink">
                <Icon3DBadge icon={ClipboardText} tone="petrol" size="sm" />
                <p className="pt-0.5">
                  <strong>How This Works:</strong> Your brief is formatted locally inside your browser without storing form data or sending it to any server. Clicking <strong>Continue to WhatsApp</strong> opens WhatsApp so you can review and send it directly.
                </p>
              </div>

              {errorEntries.length > 0 && (
                <div
                  role="alert"
                  aria-live="assertive"
                  className="mt-4 rounded-xl border border-[#9f1239]/30 bg-[#fff1f2] p-4 text-xs text-[#881337]"
                >
                  <p className="flex items-center gap-1.5 font-bold">
                    <WarningCircle size={16} weight="bold" aria-hidden="true" />
                    Please check {errorEntries.length} required {errorEntries.length === 1 ? 'field' : 'fields'}:
                  </p>
                  <ul className="mt-1.5 list-disc space-y-0.5 pl-5">
                    {errorEntries.map(([key, msg]) => (
                      <li key={key}>{msg}</li>
                    ))}
                  </ul>
                </div>
              )}

              <p className="mt-4 text-xs font-bold uppercase tracking-[0.12em] text-forest">
                Quick Inquiry (4 Required Fields · Ready in 30 Seconds)
              </p>

              <div className="mt-3 grid gap-5 sm:grid-cols-2">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <label htmlFor="inq-name" className="block text-xs font-bold text-ink">
                      Your Name <span className="text-accent">*</span>
                    </label>
                    {isFieldValid('name') && (
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-forest">
                        <CheckCircle size={13} weight="bold" aria-hidden="true" /> OK
                      </span>
                    )}
                  </div>
                  <input
                    id="inq-name"
                    type="text"
                    required
                    value={values.name}
                    onChange={(e) => setField('name', e.target.value)}
                    onBlur={() => handleBlur('name')}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'err-name' : undefined}
                    placeholder="e.g., Daniel Tan"
                    className={`mt-1.5 min-h-11 w-full rounded-xl border bg-paper px-3.5 text-sm text-ink placeholder:text-ink-muted/75 ${
                      errors.name ? 'border-[#9f1239]' : 'border-line'
                    }`}
                  />
                  {errors.name && (
                    <p id="err-name" className="mt-1 text-xs font-semibold text-[#9f1239]">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <div className="flex items-center justify-between gap-2">
                    <label htmlFor="inq-country" className="block text-xs font-bold text-ink">
                      Country <span className="text-accent">*</span>
                    </label>
                    {isFieldValid('country') && (
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-forest">
                        <CheckCircle size={13} weight="bold" aria-hidden="true" /> OK
                      </span>
                    )}
                  </div>
                  <input
                    id="inq-country"
                    type="text"
                    required
                    value={values.country}
                    onChange={(e) => setField('country', e.target.value)}
                    onBlur={() => handleBlur('country')}
                    aria-invalid={Boolean(errors.country)}
                    aria-describedby={errors.country ? 'err-country' : undefined}
                    placeholder="e.g., Singapore, Australia, US"
                    className={`mt-1.5 min-h-11 w-full rounded-xl border bg-paper px-3.5 text-sm text-ink placeholder:text-ink-muted/75 ${
                      errors.country ? 'border-[#9f1239]' : 'border-line'
                    }`}
                  />
                  {errors.country && (
                    <p id="err-country" className="mt-1 text-xs font-semibold text-[#9f1239]">
                      {errors.country}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-5">
                <label htmlFor="inq-service" className="block text-xs font-bold text-ink">
                  Website Type / Service Track <span className="text-accent">*</span>
                </label>
                <select
                  id="inq-service"
                  required
                  value={values.service}
                  onChange={(e) => setField('service', e.target.value)}
                  onBlur={() => handleBlur('service')}
                  aria-invalid={Boolean(errors.service)}
                  aria-describedby={errors.service ? 'err-service' : undefined}
                  className="mt-1.5 min-h-11 w-full rounded-xl border border-line bg-paper px-3.5 text-sm text-ink"
                >
                  {serviceOptions.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
                {errors.service && (
                  <p id="err-service" className="mt-1 text-xs font-semibold text-[#9f1239]">
                    {errors.service}
                  </p>
                )}
              </div>

              <div className="mt-5">
                <div className="flex items-center justify-between gap-2">
                  <label htmlFor="inq-desc" className="block text-xs font-bold text-ink">
                    Short Project Summary <span className="text-accent">*</span>
                  </label>
                  {isFieldValid('description') && (
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-forest">
                      <CheckCircle size={13} weight="bold" aria-hidden="true" /> OK
                    </span>
                  )}
                </div>
                <p id="desc-helper" className="mt-1 text-[11px] leading-relaxed text-ink-muted">
                  <strong className="text-ink">Tip:</strong> Share what your business offers, key pages/items needed, and desired action. {activePrompt.tip}
                </p>
                <textarea
                  id="inq-desc"
                  required
                  rows={4}
                  value={values.description}
                  onChange={(e) => setField('description', e.target.value)}
                  onBlur={() => handleBlur('description')}
                  aria-invalid={Boolean(errors.description)}
                  aria-describedby={errors.description ? 'desc-helper err-desc' : 'desc-helper'}
                  placeholder={activePrompt.placeholder}
                  className={`mt-2 w-full rounded-xl border bg-paper p-3.5 text-sm text-ink placeholder:text-ink-muted/75 ${
                    errors.description ? 'border-[#9f1239]' : 'border-line'
                  }`}
                />
                {errors.description && (
                  <p id="err-desc" className="mt-1 text-xs font-semibold text-[#9f1239]">
                    {errors.description}
                  </p>
                )}
              </div>

              <details className="group mt-5 rounded-xl border border-line bg-paper p-4">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-xs font-bold text-forest [&::-webkit-details-marker]:hidden">
                  <span>+ Detailed Project Brief (Optional: company info, budget, timeline, add-ons &amp; reference)</span>
                  <span className="shrink-0 rounded-full border border-forest/25 bg-white px-2.5 py-0.5 text-[11px]">
                    Expand / Skip
                  </span>
                </summary>

                <div className="mt-4 space-y-5 border-t border-line pt-4">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="inq-business" className="block text-xs font-bold text-ink">
                        Business Name <span className="font-normal text-ink-muted">(Optional)</span>
                      </label>
                      <input
                        id="inq-business"
                        type="text"
                        value={values.businessName}
                        onChange={(e) => setField('businessName', e.target.value)}
                        placeholder="e.g., Apex Industrial Supply"
                        className="mt-1.5 min-h-11 w-full rounded-xl border border-line bg-white px-3.5 text-sm text-ink placeholder:text-ink-muted/75"
                      />
                    </div>

                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <label htmlFor="inq-email" className="block text-xs font-bold text-ink">
                          Work Email <span className="font-normal text-ink-muted">(Optional)</span>
                        </label>
                        {isFieldValid('email') && (
                          <span className="inline-flex items-center gap-1 text-xs font-semibold text-forest">
                            <CheckCircle size={13} weight="bold" aria-hidden="true" /> OK
                          </span>
                        )}
                      </div>
                      <input
                        id="inq-email"
                        type="email"
                        value={values.email}
                        onChange={(e) => setField('email', e.target.value)}
                        onBlur={() => handleBlur('email')}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'err-email' : undefined}
                        placeholder="name@company.com (optional)"
                        className={`mt-1.5 min-h-11 w-full rounded-xl border bg-white px-3.5 text-sm text-ink placeholder:text-ink-muted/75 ${
                          errors.email ? 'border-[#9f1239]' : 'border-line'
                        }`}
                      />
                      {errors.email && (
                        <p id="err-email" className="mt-1 text-xs font-semibold text-[#9f1239]">
                          {errors.email}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="inq-budget" className="block text-xs font-bold text-ink">
                        Budget (USD) <span className="font-normal text-ink-muted">(Optional)</span>
                      </label>
                      <input
                        id="inq-budget"
                        type="text"
                        value={values.budget}
                        onChange={(e) => setField('budget', e.target.value)}
                        placeholder="e.g., $749-$1,099 or leave blank"
                        className="mt-1.5 min-h-11 w-full rounded-xl border border-line bg-white px-3.5 text-sm text-ink placeholder:text-ink-muted/75"
                      />
                    </div>

                    <div>
                      <label htmlFor="inq-timeline" className="block text-xs font-bold text-ink">
                        Expected Timeline <span className="font-normal text-ink-muted">(Optional)</span>
                      </label>
                      <select
                        id="inq-timeline"
                        value={values.timeline}
                        onChange={(e) => setField('timeline', e.target.value)}
                        className="mt-1.5 min-h-11 w-full rounded-xl border border-line bg-white px-3.5 text-sm text-ink"
                      >
                        <option value="">Select timeline (optional)</option>
                        {timelineOptions
                          .filter((t) => t.length > 0)
                          .map((t) => (
                            <option key={t} value={t}>
                              {t}
                            </option>
                          ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="inq-reference" className="block text-xs font-bold text-ink">
                      Current Website or Reference Link <span className="font-normal text-ink-muted">(Optional)</span>
                    </label>
                    <input
                      id="inq-reference"
                      type="text"
                      value={values.referenceUrl}
                      onChange={(e) => setField('referenceUrl', e.target.value)}
                      placeholder="https://... (optional)"
                      className="mt-1.5 min-h-11 w-full rounded-xl border border-line bg-white px-3.5 text-sm text-ink placeholder:text-ink-muted/75"
                    />
                  </div>

                  <div>
                    <p className="block text-xs font-bold text-ink">
                      Optional Add-Ons <span className="font-normal text-ink-muted">(select any to include in your brief)</span>
                    </p>
                    <div className="mt-2 grid gap-2 sm:grid-cols-2">
                      {enPricingAddons.map((addon) => {
                        const includedInService =
                          addon.id === 'us-advanced-form' && values.service === 'industrial-product-catalogs';
                        const checked = !includedInService && values.selectedAddons.includes(addon.id);
                        return (
                          <label
                            key={addon.id}
                            className={`flex min-h-11 items-start gap-2.5 rounded-xl border px-3 py-2.5 text-xs transition-base ${
                              includedInService
                                ? 'cursor-default border-forest/30 bg-mist/70 text-ink opacity-85'
                                : checked
                                  ? 'cursor-pointer border-forest bg-forest text-white'
                                  : 'cursor-pointer border-line bg-white text-ink hover:border-forest'
                            }`}
                          >
                            <input
                              type="checkbox"
                              checked={checked}
                              disabled={includedInService}
                              onChange={() => !includedInService && toggleAddon(addon.id)}
                              className="mt-0.5 size-4 shrink-0 accent-lime"
                            />
                            <span className="min-w-0 leading-snug">
                              <span className="block font-bold">{addon.name}</span>
                              <span className={`block text-[11px] tabular-nums ${checked ? 'text-lime' : 'text-ink-muted'}`}>
                                {includedInService
                                  ? 'Included in B2B Product Catalog Website'
                                  : `${addon.priceLabel} (${addon.unitOrCap})`}
                              </span>
                            </span>
                          </label>
                        );
                      })}
                    </div>
                    {values.selectedAddons.includes('us-extra-page') &&
                      (values.service === 'landing-campaign' || values.service === 'business-websites') && (
                        <p className="mt-2 rounded-xl border border-forest/20 bg-mist px-3.5 py-2 text-xs leading-relaxed text-ink">
                          <strong>Multi-Page Projects (2–5 Pages):</strong> Business Launch ($349) stays strictly 1 landing route and cannot be expanded with $49 Additional Standard Page add-ons; multi-page navigation starts on Business Growth ($749, max 5 pages).
                        </p>
                      )}
                  </div>
                </div>
              </details>

              <p className="mt-5 rounded-xl border border-line bg-mist px-4 py-3 text-xs leading-relaxed text-ink">
                <strong>Before You Continue:</strong> This form prepares your project brief locally in your browser without storing data in a website database or charging payment. Clicking <strong>Continue to WhatsApp</strong> opens your draft in WhatsApp so you can review and send it manually; sending an inquiry is <strong>not</strong> a binding contract, invoice, or reserved slot. Use <strong>Copy Project Brief</strong> if you want to paste the text into another messaging channel.
                {PUBLIC_LEGAL_PAGES_ENABLED && (
                  <>
                    {' '}
                    See the{' '}
                    <Link to="/en/privacy" className="font-semibold text-forest underline hover:text-accent">
                      Privacy Notice
                    </Link>{' '}
                    and{' '}
                    <Link to="/en/terms" className="font-semibold text-forest underline hover:text-accent">
                      Website Terms of Use
                    </Link>
                    .
                  </>
                )}
              </p>

              <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                <button
                  type="submit"
                  className={btn('forest', 'min-h-12 flex-1 text-sm font-bold')}
                >
                  <ChatCircle size={18} weight="bold" aria-hidden="true" />
                  Continue to WhatsApp
                  <ArrowRight size={16} weight="bold" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={handleCopy}
                  className={btn('outline', 'min-h-12 text-xs font-semibold sm:px-5')}
                >
                  {copied ? <Check size={16} weight="bold" aria-hidden="true" /> : <Copy size={16} weight="bold" aria-hidden="true" />}
                  {copied ? 'Project Brief Copied' : 'Copy Project Brief'}
                </button>
              </div>
            </form>
          </div>

          {/* RIGHT COLUMN: PREPARED BRIEF & MANUAL HANDOFF ACTIONS */}
          <aside className="min-w-0 lg:col-span-5">
            {preparedBrief ? (
              <div
                ref={briefRef}
                role="region"
                aria-label="Prepared WhatsApp Project Brief"
                className="min-w-0 rounded-2xl border border-forest/25 bg-white p-5 shadow-float sm:p-6"
              >
                <p className="inline-flex items-center gap-1.5 rounded-full bg-mist px-3 py-1 text-xs font-bold text-forest">
                  <Info size={15} weight="bold" aria-hidden="true" />
                  Message Ready for Review in WhatsApp
                </p>
                <h2 className="font-display mt-3 text-xl font-bold text-ink">
                  Review Your Message in WhatsApp
                </h2>
                <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">
                  Nothing is sent automatically. Check the structured message below, review it inside WhatsApp, and press <strong>Send</strong> to contact Web by Aga (or copy the text below).
                </p>

                <pre className="mt-4 max-h-72 overflow-y-auto whitespace-pre-wrap break-words rounded-xl border border-line bg-paper p-4 font-sans text-xs leading-relaxed text-ink">
                  {preparedBrief}
                </pre>

                <div className="mt-4 flex flex-col gap-2.5">
                  {waReady && (
                    <WhatsAppLink
                      message={preparedBrief}
                      trackLabel="EN Inquiry Brief Continue to WhatsApp"
                      className={btn('forest', 'min-h-12 w-full text-xs font-bold sm:text-sm')}
                    >
                      <ChatCircle size={18} weight="bold" aria-hidden="true" />
                      Continue to WhatsApp
                      <ArrowUpRight size={15} weight="bold" aria-hidden="true" />
                    </WhatsAppLink>
                  )}

                  <button
                    type="button"
                    onClick={handleCopy}
                    className={btn('outline', 'min-h-11 w-full text-xs font-semibold')}
                  >
                    {copied ? <Check size={16} weight="bold" aria-hidden="true" /> : <Copy size={16} weight="bold" aria-hidden="true" />}
                    {copied ? 'Project Brief Copied' : 'Copy Project Brief'}
                  </button>

                  <a
                    href={enSite.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={btn('outline', 'min-h-11 w-full text-xs font-semibold')}
                  >
                    <InstagramLogo size={17} weight="bold" aria-hidden="true" />
                    Message on Instagram (@website_by_aga)
                    <ArrowUpRight size={14} weight="bold" aria-hidden="true" />
                  </a>
                </div>
              </div>
            ) : (
              <div className="space-y-5">
                <div className="rounded-2xl border border-line bg-mist p-6">
                  <h2 className="font-display text-xl font-bold text-ink">What Happens Next</h2>
                  <ol className="mt-4 space-y-3 text-xs leading-relaxed text-ink-muted sm:text-sm">
                    <li>
                      <strong className="text-ink">1. Prepare your brief:</strong> Fill in required fields so your scope summary includes everything needed for a written quote.
                    </li>
                    <li>
                      <strong className="text-ink">2. Send on WhatsApp:</strong> Click Continue to WhatsApp (or Copy Project Brief) and press Send inside WhatsApp.
                    </li>
                    <li>
                      <strong className="text-ink">3. Written scope quotation:</strong> {enSite.developer} reviews feasibility and replies with clear deliverables and milestones.
                    </li>
                  </ol>
                </div>

                <div className="rounded-2xl border border-line bg-white p-6">
                  <h3 className="font-display text-base font-bold text-ink">Direct Contact Channels</h3>
                  <div className="mt-4 flex flex-col gap-2.5">
                    {waReady && (
                      <WhatsAppLink
                        message="Hello Aga, I would like to request a project quote for my business."
                        trackLabel="EN Inquiry Sidebar Direct WA"
                        className={btn('forest', 'min-h-11 w-full justify-between px-4 text-xs font-bold')}
                      >
                        <span className="inline-flex min-w-0 items-center gap-2 truncate">
                          <ChatCircle size={16} weight="bold" aria-hidden="true" className="shrink-0" />
                          <span className="truncate">Chat on WhatsApp Directly</span>
                        </span>
                        <ArrowUpRight size={14} weight="bold" aria-hidden="true" className="shrink-0" />
                      </WhatsAppLink>
                    )}
                    <a
                      href={enSite.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={btn('outline', 'min-h-11 w-full justify-between px-4 text-xs font-semibold')}
                    >
                      <span className="inline-flex min-w-0 items-center gap-2 truncate">
                        <InstagramLogo size={16} weight="bold" aria-hidden="true" className="shrink-0" />
                        <span className="truncate">Instagram (@website_by_aga)</span>
                      </span>
                      <ArrowUpRight size={14} weight="bold" aria-hidden="true" className="shrink-0" />
                    </a>
                  </div>
                  <p className="mt-4 text-[11px] text-ink-muted">
                    Review{' '}
                    <Link to="/en/process" className="font-semibold text-forest underline">
                      Process &amp; Handover Terms
                    </Link>{' '}
                    or{' '}
                    <Link to="/en/pricing" className="font-semibold text-forest underline">
                      Starting Prices &amp; Scope
                    </Link>
                    .
                  </p>
                </div>
              </div>
            )}
          </aside>
        </Container>
      </section>
    </div>
  );
}
