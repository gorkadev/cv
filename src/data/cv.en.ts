import type { CvData } from '../types';

/** Same rule as the Spanish version: never in the repository, never in CI. */
const PHONE = import.meta.env.VITE_CV_PHONE;

export const cvEn: CvData = {
  locale: 'en',
  documentTitle: 'Gorka Erdozáin Carrascal — Résumé',

  ui: {
    download: 'Download PDF',
    downloadHint: 'Opens the print dialog — save it as a PDF',
    theme: 'Toggle theme',
    language: 'Language',
  },

  header: {
    name: 'Gorka Erdozáin Carrascal',
    title: 'Frontend Developer · React · TypeScript · AI Tooling',
    location: 'Zaragoza, Spain',
    contacts: [
      ...(PHONE ? [{ label: PHONE }] : []),
      { label: 'hi@gorkadev.com', href: 'mailto:hi@gorkadev.com' },
      { label: 'linkedin.com/in/gorkadev', href: 'https://www.linkedin.com/in/gorkadev/' },
      { label: 'github.com/gorkadev', href: 'https://github.com/gorkadev' },
    ],
  },

  summary:
    'Frontend developer with 3+ years on a sports-management SaaS used daily by more than 700 clubs across 20+ ' +
    'countries. Specialised in React, TypeScript and design systems: I built 76 of the internal library’s 131 ' +
    'components from scratch. I also build the AI tooling my team works on top of — MCP servers, skills and an ' +
    'agentic methodology — and I run the internal training around it.',

  sections: {
    experience: 'Experience',
    projects: 'Own projects',
    skills: 'Technical stack',
    education: 'Education',
    languages: 'Languages',
  },

  experience: [
    {
      company: 'Nubapp',
      context: 'Sports-management SaaS',
      location: 'Pamplona',
      roles: [
        { title: 'Frontend Developer', period: 'Jul 2023 — Present' },
        { title: 'Internship', period: 'Mar 2023 — Jun 2023' },
      ],
      groups: [
        {
          label: 'Architecture and design system',
          items: [
            'Built 76 of the internal component library’s 131 components from scratch on top of Radix UI and Base ' +
              'UI, with compound-component APIs, strict typing and accessibility inherited from the primitives. 31 ' +
              'have no equivalent in public catalogues: booking calendar, IBAN/BIC validation, questionnaires, maps.',
            'Designed the data grid every list view in the admin panel is built on (6,200 lines): multi-selection, ' +
              'nested rows, drag reordering, configurable columns, pagination and internationalisation.',
            'Conversational interface components for the product’s AI features — an anchored auto-scrolling thread, ' +
              'messages and bubbles — 3,500 lines of my own.',
            'Restructured the frontend into a screaming architecture: 25 modules named after the domain rather than ' +
              'the technical layer, with hooks, models and tests colocated with the view that consumes them.',
          ],
        },
        {
          label: 'AI and developer experience',
          items: [
            'Designed the AI ecosystem across both product repositories: 28 in-house skills — including the ' +
              'meta-tooling that creates and syncs them — nested instructions with a self-invoking table and scope, ' +
              'and scripts that deploy them alongside the MCP servers into any agent.',
            'An advanced agentic methodology on top of that ecosystem: background subagents, task parallelisation ' +
              'across isolated worktrees, spec-driven development, and grilling sessions that close requirements ' +
              'before any code is written.',
            'Skills that wire the codebase to the team’s external tools: Jira issue management, commit and pull ' +
              'request generation, and N+1 query diagnosis with a comparative measurement published in the PR itself.',
            'An MCP server exposing the component library to agents through 7 search, lookup and validation tools, ' +
              'so generated code always starts from the real catalogue. In use across the whole frontend team.',
            'Internal training every 1–2 months for a team of 10–12 developers on agentic programming and frontend ' +
              'practice, plus onboarding for new joiners.',
          ],
        },
        {
          label: 'Backend',
          items: [
            'Backend contributions in PHP, Symfony and MySQL under a DDD architecture: use cases, controllers, ' +
              'endpoint migrations and performance diagnosis.',
          ],
        },
      ],
    },
  ],

  projects: [
    {
      name: 'api-zero',
      tagline: 'Open source · npm · MIT',
      description:
        'A typed HTTP client for TypeScript and React that deletes the hand-written API file from every project: ' +
        'retries with backoff and jitter, async interceptors for token refresh, swappable transports and Zod ' +
        'contracts. It sits underneath TanStack Query, which keeps owning the cache.',
      links: [
        { label: 'npmjs.com/org/api-zero', href: 'https://www.npmjs.com/org/api-zero' },
        { label: 'github.com/api-zero', href: 'https://github.com/api-zero' },
      ],
    },
    {
      // No public page yet: nothing in this repo or on gorkadev.com links to factory.
      name: 'factory',
      tagline: 'Active development · announced Dec 2026',
      description:
        'A software factory that turns Jira or Linear issues into pull requests with Claude Code agents ' +
        'on your own machine. Finished PRs land in an Inbox panel showing the commit they were verified ' +
        'on, four checks (tests, lint, typecheck, build), and the agent’s confidence and assumptions. A ' +
        'human signs off on every merge; task-specific bots are being added.',
      links: [],
    },
  ],

  skills: [
    {
      label: 'Frontend',
      items: ['React', 'TypeScript', 'SCSS', 'Tailwind CSS', 'Next.js'],
    },
    {
      label: 'UI and design systems',
      items: ['Radix UI', 'Base UI', 'shadcn/ui', 'Storybook', 'Accessibility'],
    },
    {
      label: 'AI and tooling',
      items: ['MCP (Model Context Protocol)', 'Agentic skills and workflows', 'Claude Code', 'GitHub Copilot', 'Rovo'],
    },
    {
      label: 'Quality',
      items: ['Vitest', 'Jest', 'Cypress'],
    },
    {
      label: 'Backend and data',
      items: ['PHP', 'Symfony', 'MySQL', 'DDD', 'Node.js'],
    },
    {
      label: 'Tooling',
      items: ['Vite', 'Docker', 'Turborepo'],
    },
  ],

  // Spanish vocational qualifications have no clean English equivalent, so the
  // level is spelled out rather than mapped onto a foreign degree name.
  education: [
    {
      degree: 'Higher Technician in Multiplatform Application Development (EQF level 5)',
      school: 'Cuatrovientos Centro Integrado, Pamplona',
      period: '2020 — 2023',
    },
    {
      degree: 'Technician in Microcomputer Systems and Networks (EQF level 4)',
      school: 'Cuatrovientos Centro Integrado, Pamplona',
      period: '2018 — 2020',
    },
  ],

  languages: [
    { name: 'Spanish', level: 'Native' },
    { name: 'English', level: 'B2 · Fluent technical reading' },
  ],
};
