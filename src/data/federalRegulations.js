// Curated US federal developments that the Federal Register API does not
// surface well (statutes, executive actions, cross-cutting policy). Live
// federal rules and notices still come from api/radar-federal.js.
// See stateRegulations.js for the shape and the meaning of `asOf` / `sources`.

export const federalRegulations = [
  {
    id: 'fed-curated-002',
    jurisdiction: 'United States (Federal)',
    jurisdictionType: 'US Federal',
    title: 'TAKE IT DOWN Act (Pub. L. 119-12) — platform duties in force and under FTC enforcement',
    status: 'Effective',
    date: '2025-05-19',
    effectiveDate: '2026-05-19',
    asOf: '2026-11-28',
    url: 'https://www.ftc.gov/business-guidance/resources/complying-take-it-down-act',
    summary: 'The one federal statute with live, enforced, engineering-level duties on AI-generated content. Covered platforms — read broadly to include messaging services, gaming platforms and image or video sharing forums — must provide a plain-language notice-and-removal process for non-consensual intimate imagery, explicitly including AI-generated forgeries, reachable by people without an account. Reported content and known identical copies must be removed within 48 hours. Violations are treated as violations of an FTC rule. The FTC began enforcing the platform duties on 19 May 2026 and has written directly to the major platforms.',
    relevance: 'High',
    productImpact: 'Concrete product work: an unauthenticated reporting path, a 48-hour removal SLA, and hash-matching to catch reposts. The FTC recommends hashing and request/response logging, and good-faith removals get safe-harbour treatment.',
    source: 'curated',
    sources: [
      'https://www.ftc.gov/business-guidance/resources/complying-take-it-down-act',
      'https://www.ftc.gov/news-events/news/press-releases/2026/05/ftc-begins-enforcing-take-it-down-act',
    ],
  },
  {
    id: 'fed-curated-001',
    jurisdiction: 'United States (Federal)',
    jurisdictionType: 'US Federal',
    title: 'Executive Order 14365 — Ensuring a National Policy Framework for Artificial Intelligence',
    status: 'Executive Order',
    date: '2025-12-11',
    effectiveDate: '2025-12-11',
    asOf: '2026-11-28',
    url: 'https://www.whitehouse.gov/presidential-actions/2025/12/eliminating-state-law-obstruction-of-national-artificial-intelligence-policy/',
    summary: 'Directed the Attorney General to stand up a DOJ AI Litigation Task Force to challenge state AI laws deemed inconsistent with federal policy, and directed work toward a preemptive federal standard, carving out child safety, compute and data-centre infrastructure, and state procurement. The Task Force was created by an AG memorandum in January 2026. What it has actually done matters as much as what the order says: as of late November 2026 it has filed no standalone suit against any state. Its one courtroom action is an intervention as plaintiff, in April 2026, in xAI’s challenge to the now-repealed Colorado AI Act. No state AI law has been preempted or enjoined as a result of the order or the Task Force, no federal preemption statute has been enacted, and the FTC policy statement contemplated by the order remains a proposal.',
    relevance: 'Medium',
    productImpact: 'State AI obligations carry preemption risk as a matter of policy direction, but nothing has actually been displaced. Build state compliance on the durable core — documented testing, notice and human review — rather than betting either way on federal preemption arriving.',
    source: 'curated',
    sources: [
      'https://www.whitehouse.gov/presidential-actions/2025/12/eliminating-state-law-obstruction-of-national-artificial-intelligence-policy/',
      'https://www.lw.com/en/insights/ai-executive-order-targets-state-laws-and-seeks-uniform-federal-standards',
      'https://www.nortonrosefulbright.com/en/knowledge/publications/de3ad9de/xai-sues-doj-intervenes-enforcement-of-colorado-ai-act-suspended',
    ],
  },
];
