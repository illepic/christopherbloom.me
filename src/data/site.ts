/** Content for the home page that is not part of the résumé itself. */
import type { ComponentProps } from 'astro/types';
import type Badge from '../components/display/Badge.astro';
import type IconCard from '../components/patterns/IconCard.astro';
import { work } from './resume';

export const hero = {
  eyebrow: 'Portland, Oregon · Forward-deployed Engineer at Knapsack',
  // The words inside [brackets] are set in the brush script.
  title: 'I build design systems and the tools that [put them to work.]',
  lede: "I've been building for the web since 2007. At Phase2 I ran a group of 20+ engineers. At Knapsack I wrote a huge chunk of the design-token engine that Fortune 500 teams run in production, and led our move to a new authentication platform and enterprise single sign-on. These days I work agent-first, with a bunch of coding agents running in parallel and a separate agent reviewing everything before it merges.",
};

/** The picture that goes with a link to the site. */
export const shareCard = {
  name: 'Christopher Bloom',
  title: hero.title,
  subject: 'Design systems · Technology leadership',
  address: 'christopherbloom.me',
};

export const now = {
  text: "At Knapsack I wear a few hats: technical lead on enterprise sales, running customer experience and services, and still shipping product code. Any given week I'm building demos on a prospect's own components, jumping into customers' repos to get their components, tokens and AI tools into production, and merging features into our own platform. Pretty much all of it gets built with AI coding agents.",
};

/** The sections that have a button on the taskbar, and the résumé. /work/ is linked from its section instead. Away from the home page, `home` is the path that leads back to it. */
export const taskbarLinks = (home = '') => [
  ...['tech', 'work', 'projects', 'career', 'speaking', 'about'].map((label) => ({ label, href: `${home}#${label}` })),
  { label: 'résumé', href: '/resume/' },
];

/** Words that scroll past in the band under the hero: skills mixed with technologies. No employers, clients or projects. */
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
  'Teaching and mentoring',
];

/**
 * The technology list: only things I have shipped with.
 * Names that also appear in `coreTech` get a star and come first in their group.
 */
export const tech: { group: string; items: string[] }[] = [
  { group: 'Languages', items: ['TypeScript', 'JavaScript', 'HTML', 'CSS', 'Sass', 'SQL', 'Lua'] },
  {
    group: 'Front end',
    items: [
      'React',
      'TanStack Start',
      'TanStack Query',
      'Tailwind CSS',
      'XState',
      'Next.js',
      'Web components',
      'Vue',
      'Angular',
      'shadcn/ui',
      'Astro',
      'Vite',
      'webpack',
      'React Native',
      'Expo',
    ],
  },
  {
    group: 'Back end',
    items: ['Effect', 'Elysia', 'Bun', 'Drizzle', 'PostgreSQL', 'Node.js', 'GraphQL', 'Apollo', 'Hasura', 'Zod'],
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
      'Jev',
    ],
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
      'Multi-brand theming',
    ],
  },
  { group: 'Identity', items: ['Better Auth', 'Auth0', 'SAML', 'OIDC', 'Single sign-on'] },
  {
    group: 'Testing',
    items: ['Playwright', 'Vitest', 'React Testing Library', 'Accessibility testing (axe)', 'Strict TypeScript', 'Biome'],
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
      'PostHog',
    ],
  },
  {
    group: 'Before 2021',
    items: ['Atomic Design', 'Pattern Lab', 'Redux', 'RxJS', 'StencilJS', 'Elm', 'jQuery', 'Drupal', 'PHP', 'Twig'],
  },
];

export const coreTech = [
  'TypeScript',
  'React',
  'TanStack Start',
  'TanStack Query',
  'Tailwind CSS',
  'XState',
  'Design tokens',
  'Figma Variables',
  'Claude Code',
  'Effect',
  'Elysia',
  'Bun',
  'Drizzle',
  'PostgreSQL',
  'Better Auth',
  'Playwright',
];

/** The component library. The hero, the first case study, the footer and the About box lead to it. */
export const storybook = {
  href: 'https://storybook.christopherbloom.me/',
  /** The address of one page of it, such as `docs/patterns-casestudy--docs`. */
  page: (path: string) => `https://storybook.christopherbloom.me/?path=/${path}`,
};

