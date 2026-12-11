/** Content for the home page that is not part of the résumé itself. */

export const hero = {
  eyebrow: 'Portland, Oregon · Forward-deployed Engineer at Knapsack',
  // The words inside [brackets] are set in the brush script.
  title: 'I build design systems and the tools that [put them to work.]',
  lede: "Nearly twenty years where design and front-end engineering meet. Today my engineering is agent-driven: I direct AI coding agents, and two decades of building by hand is how I know when they're right.",
  stats: [
    { value: '~20', unit: 'years', label: 'building for the web' },
    { value: '145', unit: 'pull requests', label: "in one platform's token engine" },
    { value: '21', unit: 'talks', label: 'at conferences and meetups' },
    { value: '10+', unit: 'years', label: 'mentoring new developers' },
  ],
};

export const now = {
  label: 'Now',
  text: 'At Knapsack I work across engineering, solutions and customer experience: shipping product code, leading technical evaluations with enterprise design-system teams, and working inside customer environments to get their components, tokens and AI tooling into production.',
};

/** Words that scroll past in the band under the hero. */
export const ticker = [
  'Welcome to my home page',
  'Design systems',
  'Design tokens',
  'Figma Variables',
  'TypeScript',
  'React',
  'Front-end architecture',
  'Agent-driven engineering',
  'Web components',
];

export const disciplines: {
  icon: 'tokens' | 'architecture' | 'design-to-code' | 'agents';
  title: string;
  text: string;
}[] = [
  {
    icon: 'tokens',
    title: 'Design systems and tokens',
    text: 'Token engines, theming across brands and modes, reusable component libraries, and the documentation that gets a system adopted.',
  },
  {
    icon: 'architecture',
    title: 'Front-end architecture',
    text: 'TypeScript and React in depth: component architecture, state machines, strict typing, performance and accessibility.',
  },
  {
    icon: 'design-to-code',
    title: 'Design to code',
    text: 'Figma Variables, plugins and the Figma API, so that what designers define is what engineers ship.',
  },
  {
    icon: 'agents',
    title: 'Agent-driven engineering',
    text: 'Specifications and plans, parallel agents, independent agent review and machine-enforced guardrails, on hand-built foundations.',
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
    title: 'A token engine designers and engineers share',
    context: 'Knapsack · 2021 to 2026',
    rows: [
      {
        label: 'Constraint',
        text: 'Enterprise design systems carry thousands of tokens across brands and modes. Designers define them in Figma, engineers consume them in code, and the two drift apart.',
      },
      {
        label: 'My role',
        text: "Built most of the platform's token engine over five years, across about 145 pull requests.",
      },
      {
        label: 'Approach',
        text: 'A collections-and-modes model that mirrors Figma Variables, with validation, a Tokens Studio parser, and output formats for the languages teams already use.',
      },
      {
        label: 'Outcome',
        text: 'Runs in production for Fortune 500 design-system teams. Conversion of one 11,000-token set fell from 2,200 ms to 822 ms.',
      },
    ],
    flow: ['Figma Variables', 'validate', 'collections + modes', 'CSS · SCSS · Less'],
    tags: ['TypeScript', 'Design tokens', 'Tokens Studio', 'GraphQL'],
  },
  {
    title: 'Figma Variables, with the errors caught first',
    context: 'Knapsack · 2024',
    rows: [
      {
        label: 'Constraint',
        text: "A designer's export can carry broken references that only show up after it lands in code.",
      },
      { label: 'My role', text: 'Built and owned the importer, in about 20 pull requests.' },
      {
        label: 'Approach',
        text: 'Validate before import, first in the browser and then as a Next.js server action. Report missing references inside the Figma plugin, where the designer can fix them.',
      },
      {
        label: 'Outcome',
        text: 'Shipped and presented in a public platform webinar in 2024. Design teams see problems before export, not after.',
      },
    ],
    flow: ['Figma plugin', 'validate', 'report in Figma', 'import'],
    tags: ['Figma Plugin API', 'Figma Variables', 'Next.js', 'TypeScript'],
  },
  {
    title: 'A 240-second build, down to 5',
    context: 'A Fortune Global 500 pharmaceutical company · 2024',
    rows: [
      {
        label: 'Constraint',
        text: "Every workspace build took four minutes, and the fix had to happen inside the customer's repository, under their access rules.",
      },
      {
        label: 'My role',
        text: "Embedded engineer, onboarded as a vetted contractor with access to the customer's GitHub Enterprise.",
      },
      {
        label: 'Approach',
        text: 'Diagnosed the build inside their repository and fixed it in two stages, merging through their own review process.',
      },
      { label: 'Outcome', text: 'From 240 seconds to 60, then to 5, by my own measurement.' },
    ],
    flow: ['240 s', '60 s', '5 s'],
    tags: ['Build performance', 'GitHub Enterprise', 'Embedded delivery'],
  },
  {
    title: 'Agent-driven, and still strict',
    context: 'Knapsack and independent products · 2026',
    rows: [
      {
        label: 'Constraint',
        text: 'AI agents write code quickly. Speed is worth nothing unless the output is correct.',
      },
      {
        label: 'My role',
        text: 'I direct the agents and own the result: I write the specification, review the plan, and decide what merges.',
      },
      {
        label: 'Approach',
        text: 'Specifications and plans first, agents working in parallel, a second agent reviewing independently, and guardrails that machines enforce: strict types, tests and lint rules.',
      },
      {
        label: 'Outcome',
        text: 'An application UI taken from 2,263 type errors to zero under strict TypeScript. On an independent product, 264 pull requests merged and 387 test files written in 40 days.',
      },
    ],
    flow: ['spec', 'plan', 'parallel agents', 'agent review', 'merge'],
    tags: ['Claude Code', 'Cursor', 'MCP', 'Strict TypeScript'],
    fresh: true,
  },
];

export const about = [
  'I started on the web in 2007 and never left the seam between design and engineering. I have been a designer-developer, an agency director, an instructor, a principal engineer and, lately, the engineer customers deal with directly.',
  'Teaching runs through all of it. I taught web development at the Art Institute of Portland, co-organized two Portland code-mentoring meetups, and have mentored new developers one to one for more than a decade.',
  'Always happy to nerd out about design systems, design tokens and where AI is taking the way we build software.',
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
