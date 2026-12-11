/** Content for the home page that is not part of the résumé itself. */

export const hero = {
  eyebrow: 'Portland, Oregon · Forward-deployed Engineer at Knapsack',
  // The words inside [brackets] are set in the brush script.
  title: 'I build design systems and the tools that [put them to work.]',
  lede: "I've been building for the web since 2007, mostly where design hands off to engineering. I wrote a big chunk of Knapsack's design-system platform, and now I'm the engineer its enterprise customers work with directly.",
  stats: [
    { value: '~20', unit: 'years', label: 'building for the web' },
    { value: '145', unit: 'pull requests', label: "in Knapsack's token engine" },
    { value: '21', unit: 'talks', label: 'at conferences and meetups' },
    { value: '10+', unit: 'years', label: 'mentoring new developers' },
  ],
};

export const now = {
  label: 'Now',
  text: "At Knapsack I split my time between product engineering, technical sales and customer work. In a given week I ship product code, run technical evaluations with enterprise design-system teams, and work in customers' own repositories to get their components, tokens and AI tooling into production. Most of what I build now, I build with AI coding agents.",
};

/** Words that scroll past in the band under the hero. */
export const ticker = [
  'Welcome to my home page',
  'Design systems',
  'Design tokens',
  'Figma Variables',
  'TypeScript',
  'React',
  'Full-stack TypeScript',
  'Front-end architecture',
  'Agentic development',
  'Web components',
];

/**
 * The technology list: only things I have shipped with.
 * Names that also appear in `coreTech` get a star and come first in their group.
 */
export const tech: { group: string; items: string[] }[] = [
  { group: 'Languages', items: ['TypeScript', 'JavaScript', 'HTML', 'CSS', 'Sass', 'SQL'] },
  {
    group: 'Front end',
    items: [
      'React',
      'Next.js',
      'XState',
      'TanStack Start',
      'TanStack Query',
      'Tailwind CSS',
      'shadcn/ui',
      'Astro',
      'Vite',
      'Web Components',
      'React Native',
      'Expo',
    ],
  },
  {
    group: 'Design systems',
    items: [
      'Design tokens',
      'Figma Variables',
      'Figma Plugin API',
      'Figma REST API',
      'Code Connect',
      'Tokens Studio',
      'Style Dictionary',
      'DTCG token format',
      'Multi-brand theming',
    ],
  },
  {
    group: 'AI',
    items: [
      'Claude Code',
      'Cursor',
      'Model Context Protocol (MCP)',
      'Anthropic API',
      'Agent skills and subagents',
      'Vercel eve',
      'T3 Code',
    ],
  },
  {
    group: 'Back end',
    items: ['Node.js', 'Bun', 'GraphQL', 'Apollo Server', 'PostgreSQL', 'Hasura', 'Drizzle', 'Elysia', 'Effect', 'Zod'],
  },
  { group: 'Identity', items: ['Auth0', 'SAML', 'OIDC', 'Single sign-on', 'Better Auth'] },
  {
    group: 'Testing',
    items: ['Vitest', 'Playwright', 'React Testing Library', 'Accessibility testing (axe)', 'Strict TypeScript', 'Biome'],
  },
  {
    group: 'Delivery',
    items: ['GitHub Actions', 'Docker', 'Cloudflare', 'Render', 'OpenTelemetry', 'Sentry', 'PostHog'],
  },
  { group: 'Before 2021', items: ['Drupal', 'PHP', 'Twig', 'Pattern Lab', 'Atomic Design'] },
];

export const coreTech = [
  'TypeScript',
  'React',
  'Next.js',
  'XState',
  'Design tokens',
  'Figma Variables',
  'Claude Code',
  'GraphQL',
  'Vitest',
];

export const disciplines: {
  icon: 'full-stack' | 'tokens' | 'architecture' | 'design-to-code' | 'agents';
  title: string;
  text: string;
}[] = [
  {
    icon: 'full-stack',
    title: 'Full-stack TypeScript',
    text: 'I work in TypeScript on both sides: React and Next.js in the browser, and Node.js, GraphQL and PostgreSQL on the server. Strict types throughout.',
  },
  {
    icon: 'tokens',
    title: 'Design systems and tokens',
    text: 'I build token engines, multi-brand and light and dark theming, and component libraries, and I write the docs that go with them.',
  },
  {
    icon: 'architecture',
    title: 'Front-end architecture',
    text: 'Mostly React, with XState for anything stateful. I care about component structure, performance and accessibility.',
  },
  {
    icon: 'design-to-code',
    title: 'Design to code',
    text: 'I use Figma Variables, the plugin API and the REST API to get what designers define into code without anyone retyping it.',
  },
  {
    icon: 'agents',
    title: 'Agentic development',
    text: 'I write the spec, run several coding agents at once, and have a second agent review the work. Strict types, tests and lint rules catch the rest.',
  },
];

export type CaseStudy = {
  title: string;
  context: string;
  rows: { label: string; text: string }[];
  /** A left-to-right flow, drawn as chips. */
  flow: string[];
  tags: string[];
  /** Marks the most recent piece of work with a "New!" sticker. */
  fresh?: boolean;
};