export const disciplines: ComponentProps<typeof IconCard>[] = [
  {
    icon: 'tokens',
    title: 'Design systems engineering',
    text: "I built most of Knapsack's design-token engine. I work on component libraries and multi-brand theming in React, web components, Vue and Angular. The site has its own design system too. You can poke around all of it in Storybook.",
    links: [{ phrase: 'Storybook', href: storybook.href }],
  },
  {
    icon: 'leadership',
    title: 'Engineering leadership',
    text: "At Phase2 I ran a group of 20+ engineers and started the company's first internship program. At Knapsack I've reviewed 1,000+ of my teammates' pull requests and mentored engineers on the team.",
  },
  {
    icon: 'agents',
    title: 'Agent-first engineering',
    text: 'I write the spec, run many Claude Code agents in parallel, and have a separate agent review their work before it merges. It works because I spent two decades writing this kind of code by hand, so I know what good looks like.',
  },
  {
    icon: 'design-to-code',
    title: 'Design to code, and prototypes',
    text: "I use Figma Variables, the plugin API and the REST API to get what designers make straight into code, with nobody retyping anything. At Weight Watchers and Estée Lauder we figured the designs out in prototypes long before they ever touched Drupal.",
  },
  {
    icon: 'full-stack',
    title: 'Full-stack TypeScript',
    text: 'Strict TypeScript, front to back. TanStack Start and Next.js as the full-stack frameworks, React in the browser, and Effect, Elysia, Bun, Drizzle and PostgreSQL on the server.',
  },
  {
    icon: 'architecture',
    title: 'Software architecture',
    text: "At Knapsack I designed read-only deploys, so one workspace can serve several fixed versions of a site, even behind a customer's firewall. Before that I was the front-end architect on maccosmetics.com, a full e-commerce storefront, and on weightwatchers.com.",
  },
];

/** The page with every piece of work on it. The pieces are in src/data/tables/work.yaml. */
export const workPage = {
  title: 'Work and what came of it',
  text: 'These are features and projects I led or built. Each one starts with its outcome. Pick a subject, a place or a technology to narrow them down, or press a technology on any card.',
  description:
    'Features and projects by Christopher Bloom, each with its outcome: design systems, full-stack TypeScript, AI agents, architecture and leadership. Filter them by subject or technology.',
  cta: 'See all my work',
};

/** A screenshot in `public/pictures/`, made with `bun run pictures`. */
export type Picture = {
  /** The file name, without its size. */
  name: string;
  /** What it shows, for someone who cannot see it. */
  alt: string;
  /** A line under it. */
  caption?: string;
  /** Its size in pixels, so the page keeps the space while it loads. */
  width: number;
  height: number;
};

export type CaseStudy = {
  title: string;
  context: string;
  rows: { label: string; text: string }[];
  /** A left-to-right flow, drawn as chips. */
  flow?: string[];
  tags: string[];
  pictures?: Picture[];
  /** Buttons that lead to the work itself. */
  links?: { label: string; href: string }[];
  /** Marks the most recent piece of work with a "New!" sticker. */
  fresh?: boolean;
};

/** A piece of work, by its id. */
function pieceOf(id: string) {
  const piece = work.find((entry) => entry.id === id);
  if (!piece) throw new Error(`No piece of work has the id "${id}" (src/data/tables/work.yaml)`);
  return piece;
}

/** A project's name and link, from its piece of work. */
const projectFrom = (id: string) => {
  const { name, link } = pieceOf(id);
  return { name, link };
};

/** A case study made from a piece of work, so its facts are written once. Pictures and links are added here. */
function caseFrom(id: string, more: Pick<CaseStudy, 'pictures' | 'links' | 'fresh'> = {}): CaseStudy {
  const piece = pieceOf(id);
  const rows = [
    { label: 'Constraint', text: piece.problem },
    { label: 'My role', text: piece.contribution },
    { label: 'Approach', text: piece.approach },
    { label: 'Outcome', text: piece.outcome.text },
  ];
  return {
    title: piece.title,
    context: [piece.place, piece.period].filter(Boolean).join(' · '),
    rows: rows.filter((row): row is { label: string; text: string } => Boolean(row.text)),
    flow: piece.steps,
    tags: piece.tech,
    ...more,
  };
}

