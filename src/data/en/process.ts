export const enProcessWorkflow = [
  {
    step: '01',
    title: 'Discovery & Scope Alignment',
    summary:
      'You submit your business profile, target service track, and existing materials through the Project Brief Builder or direct channels.',
    detail:
      'We evaluate whether a static fixed-scope build or a custom database application actually fits your workflow, then define deliverables, exclusions, timeline, and client inputs in writing.',
  },
  {
    step: '02',
    title: 'Written Proposal, SOW & Deposit',
    summary:
      'Before engineering starts, both parties review the written scope summary, milestone schedule, and revision boundaries.',
    detail:
      'Work begins once the scope is agreed in writing and the initial 50% milestone deposit is settled. No hidden retainers or undocumented scope assumptions.',
  },
  {
    step: '03',
    title: 'Development & Staging Review',
    summary:
      'The site or application is built directly by Muhammad Aga Putra and deployed to a private staging URL for your review.',
    detail:
      'You inspect layouts across desktop and mobile and consolidate feedback into structured minor revision rounds (typically 2 rounds, or up to 4 rounds for Business Growth builds).',
  },
  {
    step: '04',
    title: 'Final Sign-Off, Launch & Handover',
    summary:
      'After staging approval and final milestone settlement, the site goes live on your domain and full ownership transfers to you.',
    detail:
      'You receive the complete source code repository/files, deployment notes, and a 14-day post-launch bug-fix window covering defects within the agreed scope.',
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
    a: 'Internal proposal, SOW, agreement, and invoice templates are prepared in draft form and reviewed with each client per project. We do not offer instant click-through e-signing or claim that internal drafts replace independent legal counsel.',
  },
] as const;
