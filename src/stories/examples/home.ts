/** Example words for the stories of the home page's components. The site's own are in src/data/pages/home.yaml. */
import type { ComponentProps } from 'astro/types';
import type Badge from '../../components/display/Badge.astro';
import type IconCard from '../../components/patterns/IconCard.astro';

export const hero = {
  eyebrow: 'Portland, Oregon · Forward-deployed Engineer at Knapsack',
  title: 'I build design systems and the tools that [put them to work.]',
  lede: "I've been building for the web since 2007. At Phase2 I ran a group of 20+ engineers. At Knapsack I wrote a huge chunk of the design-token engine that Fortune 500 teams run in production, and led our move to a new authentication platform and enterprise single sign-on. These days I work agent-first, with a bunch of coding agents running in parallel and a separate agent reviewing everything before it merges."
};

export const shareCard = {
  name: 'Christopher Bloom',
  title: 'I build design systems and the tools that [put them to work.]',
  subject: 'Design systems · Technology leadership',
  address: 'christopherbloom.me'
};

export const now = "At Knapsack I wear a few hats: technical lead on enterprise sales, running customer experience and services, and still shipping product code. Any given week I'm building demos on a prospect's own components, jumping into customers' repos to get their components, tokens and AI tools into production, and merging features into our own platform. Pretty much all of it gets built with AI coding agents.";

export const ticker = [
  'Forward-deployed engineering',
  'React',
  'Design systems',
  'Claude Code',
  'Agent-first engineering',
  'TanStack Start',
  'Design tokens',
  'MCP',
  'Enterprise single sign-on',
  'Full-stack TypeScript',
  'Figma Variables',
  'Multi-tenant architecture',
  'T3 Code',
  'Custom Figma plugins',
  'Effect',
  'Design systems for AI',
  'Web components',
  'Front-end architecture',
  'PostgreSQL',
  'Sales engineering',
  'Astro',
  'Teaching and mentoring'
];

export const tech = [
  { group: 'Languages', items: [ 'TypeScript', 'JavaScript', 'HTML', 'CSS', 'Sass', 'SQL', 'Lua' ] },
  {
    group: 'Front end',
    items: [
      'React',          'TanStack Start',
      'TanStack Query', 'Tailwind CSS',
      'XState',         'Next.js',
      'Web components', 'Vue',
      'Angular',        'shadcn/ui',
      'Astro',          'Vite',
      'webpack',        'React Native',
      'Expo'
    ]
  },
  {
    group: 'Back end',
    items: [
      'Effect',     'Elysia',
      'Bun',        'Drizzle',
      'PostgreSQL', 'Node.js',
      'GraphQL',    'Apollo',
      'Hasura',     'Zod'
    ]
  },
  {
    group: 'AI agents',
    items: [
      'Claude Code',
      'T3 Code',
      'Cursor',
      'Model Context Protocol (MCP)',
      'Anthropic API',
      'Agent skills and subagents',
      'Vercel eve',
      'Jev'
    ]
  },
  {
    group: 'Design systems',
    items: [
      'Design tokens',
      'Figma Variables',
      'Storybook',
      'Figma Plugin API',
      'Figma REST API',
      'Figma MCP',
      'Code Connect',
      'Tokens Studio',
      'Style Dictionary',
      'DTCG token format',
      'Multi-brand theming'
    ]
  },
  { group: 'Identity', items: [ 'Better Auth', 'Auth0', 'SAML', 'OIDC', 'Single sign-on' ] },
  {
    group: 'Testing',
    items: [
      'Playwright',
      'Vitest',
      'React Testing Library',
      'Accessibility testing (axe)',
      'Strict TypeScript',
      'Biome'
    ]
  },
  {
    group: 'Delivery',
    items: [
      'Stacked pull requests',
      'GitHub Actions',
      'Vercel',
      'Cloudflare',
      'Docker',
      'GitLab',
      'Bitbucket',
      'Netlify',
      'Render',
      'OpenTelemetry',
      'Sentry',
      'PostHog'
    ]
  },
  {
    group: 'Before 2021',
    items: [
      'Atomic Design',
      'Pattern Lab',
      'Redux',
      'RxJS',
      'StencilJS',
      'Elm',
      'jQuery',
      'Drupal',
      'PHP',
      'Twig'
    ]
  }
];