export const cases: CaseStudy[] = [
  caseFrom('this-site', {
    pictures: [
      {
        name: 'storybook-light',
        alt: 'Storybook showing the top of this page in light mode, beside the list of components, with no accessibility violations found',
        caption: 'The top of this page in Storybook, with its accessibility results below it.',
        width: 1600,
        height: 1200,
      },
      {
        name: 'storybook-dark',
        alt: 'The top of this page in Storybook in dark mode, with its colors changed by the tokens',
        caption: 'The same component in dark mode. Only the token values change.',
        width: 1600,
        height: 1200,
      },
    ],
    links: [
      { label: 'Open Storybook', href: storybook.href },
      { label: 'This window in Storybook', href: storybook.page('docs/patterns-casestudy--docs') },
      { label: 'The color tokens', href: storybook.page('story/foundations-colour--tokens') },
      { label: 'Source on GitHub', href: 'https://github.com/illepic/christopherbloom.me' },
    ],
    fresh: true,
  }),
  caseFrom('token-engine', {
    pictures: [
      {
        name: 'knapsack-theme-table',
        alt: 'The theme collection in Knapsack: a table of variables with a column each for arcadiaLight, arcadiaDark, basisLight, basisDark and Knapsack. The rows are grouped into action, background, brand and text. The action color points to brand.color in every column, and its swatch is purple, orange or red depending on the brand',
        caption: "Five themes in Knapsack's demo. The action color points to the brand color, so it follows each brand.",
        width: 1600,
        height: 1000,
      },
      {
        name: 'knapsack-four-themes',
        alt: 'The same web page four times: purple with a sans-serif font for the Arcadia brand, in light and dark, and orange with a serif font for the Basis brand, in light and dark',
        caption: 'One page built from the same components, shown in four of those themes.',
        width: 1600,
        height: 1000,
      },
    ],
    links: [
      {
        label: 'Open the public demo',
        href: 'https://app.knapsack.cloud/site/demo/latest/pages/themes',
      },
    ],
  }),
  caseFrom('figma-retokenizer'),
  {
    title: 'How I build with AI coding agents',
    context: 'Knapsack and my own products · 2026',
    rows: [
      {
        label: 'Constraint',
        text: 'AI coding agents write a ton of code really fast, and some of it is flat-out wrong. Somebody has to catch that before it merges.',
      },
      {
        label: 'My role',
        text: "I write the spec, review the agent's plan, and decide what gets merged.",
      },
      {
        label: 'Approach',
        text: "I start from a written spec and plan, run many agents in parallel, and have a second agent review the first one's work. Strict types, tests and lint rules catch what review misses.",
      },
      {
        label: 'Outcome',
        text: "At Knapsack, I took the whole application UI from 2,263 type errors to zero under strict TypeScript, in 18 stacked pull requests. I introduced that workflow to the team. On Lifebloom, a product of my own, more than 200 pull requests merged and 387 test files were written in 40 days.",
      },
    ],
    flow: ['spec', 'plan', 'parallel agents', 'agent review', 'merge'],
    tags: ['Claude Code', 'T3 Code', 'Cursor', 'MCP', 'Strict TypeScript', 'Stacked pull requests'],
  },
  caseFrom('particle', {
    pictures: [
      {
        name: 'particle',
        alt: 'The title slide of my talk on Particle: a purple goat in a space helmet in front of a galaxy, and the words Opinionated tools to build Design Systems',
        caption: 'The title slide of my talk on Particle',
        width: 1600,
        height: 956,
      },
    ],
    links: [
      { label: 'My slides', href: 'https://slides.com/illepic/particle' },
      { label: 'Source on GitHub', href: 'https://github.com/phase2/particle' },
    ],
  }),
  caseFrom('mac-cosmetics', {
    pictures: [
      {
        name: 'mac-cosmetics',
        alt: 'The lipstick page of maccosmetics.com: close-ups of red lipstick behind the word Lipstick, under a black menu bar, with product names and ratings below',
        caption: 'The lipstick page in April 2016, from the Internet Archive',
        width: 1600,
        height: 800,
      },
    ],
  }),
  caseFrom('weight-watchers', {
    pictures: [
      {
        name: 'weight-watchers',
        alt: 'The front page of weightwatchers.com: a runner smiling in the sun beside the words Join Free and Lose 10 Lbs On Us, and a blue Join Today button',
        caption: 'The front page in February 2016, from the Internet Archive',
        width: 1600,
        height: 1000,
      },
    ],
  }),
  caseFrom('estee-lauder', {
    pictures: [
      {
        name: 'estee-lauder',
        alt: 'The front page of esteelauder.com: bottles of Advanced Night Repair beside the words 20% Off and a Shop Now button',
        caption: 'The front page in June 2017, from the Internet Archive',
        width: 1600,
        height: 956,
      },
    ],
  }),
];

