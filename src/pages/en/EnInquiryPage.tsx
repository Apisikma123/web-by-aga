import { useEffect, useRef, useState, type FormEvent } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle,
  Copy,
  DownloadSimple,
  Info,
  InstagramLogo,
  WarningCircle,
  WhatsappLogo,
} from '@phosphor-icons/react';
import { Link, useSearchParams } from 'react-router-dom';
import { Breadcrumbs } from '../../components/ui/Breadcrumbs';
import { Container } from '../../components/ui/Container';
import { WhatsAppLink } from '../../components/ui/WhatsAppLink';
import { btn } from '../../components/ui/button';
import { hasWhatsAppConfigured } from '../../config/site';
import { enSite } from '../../data/en/site';
import { getRouteSeo } from '../../data/seo';
import { trackEvent } from '../../lib/analytics';

interface InquiryValues {
  name: string;
  businessName: string;
  email: string;
  country: string;
  service: string;
  description: string;
  budget: string;
  timeline: string;
  honeypot: string;
}

type FieldKey = keyof InquiryValues;
type FieldErrors = Partial<Record<FieldKey, string>>;

interface ApiInquiryResult {
  readonly ok?: boolean;
  readonly delivered?: boolean;
  readonly configured?: boolean;
  readonly error?: string;
  readonly message?: string;
}

const serviceOptions = [
  { value: 'business-websites', label: 'Business Websites ($350 Launch / $750 Growth)' },
  { value: 'industrial-product-catalogs', label: 'Industrial Catalog & RFQ (From $1,100)' },
  { value: 'equipment-rental-websites', label: 'Equipment Rental Website (From $1,000)' },
  { value: 'custom-business-web-applications', label: 'Custom Business Web Application (From $2,500)' },
  { value: 'unsure', label: 'Not sure yet (Recommend architecture)' },
] as const;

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
      return !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())
        ? 'Please enter a valid email address (for example, name@company.com).'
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
  const requiredKeys: readonly FieldKey[] = ['name', 'email', 'country', 'service', 'description'];
  for (const k of requiredKeys) {
    const msg = validateField(k, v);
    if (msg) errs[k] = msg;
  }
  return errs;
}

