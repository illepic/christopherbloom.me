/**
 * The résumé as data. The site's /resume page and every PDF render from this.
 * Versions for a specific audience live in ./variants (kept out of git) and start from `base`.
 */

export type Link = { label: string; href: string };

export type Job = {
  org: string;
  place?: string;
  period: string;
  /** One line on what the organization is. */
  about?: string;
  roles: { title: string; period?: string }[];
  bullets: string[];
};

export type Resume = {
  name: string;
  /** Short role line under the name. */
  headline: string;
  tagline: string;
  location: string;
  /** Private contact details. Empty on the public version. */
  email?: string;
  phone?: string;
  links: Link[];
  summary: string[];
  skills: { label: string; items: string }[];
  experience: Job[];
  earlier: { org: string; title: string; period: string; note?: string }[];
  projects: { name: string; text: string }[];
  community: { label: string; text: string }[];
  education: string[];
};

export const base: Resume = {
  name: 'Christopher Bloom',
  headline: 'Forward-deployed Engineer',
  tagline: 'design systems, front-end architecture, agent-driven engineering',
  location: 'Portland, Oregon',
  links: [
    { label: 'christopherbloom.me', href: 'https://christopherbloom.me' },
    { label: 'linkedin.com/in/illepic', href: 'https://www.linkedin.com/in/illepic' },
    { label: 'github.com/illepic', href: 'https://github.com/illepic' },
  ],
  summary: [
    "Engineer with nearly 20 years of work where design and front-end engineering meet. I built the design-token engine and the Figma Variables importer behind Knapsack's design-system platform, which Fortune 500 design-system teams run in production. Before that I led a front-end group of more than 20 engineers at Phase2 and was front-end architect on large e-commerce sites, including maccosmetics.com and esteelauder.com.",
    "Today I build with AI coding agents such as Claude Code and Cursor. I get accurate, production-quality prototypes and product code out of them because I wrote this kind of code by hand for two decades. I often make the case for a direction by building a demo or proof of concept on a team's own components and showing it to their design and engineering leaders.",
  ],
  skills: [
    {
      label: 'Front end',
      items:
        'TypeScript, JavaScript, React, Next.js, HTML, CSS, web components, component architecture, XState state machines, GraphQL, Tailwind CSS',
    },
    {
      label: 'Design systems',
      items:
        'design tokens and theming, multi-brand and multi-mode systems, reusable component libraries, documentation, design-to-code workflows',
    },
    { label: 'Figma', items: 'Variables, Plugin API, REST API, Code Connect, Tokens Studio' },
    {
      label: 'Back end',
      items: 'Node.js, GraphQL (Apollo Server), PostgreSQL, Hasura, Auth0, SAML and OIDC single sign-on',
    },
    {
      label: 'AI-assisted development',
      items:
        'Claude Code, Cursor, Model Context Protocol (MCP), Vercel eve, Anthropic API; specifications and plans, parallel agents, independent agent review, machine-enforced guardrails',
    },
    {
      label: 'Quality',
      items: 'accessibility, performance, responsive implementation, strict TypeScript, Playwright, Vitest',
    },
    {
      label: 'Mobile',
      items: 'React Native and Expo, with tokens and state machines shared between web and native',
    },
  ],
  experience: [
    {
      org: 'Knapsack',
      place: 'Portland, Oregon',
      period: '2021 to present',
      about:
        "A design-system platform that connects an enterprise's components, design tokens and documentation to its code and its AI tools.",
      roles: [
        { title: 'Forward-deployed Engineer', period: '2025 to present' },
        { title: 'Principal Front-end Engineer', period: '2021 to 2025' },
      ],
      bullets: [
        "Built most of the platform's design-token engine across about 145 pull requests: output formats, validation, a Tokens Studio parser, and a collections-and-modes model that mirrors Figma Variables.",
        "Built and owned the Figma Variables importer, which validates a designer's variables and reports broken references inside the Figma plugin before export.",
        "Built a Figma plugin alone that re-tokenizes a global apparel brand's variables, during four weeks embedded in their design-system repository with more than 20 merged pull requests.",
        "Builds demos and proofs of concept on enterprise teams' own components to help design and engineering leaders evaluate direction early; more than 400 customer and prospect meetings since 2021.",
        'Tech lead for Knapsack on an enterprise AI design-system engagement at a Fortune Global 500 pharmaceutical company, and owner of the rollout that connected their design system to AI tools over MCP.',
        "Cut the same customer's workspace build from 240 seconds to 5, and token conversion on their 11,000-token set from 2,200 ms to 822 ms.",
        "Ships product code agent-first with Claude Code and Cursor: took the application UI from 2,263 type errors to zero under strict TypeScript, built read-only deploys for a top-10 US bank's self-hosted setup, and wrote the changelog pipeline on the Anthropic API.",
        'Built the token engine, parser, migrator and diagnostic tooling for the 2023 platform migration, and migrated enterprise customers onto it.',
        'Led authentication and single sign-on for the platform, including SAML and OIDC rollouts with the identity teams of four enterprise customers.',
        'Since 2026 also leads customer experience and services for enterprise customers, working with design, product, engineering and business leaders.',
      ],
    },
    {
      org: 'Phase2 Technology',
      period: '2014 to 2021',
      about: 'A digital agency serving enterprise and consumer brands.',
      roles: [
        { title: 'Director of Engineering, Frontend', period: '2018 to 2021' },
        { title: 'Frontend Lead', period: '2016 to 2018' },
        { title: 'Senior Developer', period: '2014 to 2016' },
      ],
      bullets: [
        'Responsible for a front-end group of more than 20 engineers while staying hands-on as an architect.',
        'Front-end architect on large consumer and e-commerce sites, including maccosmetics.com, esteelauder.com and weightwatchers.com.',
        "Top contributor, with 779 commits, to Particle, Phase2's open-source design-system starter (300+ GitHub stars).",
        'Established the Atomic Design and Pattern Lab prototyping approach used across the company.',
        "Created and led the company's first 16-week internship program, which produced ten hires in its first two rounds.",
      ],
    },
    {
      org: 'Art Institute of Portland',
      period: '2011 to 2014',
      roles: [{ title: 'Instructor' }],
      bullets: ['Built and taught three ten-week courses: Rapid Web Development, HTML5 and Web Standards.'],
    },
  ],
  earlier: [
    {
      org: 'Superstar Media',
      title: 'VP of Drupal Design and Development',
      period: '2010 to 2014',
      note: 'Main liaison to Sony Music for dozens of artist sites; led distributed theming teams.',
    },
    { org: 'Orchestra', title: 'Director of Design and Development', period: '2009 to 2010' },
    { org: 'Omega Business Solutions', title: 'Web App Developer and Designer', period: '2007 to 2008' },
  ],
  projects: [
    {
      name: 'Mush',
      text: 'A ride-planning app for web and native mobile that I conceived and built with React, Expo, XState and MapLibre. It includes a package that syncs design tokens from web CSS to React Native. 331 pull requests merged in eight months.',
    },
    {
      name: 'A multi-tenant hosting platform for online gaming communities',
      text: '264 pull requests merged and 387 test files written in 40 days, using parallel AI agents with independent agent review.',
    },
  ],
  community: [
    {
      label: 'Talks',
      text: '21 conference and meetup talks from 2013 to 2024, including DrupalCon (2016, 2017, 2021), Decoupled Days (2018, 2019, 2021) and the Seattle Design Systems Meetup (2024, design tokens). Since 2021 most of my presenting has been to customers and prospects.',
    },
    {
      label: 'Podcast',
      text: 'Host of Design Systems Podcast episode 133, on design tokens and governance with a guest from Adobe; guest on episodes 45 and 51.',
    },
    {
      label: 'Webinars',
      text: '"Accessibility in Design Systems" (2023, organizer and panelist), "Systems of Systems and Theming in Design Systems with Brad Frost" (2024), "The Intelligent Product Engine: How MCP Powers Contextual AI Workflows" (2025) and "Tokens, Tokens, Tokens" (2026).',
    },
    {
      label: 'Writing',
      text: '"Tokens are the most valuable artifact a design system can provide" (Knapsack blog, 2023).',
    },
    {
      label: 'Mentoring',
      text: 'Volunteer code mentor since 2014. Co-organizer of Mentorship Saturdays (2015 to 2020) and Free Code Camp Portland (2017 to 2020), then about 300 one-to-one remote sessions since 2020.',
    },
  ],
  education: [
    'MBA, Washington State University',
    'BA, Business and Economics (Management Information Systems), Washington State University',
  ],
};