export const cases: CaseStudy[] = [
  {
    title: "Knapsack's design-token engine",
    context: 'Knapsack · 2021 to 2026',
    rows: [
      {
        label: 'Constraint',
        text: 'A big design system has thousands of tokens across brands and light and dark modes. Designers keep them in Figma, engineers use them in code, and the two copies drift apart.',
      },
      {
        label: 'My role',
        text: 'I built most of the token engine over five years, in about 145 pull requests.',
      },
      {
        label: 'Approach',
        text: 'It uses the same collections and modes as Figma Variables. It validates tokens, reads Tokens Studio files, and writes CSS, SCSS and Less.',
      },
      {
        label: 'Outcome',
        text: "Fortune 500 design-system teams run it in production. Converting one customer's 11,000 tokens went from 2,200 ms to 822 ms.",
      },
    ],
    flow: ['Figma Variables', 'validate', 'collections + modes', 'CSS · SCSS · Less'],
    tags: ['TypeScript', 'Design tokens', 'Tokens Studio', 'GraphQL'],
  },
  {
    title: 'The Figma Variables importer',
    context: 'Knapsack · 2024',
    rows: [
      {
        label: 'Constraint',
        text: "A designer's export can contain broken references, and nobody notices until it is already in code.",
      },
      { label: 'My role', text: 'I built the importer and owned it, in about 20 pull requests.' },
      {
        label: 'Approach',
        text: 'It checks the variables before importing them (first in the browser, later in a Next.js server action) and lists any missing references in the Figma plugin, where the designer can fix them.',
      },
      {
        label: 'Outcome',
        text: 'It shipped in 2024 and I demoed it in a public Knapsack webinar. Designers now see the problems before they export.',
      },
    ],
    flow: ['Figma plugin', 'validate', 'report in Figma', 'import'],
    tags: ['Figma Plugin API', 'Figma Variables', 'Next.js', 'TypeScript'],
  },
  {
    title: "A customer's build, from 240 seconds to 5",
    context: 'A Fortune Global 500 pharmaceutical company · 2024',
    rows: [
      {
        label: 'Constraint',
        text: "Every build of the customer's workspace took four minutes. The fix had to be made in their repository, under their access rules.",
      },
      {
        label: 'My role',
        text: 'I was onboarded as a vetted contractor with access to their GitHub Enterprise.',
      },
      {
        label: 'Approach',
        text: 'I found the cause in their repository and fixed it in two rounds, each merged through their own code review.',
      },
      { label: 'Outcome', text: 'The build went from 240 seconds to 60, then to 5 (my own measurements).' },
    ],
    flow: ['240 s', '60 s', '5 s'],
    tags: ['Build performance', 'GitHub Enterprise', 'Embedded delivery'],
  },
  {
    title: 'How I build with AI coding agents',
    context: 'Knapsack and my own products · 2026',
    rows: [
      {
        label: 'Constraint',
        text: 'AI coding agents write a lot of code fast, and some of it is wrong. Someone has to catch that before it merges.',
      },
      {
        label: 'My role',
        text: "I write the spec, review the agent's plan, and decide what gets merged.",
      },
      {
        label: 'Approach',
        text: "I start from a written spec and plan, run several agents in parallel, and have a second agent review the first one's work. Strict types, tests and lint rules catch what review misses.",
      },
      {
        label: 'Outcome',
        text: "At Knapsack, the application UI went from 2,263 type errors to zero under strict TypeScript. On a product of my own, 264 pull requests merged and 387 test files were written in 40 days.",
      },
    ],
    flow: ['spec', 'plan', 'parallel agents', 'agent review', 'merge'],
    tags: ['Claude Code', 'Cursor', 'MCP', 'Strict TypeScript'],
    fresh: true,
  },
];

export const about = [
  "I started building websites in 2007 and I've stayed between design and engineering ever since. I've been a designer-developer, an agency engineering director, a college instructor and a principal engineer. Lately I'm the engineer customers work with directly.",
  "I've always taught alongside the day job. I taught web development at the Art Institute of Portland, co-organized two code-mentoring meetups in Portland, and have mentored new developers one-on-one for more than ten years.",
  "I'm always happy to nerd out about design systems, design tokens and how AI is changing the way we build software.",
];

/** Footer badges, in the proportions of the 88 by 31 pixel buttons of the early web. */
export const badges: { top: string; bottom: string; tone: 'purple' | 'teal' | 'pink' | 'yellow' }[] = [
  { top: 'Built with', bottom: 'Astro', tone: 'purple' },
  { top: 'Design tokens', bottom: 'inside', tone: 'teal' },
  { top: 'TypeScript', bottom: 'strict mode', tone: 'yellow' },
  { top: 'Best viewed with', bottom: 'any browser', tone: 'pink' },
  { top: '100%', bottom: 'frames-free', tone: 'teal' },
  { top: 'Made in', bottom: 'Portland, OR', tone: 'yellow' },
];