export default function EnInquiryPage() {
  const meta = getRouteSeo('/en/inquiry');
  const [searchParams] = useSearchParams();
  const initialServiceParam = searchParams.get('service') ?? '';
  const matchedService = serviceOptions.some((o) => o.value === initialServiceParam)
    ? initialServiceParam
    : 'business-websites';

  const [values, setValues] = useState<InquiryValues>({
    name: '',
    businessName: '',
    email: '',
    country: '',
    service: matchedService,
    description: '',
    budget: '',
    timeline: '',
    honeypot: '',
  });
  const [touched, setTouched] = useState<Partial<Record<FieldKey, boolean>>>({});
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submittedBrief, setSubmittedBrief] = useState<string | null>(null);
  const [deliveryState, setDeliveryState] = useState<'idle' | 'submitting' | 'delivered' | 'local-only'>('idle');
  const [serverError, setServerError] = useState<string | null>(null);
  const [spamBlocked, setSpamBlocked] = useState(false);
  const [copied, setCopied] = useState(false);
  const briefRef = useRef<HTMLDivElement>(null);
  const mountTimeRef = useRef<number>(Date.now());
  const formStartedRef = useRef(false);

  useEffect(() => {
    if (serviceOptions.some((o) => o.value === initialServiceParam)) {
      setValues((prev) => ({ ...prev, service: initialServiceParam }));
    }
  }, [initialServiceParam]);

  const markFormStart = () => {
    if (formStartedRef.current) return;
    formStartedRef.current = true;
    trackEvent('inquiry_form_start', { service: values.service });
  };

  const setField = (key: FieldKey, val: string) => {
    markFormStart();
    const nextValues = { ...values, [key]: val };
    setValues(nextValues);
    // Clear or update error immediately once field was touched or already had an error (Baymard inline pattern)
    if (errors[key] || touched[key]) {
      const msg = validateField(key, nextValues);
      setErrors((prev) => {
        const next = { ...prev };
        if (msg) next[key] = msg;
        else delete next[key];
        return next;
      });
    }
  };

  const handleBlur = (key: FieldKey) => {
    setTouched((prev) => ({ ...prev, [key]: true }));
    const msg = validateField(key, values);
    setErrors((prev) => {
      const next = { ...prev };
      if (msg) next[key] = msg;
      else delete next[key];
      return next;
    });
  };

  const isFieldValid = (key: FieldKey): boolean =>
    Boolean(touched[key] && !errors[key] && values[key].trim().length > 0 && !validateField(key, values));

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setCopied(false);
    setServerError(null);

    if (values.honeypot.trim().length > 0) {
      setSpamBlocked(true);
      setSubmittedBrief(null);
      return;
    }

    setSpamBlocked(false);
    const nextErrors = validateInquiry(values);
    setTouched({ name: true, email: true, country: true, service: true, description: true });
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setSubmittedBrief(null);
      setDeliveryState('idle');
      return;
    }

    const serviceLabel =
      serviceOptions.find((o) => o.value === values.service)?.label ?? values.service;

    const formattedBrief = [
      'PROJECT INQUIRY BRIEF: WEB BY AGA',
      '----------------------------------------',
      `Name: ${values.name.trim()}`,
      `Email: ${values.email.trim()}`,
      `Country: ${values.country.trim()}`,
      `Business Name: ${values.businessName.trim() || 'Not specified (optional)'}`,
      `Service Track: ${serviceLabel}`,
      `Budget Notes: ${values.budget.trim() || 'Not specified (requesting quote)'}`,
      `Expected Timeline: ${values.timeline || 'Not specified'}`,
      '',
      'Project Description:',
      values.description.trim(),
    ].join('\n');

    setErrors({});
    setSubmittedBrief(formattedBrief);

    // Local static preview (localhost/127.0.0.1) has no Vercel serverless runtime unless explicitly forced.
    const isLocalStaticHost =
      typeof window !== 'undefined' &&
      (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') &&
      import.meta.env.VITE_FORCE_INQUIRY_API !== '1';

    if (isLocalStaticHost) {
      setDeliveryState('local-only');
      window.requestAnimationFrame(() => {
        briefRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      });
      return;
    }

    setDeliveryState('submitting');
    try {
      const resp = await fetch('/api/inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: values.name.trim(),
          businessName: values.businessName.trim(),
          email: values.email.trim(),
          country: values.country.trim(),
          service: values.service,
          description: values.description.trim(),
          budget: values.budget.trim(),
          timeline: values.timeline,
          website_url: values.honeypot,
          submittedAtMs: Date.now() - mountTimeRef.current,
        }),
      });

      const data = (await resp.json()) as ApiInquiryResult;
      if (resp.ok && data.delivered === true) {
        setDeliveryState('delivered');
        trackEvent('inquiry_submission_success', { service: values.service });
      } else if (data.configured === false) {
        setDeliveryState('local-only');
      } else {
        setDeliveryState('local-only');
        setServerError(data.error ?? 'Direct email delivery did not confirm receipt. Your brief stays preserved below.');
      }
    } catch {
      setDeliveryState('local-only');
      setServerError('Network connection unavailable for automated dispatch. Your brief stays preserved below.');
    }

    window.requestAnimationFrame(() => {
      briefRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
  };

  const handleCopy = async () => {
    if (!submittedBrief) return;
    try {
      await navigator.clipboard.writeText(submittedBrief);
      setCopied(true);
      trackEvent('brief_copied_or_downloaded', { service: values.service, action: 'copy' });
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleDownload = () => {
    if (!submittedBrief) return;
    const blob = new Blob([submittedBrief], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `web-by-aga-project-brief-${values.service}.txt`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    trackEvent('brief_copied_or_downloaded', { service: values.service, action: 'download' });
  };

  const errorEntries = Object.entries(errors);
  const waReady = hasWhatsAppConfigured();

  return (
    <div className="bg-paper text-ink">
      <section className="border-b border-white/10 bg-[#06181e] pb-12 pt-24 text-white sm:pb-16 sm:pt-28">
        <Container>
          <Breadcrumbs items={meta.breadcrumbs} dark />
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#e7c37e]">
            Project Inquiry &amp; Scope Brief
          </p>
          <h1 className="font-display mt-3 max-w-4xl text-balance text-3xl font-bold leading-[1.08] tracking-[-0.025em] text-white sm:text-5xl">
            Request a project quote with a clear scope brief.
          </h1>
          <p className="mt-4 max-w-[60ch] text-sm leading-relaxed text-white/85 sm:text-base">
            Complete the required fields below to validate your project requirements. When email keys are active on the server your brief transmits directly; otherwise, a copyable and downloadable brief is generated locally without storing personal data on unverified third parties.
          </p>
        </Container>
      </section>

      <section className="py-14 sm:py-18">
        <Container className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl border border-ink/14 bg-white p-6 shadow-soft sm:p-8"
            >
              <div className="flex items-start gap-3 rounded-xl border border-forest/20 bg-mist p-4 text-xs leading-relaxed text-ink">
                <Info size={18} weight="bold" className="mt-0.5 shrink-0 text-forest" aria-hidden="true" />
                <p>
                  <strong>Delivery Transparency:</strong> Submitted briefs go exclusively to our configured mail endpoint when enabled by the owner. If automatic email dispatch is not connected in this preview environment, no false &ldquo;Sent&rdquo; message is shown—you receive a ready Copy/Download brief instead.
                </p>
              </div>

              {spamBlocked && (
                <div
                  role="alert"
                  className="mt-4 rounded-xl border border-accent/40 bg-paper p-4 text-xs font-semibold text-accent"
                >
                  Submission could not be processed. Please clear browser autofill from hidden fields and retry.
                </div>
              )}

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

              {/* Honeypot anti-spam field */}
              <div className="sr-only" aria-hidden="true">
                <label htmlFor="inq-honeypot">Leave this field blank</label>
                <input
                  id="inq-honeypot"
                  name="website_url"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={values.honeypot}
                  onChange={(e) => setField('honeypot', e.target.value)}
                />
              </div>

              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <label htmlFor="inq-name" className="block text-xs font-bold text-ink">
                      Your Name <span className="text-accent">*</span>
                    </label>
                    {isFieldValid('name') && (
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-forest">
                        <CheckCircle size={13} weight="fill" aria-hidden="true" /> OK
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
                    <label htmlFor="inq-email" className="block text-xs font-bold text-ink">
                      Work Email <span className="text-accent">*</span>
                    </label>
                    {isFieldValid('email') && (
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-forest">
                        <CheckCircle size={13} weight="fill" aria-hidden="true" /> OK
                      </span>
                    )}
                  </div>
                  <input
                    id="inq-email"
                    type="email"
                    required
                    value={values.email}
                    onChange={(e) => setField('email', e.target.value)}
                    onBlur={() => handleBlur('email')}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'err-email' : undefined}
                    placeholder="name@company.com"
                    className={`mt-1.5 min-h-11 w-full rounded-xl border bg-paper px-3.5 text-sm text-ink placeholder:text-ink-muted/75 ${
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
                  <div className="flex items-center justify-between gap-2">
                    <label htmlFor="inq-country" className="block text-xs font-bold text-ink">
                      Country <span className="text-accent">*</span>
                    </label>
                    {isFieldValid('country') && (
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-forest">
                        <CheckCircle size={13} weight="fill" aria-hidden="true" /> OK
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
                    className="mt-1.5 min-h-11 w-full rounded-xl border border-line bg-paper px-3.5 text-sm text-ink placeholder:text-ink-muted/75"
                  />
                </div>
              </div>

              <div className="mt-5">
                <label htmlFor="inq-service" className="block text-xs font-bold text-ink">
                  Service Required <span className="text-accent">*</span>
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
                    Short Project Description <span className="text-accent">*</span>
                  </label>
                  {isFieldValid('description') && (
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-forest">
                      <CheckCircle size={13} weight="fill" aria-hidden="true" /> OK
                    </span>
                  )}
                </div>
                <p id="desc-helper" className="mt-0.5 text-[11px] text-ink-muted">
                  Mention what you offer, estimated page/SKU/unit count, and any current website link (min. 20 characters).
                </p>
                <textarea
                  id="inq-desc"
                  required
                  rows={5}
                  value={values.description}
                  onChange={(e) => setField('description', e.target.value)}
                  onBlur={() => handleBlur('description')}
                  aria-invalid={Boolean(errors.description)}
                  aria-describedby={errors.description ? 'desc-helper err-desc' : 'desc-helper'}
                  placeholder="e.g., We supply industrial valves and fittings and want a searchable ~25 SKU catalog with RFQ requests..."
                  className={`mt-1.5 w-full rounded-xl border bg-paper p-3.5 text-sm text-ink placeholder:text-ink-muted/75 ${
                    errors.description ? 'border-[#9f1239]' : 'border-line'
                  }`}
                />
                {errors.description && (
                  <p id="err-desc" className="mt-1 text-xs font-semibold text-[#9f1239]">
                    {errors.description}
                  </p>
                )}
              </div>

              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="inq-budget" className="block text-xs font-bold text-ink">
                    Budget <span className="font-normal text-ink-muted">(Optional)</span>
                  </label>
                  <input
                    id="inq-budget"
                    type="text"
                    value={values.budget}
                    onChange={(e) => setField('budget', e.target.value)}
                    placeholder="e.g., $750–$1,100 or leave blank"
                    className="mt-1.5 min-h-11 w-full rounded-xl border border-line bg-paper px-3.5 text-sm text-ink placeholder:text-ink-muted/75"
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
                    className="mt-1.5 min-h-11 w-full rounded-xl border border-line bg-paper px-3.5 text-sm text-ink"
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

              <p className="mt-5 text-[11px] leading-relaxed text-ink-muted">
                <strong>Privacy Notice:</strong> Your inputs are used solely to prepare and evaluate your project inquiry. When automated email dispatch is unconfigured, nothing leaves your browser until you copy, download, or send the brief yourself.
              </p>

              <button
                type="submit"
                disabled={deliveryState === 'submitting'}
                className={btn('forest', 'mt-6 min-h-12 w-full text-sm font-bold disabled:opacity-60')}
              >
                {deliveryState === 'submitting' ? 'Submitting Inquiry...' : 'Submit / Prepare Project Brief'}
                <ArrowRight size={16} weight="bold" aria-hidden="true" />
              </button>
            </form>
          </div>

          {/* RIGHT COLUMN: DELIVERY STATUS / BRIEF OUTPUT */}
          <aside className="lg:col-span-5">
            {submittedBrief ? (
              <div
                ref={briefRef}
                role="region"
                aria-label="Prepared Project Brief"
                className="rounded-2xl border border-forest/25 bg-white p-6 shadow-float"
              >
                {deliveryState === 'delivered' ? (
                  <>
                    <p className="inline-flex items-center gap-1.5 rounded-full bg-mist px-3 py-1 text-xs font-bold text-forest">
                      <CheckCircle size={15} weight="fill" aria-hidden="true" />
                      Inquiry Received by Server
                    </p>
                    <h2 className="font-display mt-3 text-xl font-bold text-ink">
                      Your inquiry has been delivered
                    </h2>
                    <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">
                      Our configured mail server confirmed delivery of your project brief. You can still save or copy a copy below for your records.
                    </p>
                  </>
                ) : (
                  <>
                    <p className="inline-flex items-center gap-1.5 rounded-full bg-mist px-3 py-1 text-xs font-bold text-accent">
                      <Info size={15} weight="fill" aria-hidden="true" />
                      Prepared Locally — Automatic Email Not Connected
                    </p>
                    <h2 className="font-display mt-3 text-xl font-bold text-ink">
                      Your Structured Project Brief is Ready
                    </h2>
                    <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">
                      {serverError ||
                        'Automatic email delivery is not connected on this environment, so no email has been sent yet. Copy or download this brief below and send it through an available contact channel.'}
                    </p>
                  </>
                )}

                <pre className="mt-4 max-h-72 overflow-y-auto whitespace-pre-wrap rounded-xl border border-line bg-paper p-4 font-sans text-xs leading-relaxed text-ink">
                  {submittedBrief}
                </pre>

                <div className="mt-4 flex flex-col gap-2.5">
                  <button
                    type="button"
                    onClick={handleCopy}
                    className={btn('forest', 'min-h-11 w-full text-xs font-bold')}
                  >
                    {copied ? <Check size={16} weight="bold" aria-hidden="true" /> : <Copy size={16} weight="bold" aria-hidden="true" />}
                    {copied ? 'Project Brief Copied' : 'Copy Project Brief'}
                  </button>

                  <button
                    type="button"
                    onClick={handleDownload}
                    className={btn('outline', 'min-h-11 w-full text-xs font-semibold')}
                  >
                    <DownloadSimple size={16} weight="bold" aria-hidden="true" />
                    Download Brief (.txt)
                  </button>

                  {waReady && (
                    <WhatsAppLink
                      message={submittedBrief}
                      trackLabel="EN Inquiry Brief WA Handoff"
                      className={btn('lime', 'min-h-11 w-full text-xs font-bold')}
                    >
                      <WhatsappLogo size={17} weight="bold" aria-hidden="true" />
                      Send Brief via WhatsApp (Optional)
                    </WhatsAppLink>
                  )}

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
                      <strong className="text-ink">1. Prepare or send your brief:</strong> Required fields validate cleanly before creating a structured scope summary.
                    </li>
                    <li>
                      <strong className="text-ink">2. Scope review:</strong> {enSite.founder} reviews feasibility, asset readiness, and exact route/SKU caps.
                    </li>
                    <li>
                      <strong className="text-ink">3. Written quotation:</strong> You receive a clear written proposal and Statement of Work prior to any commitment.
                    </li>
                  </ol>
                </div>

                <div className="rounded-2xl border border-line bg-white p-6">
                  <h3 className="font-display text-base font-bold text-ink">Other Verified Contact Channels</h3>
                  <div className="mt-4 flex flex-col gap-2.5">
                    <a
                      href={enSite.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={btn('outline', 'min-h-11 w-full justify-between px-4 text-xs font-semibold')}
                    >
                      <span className="inline-flex items-center gap-2">
                        <InstagramLogo size={16} weight="bold" aria-hidden="true" />
                        Instagram (@website_by_aga)
                      </span>
                      <ArrowUpRight size={14} weight="bold" aria-hidden="true" />
                    </a>
                    {waReady && (
                      <WhatsAppLink
                        message="Hello Aga, I would like to request a project quote for my business."
                        trackLabel="EN Inquiry Sidebar WA"
                        className={btn('outline', 'min-h-11 w-full justify-between px-4 text-xs font-semibold')}
                      >
                        <span className="inline-flex items-center gap-2">
                          <WhatsappLogo size={16} weight="bold" aria-hidden="true" />
                          WhatsApp Business (Optional)
                        </span>
                        <ArrowUpRight size={14} weight="bold" aria-hidden="true" />
                      </WhatsAppLink>
                    )}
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
