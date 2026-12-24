export const enProcessWorkflow = [
  {
    step: '01',
    title: 'Consultation',
    summary:
      'Share your business details, goals, and existing links through the brief builder or WhatsApp.',
    detail:
      'Your inquiry opens a direct scoping conversation with Muhammad Aga Putra—no automated booking or obligation yet.',
  },
  {
    step: '02',
    title: 'Quote & Written Agreement',
    summary:
      'Receive a written scope summary, fixed or custom quotation, exclusions, and revision limits.',
    detail:
      'We confirm exact deliverables (static package $350–$1,100 or custom application quote) in writing before kickoff.',
  },
  {
    step: '03',
    title: '50% Deposit',
    summary:
      'Work begins once both sides approve the written scope and the initial 50% deposit is confirmed.',
    detail:
      'Online card checkout is not offered on this site; milestone invoices are settled manually as agreed.',
  },
  {
    step: '04',
    title: 'Build & Preview',
    summary:
      'I build your responsive website directly and share a private staging link for desktop and mobile review.',
    detail:
      'Test every section, form, and WhatsApp flow and send feedback within your included minor revision rounds.',
  },
  {
    step: '05',
    title: 'Final Payment & Handover',
    summary:
      'After preview approval and the remaining 50% payment, your site goes live on your domain with source handover.',
    detail:
      'Includes complete build/source assets, handover notes, and a 14-day post-launch bug-fix warranty for agreed scope.',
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
    q: 'How are project agreements handled?',
    a: 'Project proposals, scope statements, and payment milestones are agreed directly in writing with each client before development starts. I do not use automated click-through contracts on the website, and clients are always welcome to review terms with their own legal advisor.',
  },
] as const;
