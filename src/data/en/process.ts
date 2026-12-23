export const enProcessWorkflow = [
  {
    step: '01',
    title: 'Send a Project Inquiry Through WhatsApp',
    summary:
      'Complete the Project Brief Builder or contact Web by Aga via WhatsApp with your business details, target service, and goals.',
    detail:
      'Web development engagements are not instant online bookings. Your WhatsApp inquiry opens the scoping conversation cleanly before any price or schedule commitment.',
  },
  {
    step: '02',
    title: 'Scope & Material Review',
    summary:
      'I inspect your existing links, page/SKU/fleet requirements, and client-supplied content to recommend the cleanest fit.',
    detail:
      'I verify whether a fixed-scope static website ($350 to $1,100) fits cleanly or whether authentication, relational databases, and custom logic require a custom application quote.',
  },
  {
    step: '03',
    title: 'Written Quotation & SOW',
    summary:
      'You receive a formal written quotation and Statement of Work detailing deliverables, exclusions, revision limits, and milestones.',
    detail:
      'Every project is quoted in writing based on verified scope boundaries. No hidden recurring studio retainers or verbal-only promises.',
  },
  {
    step: '04',
    title: 'Agreement & Initial Payment',
    summary:
      'Once both parties agree on the written scope and agreement terms, initial milestone payment is settled manually per the invoice.',
    detail:
      'Online card checkout is not offered on this website. Work starts only after written approval and verified initial milestone payment.',
  },
  {
    step: '05',
    title: 'Development & Staging Review',
    summary:
      'Your site or application is built directly by Muhammad Aga Putra and deployed to a private staging link for structured inspection.',
    detail:
      'You test desktop and mobile views and consolidate feedback into included minor revision rounds within the agreed SOW scope.',
  },
  {
    step: '06',
    title: 'Final Payment, Launch & Handover',
    summary:
      'Upon staging sign-off and verified final milestone payment, the website launches on your client-owned domain with full source code handover.',
    detail:
      'You receive the complete repository/build assets, handover notes, and a bounded 14-day post-launch bug-fix window for agreed scope defects.',
  },
] as const;

export const enAgreementWalkthrough = [
  {
    stage: 'Project Proposal',
    note: 'Summarizes recommended architecture, key deliverables, exclusions, and estimated timeline after initial discovery.',
  },
  {
    stage: 'Statement of Work (SOW)',
    note: 'Lists exact pages, SKU/unit import caps, client-supplied inputs, revision limits, and acceptance criteria.',
  },
  {
    stage: 'Project Agreement',
    note: 'Defines milestone payments, cancellation terms, IP transfer upon full payment, and third-party license boundaries.',
  },
  {
    stage: 'Handover & Invoice Records',
    note: 'Milestone invoices and a formal Handover Checklist confirm domain ownership, repository transfer, and warranty start date.',
  },
] as const;

export const enWarrantyPolicy = {
  window: '14-Day Post-Launch Bug-Fix Window',
  covered: [
    'Functional or layout defects inside the originally agreed SOW scope.',
    'Broken internal links, responsive overflow regressions, or form validation errors in delivered code.',
    'Configuration issues in the delivered repository or build setup.',
  ],
  excluded: [
    'New features, extra pages, or workflow changes outside the signed SOW (handled via Change Request).',
    'Content, copy, or image replacements requested after final launch sign-off.',
    'Outages or policy changes caused by third-party registrars, hosting providers, APIs, or external tools outside the developer’s control.',
  ],
} as const;

export const enTrustFaqs = [
  {
    q: 'How does remote collaboration work across time zones?',
    a: 'Web by Aga operates remotely from Indonesia (UTC+7). Most project communication runs asynchronously through clear written briefs, staging preview links, and structured feedback lists so international teams never lose time waiting for unnecessary calls.',
  },
  {
    q: 'Who actually builds the website?',
    a: 'Every project is scoped, engineered, and reviewed directly by Muhammad Aga Putra. Your requirements are not passed down to anonymous subcontractors.',
  },
  {
    q: 'How are revisions and scope changes handled?',
    a: 'Minor copy, styling, or layout adjustments within the agreed SOW are grouped into structured revision rounds during staging review. Requests that add new pages, custom integrations, or database logic are quoted separately as a transparent Change Request before implementation.',
  },
  {
    q: 'What happens at handover?',
    a: 'Upon final payment, your domain remains registered in your own account and you receive the complete source code and production assets alongside a handover checklist.',
  },
  {
    q: 'Do you provide legally binding contracts directly on the website?',
    a: 'Internal proposal, SOW, agreement, and invoice templates are prepared in draft form and reviewed directly with each client per project. I do not offer instant click-through e-signing or claim that internal drafts replace independent legal counsel.',
  },
] as const;
