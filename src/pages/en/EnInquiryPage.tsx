import { useEffect, useRef, useState, type FormEvent } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle,
  Copy,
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

type FieldErrors = Partial<Record<keyof InquiryValues, string>>;

const serviceOptions = [
  { value: 'business-websites', label: 'Business Websites (Launch / Growth)' },
  { value: 'industrial-product-catalogs', label: 'Industrial Product Catalogs & RFQ' },
  { value: 'equipment-rental-websites', label: 'Equipment Rental & Fleet Websites' },
  { value: 'custom-business-web-applications', label: 'Custom Business Web Applications' },
  { value: 'unsure', label: 'Not sure yet (Recommend architecture)' },
] as const;

const timelineOptions = [
  '',
  'Flexible / Planning stage',
  'Within 2 to 4 weeks',
  '1 to 2 months',
  '3+ months',
] as const;

function validateInquiry(v: InquiryValues): FieldErrors {
  const errs: FieldErrors = {};
  if (v.name.trim().length < 2) {
    errs.name = 'Please enter your full name (at least 2 characters).';
  }
  if (v.businessName.trim().length < 2) {
    errs.businessName = 'Please enter your business or organization name.';
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) {
    errs.email = 'Please enter a valid email address (for example, name@company.com).';
  }
  if (v.country.trim().length < 2) {
    errs.country = 'Please enter your country.';
  }
  if (!v.service) {
    errs.service = 'Please select the service track that best matches your project.';
  }
  if (v.description.trim().length < 20) {
    errs.description = 'Please describe your project goals and scope in at least 20 characters.';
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
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submittedBrief, setSubmittedBrief] = useState<string | null>(null);
  const [spamBlocked, setSpamBlocked] = useState(false);
  const [copied, setCopied] = useState(false);
  const briefRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (serviceOptions.some((o) => o.value === initialServiceParam)) {
      setValues((prev) => ({ ...prev, service: initialServiceParam }));
    }
  }, [initialServiceParam]);

  const setField = (key: keyof InquiryValues, val: string) => {
    setValues((prev) => ({ ...prev, [key]: val }));
    if (errors[key]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setCopied(false);

    if (values.honeypot.trim().length > 0) {
      setSpamBlocked(true);
      setSubmittedBrief(null);
      return;
    }

    setSpamBlocked(false);
    const nextErrors = validateInquiry(values);
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setSubmittedBrief(null);
      return;
    }

    const serviceLabel =
      serviceOptions.find((o) => o.value === values.service)?.label ?? values.service;

    const formattedBrief = [
      'PROJECT INQUIRY BRIEF: WEB BY AGA',
      '----------------------------------------',
      `Name: ${values.name.trim()}`,
      `Business: ${values.businessName.trim()}`,
      `Email: ${values.email.trim()}`,
      `Country: ${values.country.trim()}`,
      `Service Track: ${serviceLabel}`,
      `Budget Notes: ${values.budget.trim() || 'Not specified (requesting quote)'}`,
      `Expected Timeline: ${values.timeline || 'Not specified'}`,
      '',
      'Project Description:',
      values.description.trim(),
    ].join('\n');

    setErrors({});
    setSubmittedBrief(formattedBrief);
    window.requestAnimationFrame(() => {
      briefRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
  };

  const handleCopy = async () => {
    if (!submittedBrief) return;
    try {
      await navigator.clipboard.writeText(submittedBrief);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const errorEntries = Object.entries(errors);
  const waReady = hasWhatsAppConfigured();

  return (
    <div className="bg-paper text-ink">
      <section className="border-b border-white/10 bg-[#06181e] pb-12 pt-24 text-white sm:pb-16 sm:pt-28">
        <Container>
          <Breadcrumbs items={meta.breadcrumbs} dark />
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#e7c37e]">
            Project Brief Builder
          </p>
          <h1 className="font-display mt-3 max-w-4xl text-balance text-3xl font-bold leading-[1.08] tracking-[-0.025em] text-white sm:text-5xl">
            Request a project quote with a clear scope brief.
          </h1>
          <p className="mt-4 max-w-[60ch] text-sm leading-relaxed text-white/85 sm:text-base">
            Complete the fields below to validate your project requirements and generate a structured brief ready to copy or share with {enSite.founder}.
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
                  <strong>Delivery Status:</strong> This form prepares and validates your brief locally in your browser. Automated direct email submission is not connected yet; no form data is transmitted to external servers.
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
                  <label htmlFor="inq-name" className="block text-xs font-bold text-ink">
                    Your Name <span className="text-accent">*</span>
                  </label>
                  <input
                    id="inq-name"
                    type="text"
                    required
                    value={values.name}
                    onChange={(e) => setField('name', e.target.value)}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'err-name' : undefined}
                    placeholder="e.g., Daniel Tan"
                    className="mt-1.5 min-h-11 w-full rounded-xl border border-line bg-paper px-3.5 text-sm text-ink placeholder:text-ink-muted/70"
                  />
                  {errors.name && (
                    <p id="err-name" className="mt-1 text-xs font-semibold text-[#9f1239]">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="inq-business" className="block text-xs font-bold text-ink">
                    Business / Organization Name <span className="text-accent">*</span>
                  </label>
                  <input
                    id="inq-business"
                    type="text"
                    required
                    value={values.businessName}
                    onChange={(e) => setField('businessName', e.target.value)}
                    aria-invalid={Boolean(errors.businessName)}
                    aria-describedby={errors.businessName ? 'err-business' : undefined}
                    placeholder="e.g., Apex Industrial Supply"
                    className="mt-1.5 min-h-11 w-full rounded-xl border border-line bg-paper px-3.5 text-sm text-ink placeholder:text-ink-muted/70"
                  />
                  {errors.businessName && (
                    <p id="err-business" className="mt-1 text-xs font-semibold text-[#9f1239]">
                      {errors.businessName}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="inq-email" className="block text-xs font-bold text-ink">
                    Work Email <span className="text-accent">*</span>
                  </label>
                  <input
                    id="inq-email"
                    type="email"
                    required
                    value={values.email}
                    onChange={(e) => setField('email', e.target.value)}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'err-email' : undefined}
                    placeholder="name@company.com"
                    className="mt-1.5 min-h-11 w-full rounded-xl border border-line bg-paper px-3.5 text-sm text-ink placeholder:text-ink-muted/70"
                  />
                  {errors.email && (
                    <p id="err-email" className="mt-1 text-xs font-semibold text-[#9f1239]">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="inq-country" className="block text-xs font-bold text-ink">
                    Country <span className="text-accent">*</span>
                  </label>
                  <input
                    id="inq-country"
                    type="text"
                    required
                    value={values.country}
                    onChange={(e) => setField('country', e.target.value)}
                    aria-invalid={Boolean(errors.country)}
                    aria-describedby={errors.country ? 'err-country' : undefined}
                    placeholder="e.g., Singapore, Australia, Indonesia"
                    className="mt-1.5 min-h-11 w-full rounded-xl border border-line bg-paper px-3.5 text-sm text-ink placeholder:text-ink-muted/70"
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
                  Service Required <span className="text-accent">*</span>
                </label>
                <select
                  id="inq-service"
                  required
                  value={values.service}
                  onChange={(e) => setField('service', e.target.value)}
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
                <label htmlFor="inq-desc" className="block text-xs font-bold text-ink">
                  Project Description &amp; Scope <span className="text-accent">*</span>
                </label>
                <p className="mt-0.5 text-[11px] text-ink-muted">
                  Describe your business, existing website URL (if any), and the main workflow or pages you need.
                </p>
                <textarea
                  id="inq-desc"
                  required
                  rows={5}
                  value={values.description}
                  onChange={(e) => setField('description', e.target.value)}
                  aria-invalid={Boolean(errors.description)}
                  aria-describedby={errors.description ? 'err-desc' : undefined}
                  placeholder="e.g., We distribute industrial valves and fittings and want to replace our PDF price book with a searchable SKU catalog..."
                  className="mt-1.5 w-full rounded-xl border border-line bg-paper p-3.5 text-sm text-ink placeholder:text-ink-muted/70"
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
                    Budget Range or Preference (Optional)
                  </label>
                  <input
                    id="inq-budget"
                    type="text"
                    value={values.budget}
                    onChange={(e) => setField('budget', e.target.value)}
                    placeholder="Optional (or leave blank for quote)"
                    className="mt-1.5 min-h-11 w-full rounded-xl border border-line bg-paper px-3.5 text-sm text-ink placeholder:text-ink-muted/70"
                  />
                </div>

                <div>
                  <label htmlFor="inq-timeline" className="block text-xs font-bold text-ink">
                    Expected Timeline (Optional)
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
                <strong>Privacy Notice:</strong> Your inputs stay in your local browser session until you choose to copy or send them via your selected communication channel.
              </p>

              <button
                type="submit"
                className={btn('forest', 'mt-6 min-h-12 w-full text-sm font-bold')}
              >
                Generate Structured Project Brief
                <ArrowRight size={16} weight="bold" aria-hidden="true" />
              </button>
            </form>
          </div>

          {/* RIGHT COLUMN: GENERATED BRIEF OR WORKFLOW GUIDANCE */}
          <aside className="lg:col-span-5">
            {submittedBrief ? (
              <div
                ref={briefRef}
                role="region"
                aria-label="Prepared Project Brief"
                className="rounded-2xl border border-forest/25 bg-white p-6 shadow-float"
              >
                <p className="inline-flex items-center gap-1.5 rounded-full bg-mist px-3 py-1 text-xs font-bold text-forest">
                  <CheckCircle size={15} weight="fill" aria-hidden="true" />
                  Brief Prepared Locally (Not Auto-Sent)
                </p>
                <h2 className="font-display mt-3 text-xl font-bold text-ink">
                  Your Structured Project Brief is Ready
                </h2>
                <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">
                  Automated email delivery is not connected yet, so no email has been sent. Copy this brief below or send it directly through an available channel.
                </p>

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
                      <strong className="text-ink">1. Prepare your brief:</strong> Submit the form to validate fields and generate a clean summary.
                    </li>
                    <li>
                      <strong className="text-ink">2. Share via your channel:</strong> Copy the brief and send it via optional WhatsApp or Instagram DM.
                    </li>
                    <li>
                      <strong className="text-ink">3. Written scope review:</strong> Muhammad Aga Putra reviews technical feasibility and replies with a written scope quote and timeline.
                    </li>
                  </ol>
                </div>

                <div className="rounded-2xl border border-line bg-white p-6">
                  <h3 className="font-display text-base font-bold text-ink">Direct Verified Channels</h3>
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
                      Inquiry-Based Pricing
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