/** A phrase in a paragraph that links somewhere. */
export type InlineLink = { phrase: string; href: string };

export type SideProject = {
  name: string;
  /** One line above the name: what kind of thing it is. */
  kind: string;
  /** Where to see it. Left out when there is nothing public to point at. */
  link?: { label: string; href: string };
  text: string[];
  /** Phrases in the text that link somewhere, each at the first place it is said. */
  links?: InlineLink[];
  stack: string[];
  pictures?: Picture[];
  /** The larger projects get a full-width window. */
  featured?: boolean;
};

export const sideProjects: SideProject[] = [
  {
    ...projectFrom('lifebloom-platform'),
    kind: 'A home for World of Warcraft guilds',
    text: [
      "I wanted one place for everything my guild needs, so I built it. A guild connects its Discord server and Battle.net, and gets a roster that stays current, a raid calendar with sign-ups, raid progress from Warcraft Logs, loot and DKP tracking, recruitment with applications and officer votes, and a Discord bot. It hosts many guilds, each with its own permissions and theme. It's live and a lot of people use it.",
      'The whole thing is one Bun process. TanStack Start renders the React front end, Elysia serves the API with types shared end to end, and all the server logic is written in Effect. The data lives in PostgreSQL through Drizzle. Anything that calls an outside service (Battle.net, Warcraft Logs, Discord) runs in a background job queue.',
      'I build it with coding agents. Every change starts from a written spec and plan, and a second agent reviews each pull request before I merge it.',
    ],
    stack: ['TanStack Start', 'Effect', 'Elysia', 'Bun', 'React', 'Drizzle', 'PostgreSQL', 'Better Auth', 'Discord API', 'Tailwind CSS'],
    pictures: [
      {
        name: 'lifebloom',
        alt: "The Lifebloom home page in dark mode: a purple flower in a wreath of leaves, vines down the page, and the headline Your guild gathers in Discord. Here's where it grows.",
        width: 1600,
        height: 1000,
      },
    ],
    featured: true,
  },
  {
    ...projectFrom('mush-app'),
    kind: 'Group rides and shuttles for mountain bikers',
    text: [
      "Mush is where mountain bikers in Washington and Oregon plan group rides. You add your vehicle, rack and bike once. When you RSVP to a ride, Mush works out the shuttle: who drives, whose bike goes on which rack, and how many seats are left. It's a fully featured web app, with event chat, trail maps and trail work parties.",
      "It started in 2025 as an app called Shuttle, on Next.js, tRPC and Prisma. In 2026 I rebuilt it on Bun, TanStack Start, Elysia, Drizzle and Effect, with PostGIS for the trail maps. XState machines run the chat, RSVP and planning flows. I'm building a native app in Expo too, and it shares those machines with the web app. One package generates the mobile theme from the web stylesheet, so the two stay in step.",
      'I wrote most of the first month of the rebuild by hand. By July, coding agents were writing nearly all of it under my direction.',
    ],
    stack: ['TanStack Start', 'Elysia', 'Effect', 'Bun', 'Drizzle', 'PostGIS', 'XState', 'Expo', 'React Native', 'MapLibre'],
    pictures: [
      {
        name: 'mush',
        alt: 'The Post Canyon page in Mush, in dark mode: a relief map with green, blue and black trails winding through the hills, and markers for each parking area',
        caption: 'The trails at Post Canyon, near Hood River, and where to park.',
        width: 1600,
        height: 990,
      },
      {
        name: 'mush-dashboard',
        alt: 'The Mush dashboard in dark mode: a greeting, the next rides, recent activity, a count of bikes, vehicles and racks, and a list of riding friends',
        caption: 'The dashboard: your next rides, your gear and your crew. The names of the crew are made up.',
        width: 1600,
        height: 990,
      },
    ],
    featured: true,
  },
  {
    ...projectFrom('yacolt-burn'),
    kind: 'The site for a mountain-bike shuttle day',
    text: [
      "The Yacolt Burn Experience is a full-day shuttle event in Yacolt Burn State Forest, organized by the Evergreen MTB Alliance's Southwest chapter. I built its site. It has everything a rider needs on one page: registration with a live count of spots claimed, pricing, the trails, drive times and directions, the history of the forest, sponsors and an FAQ. It was a huge success: we registered more riders than the event has ever had.",
      "It's a static Astro site hosted on Netlify. Alpine.js handles the interactive parts, a Leaflet map draws the driving routes to the trailhead, and one Netlify Function keeps the registration count. The background art is by a real human artist, Kathryn Jasperson.",
    ],
    stack: ['Astro', 'Netlify', 'Alpine.js', 'Tailwind CSS', 'Leaflet', 'Netlify Functions'],
    pictures: [
      {
        name: 'yacolt-burn',
        alt: "The Yacolt Burn Experience home page: the name in large rainbow letters over a line drawing of a mountain and forest",
        width: 1600,
        height: 1000,
      },
    ],
    featured: true,
  },
  {
    ...projectFrom('wow-addons'),
    kind: 'Three addons, written in Lua',
    text: [
      "Lua was my first programming language over 20 years ago, and I still enjoy noodling with WoW addons these days. EmergencyAnnounce tells your group when you use a protective cooldown. WipeInsurance shows a player who can get the group back up after a wipe (and makes it easy to save them). CantHealAnnounce tells your party when the healer can't heal, and when they can again. These are all things I wanted to improve for myself in the game.",
      'All three are on CurseForge, with thousands of downloads between them. GitHub Actions packages and publishes each release. I also had a pull request merged into the DaylightUI addon suite.',
    ],
    links: [
      { phrase: 'EmergencyAnnounce', href: 'https://www.curseforge.com/wow/addons/emergencyannounce' },
      { phrase: 'WipeInsurance', href: 'https://www.curseforge.com/wow/addons/wipeinsurance' },
      { phrase: 'CantHealAnnounce', href: 'https://www.curseforge.com/wow/addons/canthealannounce' },
      { phrase: 'DaylightUI', href: 'https://daylightui.com/' },
    ],
    stack: ['Lua', 'WoW addon API', 'Ace3', 'GitHub Actions', 'CurseForge'],
    featured: true,
  },
];