export const starred = [
  'TypeScript',     'React',
  'TanStack Start', 'TanStack Query',
  'Tailwind CSS',   'XState',
  'Design tokens',  'Figma Variables',
  'Claude Code',    'Effect',
  'Elysia',         'Bun',
  'Drizzle',        'PostgreSQL',
  'Better Auth',    'Playwright'
];

export const facts = [
  { value: '20+', text: 'engineers in the group I led at Phase2' },
  { value: '1,000+', text: 'pull requests reviewed' },
  { value: '100+', text: "sites and apps I've worked on" },
  { value: 'Webby', text: "nomination for Pinterest's help center" },
  { value: '21', text: 'conference and meetup talks' },
  { value: '~20', text: 'years building for the web' }
];

export const disciplines: ComponentProps<typeof IconCard>[] = [
  {
    icon: 'tokens',
    title: 'Design systems engineering',
    text: "I built most of Knapsack's design-token engine. I work on component libraries and multi-brand theming in React, web components, Vue and Angular. The site has its own design system too. You can poke around all of it in Storybook.",
    links: [ { phrase: 'Storybook', href: 'https://storybook.christopherbloom.me/' } ]
  },
  {
    icon: 'leadership',
    title: 'Engineering leadership',
    text: "At Phase2 I ran a group of 20+ engineers and started the company's first internship program. At Knapsack I've reviewed 1,000+ of my teammates' pull requests and mentored engineers on the team."
  },
  {
    icon: 'agents',
    title: 'Agent-first engineering',
    text: 'I write the spec, run many Claude Code agents in parallel, and have a separate agent review their work before it merges. It works because I spent two decades writing this kind of code by hand, so I know what good looks like.'
  },
  {
    icon: 'design-to-code',
    title: 'Design to code, and prototypes',
    text: 'I use Figma Variables, the plugin API and the REST API to get what designers make straight into code, with nobody retyping anything. At Weight Watchers and Estée Lauder we figured the designs out in prototypes long before they ever touched Drupal.'
  },
  {
    icon: 'full-stack',
    title: 'Full-stack TypeScript',
    text: 'Strict TypeScript, front to back. TanStack Start and Next.js as the full-stack frameworks, React in the browser, and Effect, Elysia, Bun, Drizzle and PostgreSQL on the server.'
  },
  {
    icon: 'architecture',
    title: 'Software architecture',
    text: "At Knapsack I designed read-only deploys, so one workspace can serve several fixed versions of a site, even behind a customer's firewall. Before that I was the front-end architect on maccosmetics.com, a full e-commerce storefront, and on weightwatchers.com."
  }
];

export const about = [
  "I started building websites in 2007 and I've lived in the space between design and engineering ever since. I've been a designer-developer, an engineering director at an agency, a college instructor and a principal engineer. These days I run customer experience and services at Knapsack, and I still ship code.",
  'I love this work and I love teaching it. I taught web development at the Art Institute of Portland, co-organized two code-mentoring meetups in Portland, and have mentored new developers one-on-one for more than ten years.',
  "I've got an MBA and a bachelor's in business and economics from Washington State University. Away from the keyboard, I'm on the council of the Evergreen Mountain Bike Alliance and I volunteer building trails in southwest Washington.",
  "I'm always happy to nerd out about TypeScript, design systems and how AI is changing the way we build software."
];

export const workPage = {
  title: 'Work and what came of it',
  text: 'These are features and projects I led or built. Each one starts with its outcome. Pick a subject, a place or a technology to narrow them down, or press a technology on any card.'
};

export const badges: ComponentProps<typeof Badge>[] = [
  { top: 'Built with', bottom: 'Astro', tone: 'purple' },
  { top: 'Design tokens', bottom: 'inside', tone: 'teal' },
  { top: 'TypeScript', bottom: 'strict mode', tone: 'yellow' },
  { top: 'Best viewed with', bottom: 'any browser', tone: 'pink' },
  { top: '100%', bottom: 'frames-free', tone: 'teal' },
  { top: 'Made in', bottom: 'Portland, OR', tone: 'yellow' },
];