export const about = [
  "I started building websites in 2007 and I've lived in the space between design and engineering ever since. I've been a designer-developer, an engineering director at an agency, a college instructor and a principal engineer. These days I run customer experience and services at Knapsack, and I still ship code.",
  'I love this work and I love teaching it. I taught web development at the Art Institute of Portland, co-organized two code-mentoring meetups in Portland, and have mentored new developers one-on-one for more than ten years.',
  "I've got an MBA and a bachelor's in business and economics from Washington State University. Away from the keyboard, I'm on the council of the Evergreen Mountain Bike Alliance and I volunteer building trails in southwest Washington.",
  "I'm always happy to nerd out about TypeScript, design systems and how AI is changing the way we build software.",
];

/** Footer badges, in the proportions of the 88 by 31 pixel buttons of the early web. */
export const badges: ComponentProps<typeof Badge>[] = [
  { top: 'Built with', bottom: 'Astro', tone: 'purple' },
  { top: 'Design tokens', bottom: 'inside', tone: 'teal' },
  { top: 'TypeScript', bottom: 'strict mode', tone: 'yellow' },
  { top: 'Best viewed with', bottom: 'any browser', tone: 'pink' },
  { top: '100%', bottom: 'frames-free', tone: 'teal' },
  { top: 'Made in', bottom: 'Portland, OR', tone: 'yellow' },
];
