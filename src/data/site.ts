/** Content for the home page that is not part of the résumé itself. */
import type { ComponentProps } from 'astro/types';
import type Badge from '../components/display/Badge.astro';
import type IconCard from '../components/patterns/IconCard.astro';

export const hero = {
  eyebrow: 'Portland, Oregon · Forward-deployed Engineer at Knapsack',
  // The words inside [brackets] are set in the brush script.
  title: 'I build design systems and the tools that [put them to work.]',
  lede: "I've been building for the web since 2007. At Phase2 I directed a group of more than 20 engineers. At Knapsack I built most of the design-token engine that Fortune 500 teams run in production, and led single sign-on for our enterprise customers. I work agent-first: I write the spec, run many coding agents in parallel, and have a separate agent review their work before it merges.",
};

export const now = {
  text: "At Knapsack I'm the technical lead on enterprise sales, I lead customer experience and services, and I ship product code. In a given week I build demos on a prospect's own components, work in customers' repositories to get their components, tokens and AI tools into production, and merge features into our own platform. I build nearly all of it with AI coding agents.",
};

/** The sections that have a button on the taskbar. Away from the home page, `home` is the path that leads back to it. */
export const taskbarLinks = (home = '') => [
  ...['tech', 'work', 'projects', 'career', 'speaking', 'about'].map((label) => ({ label, href: `${home}#${label}` })),
  { label: 'résumé', href: '/resume/' },
];

/** Words that scroll past in the band under the hero. */
export const ticker = [
  'Full-stack TypeScript',
  'Agent-first engineering',
  'Design systems',
  'React',
  'Claude Code',
  'Design tokens',
  'TanStack Start',
  'Parallel agents',
  'Figma Variables',
  'Effect',
  'T3 Code',
  'Multi-brand theming',
  'Elysia + Bun',
  'Agent code review',
  'Web components',
  'PostgreSQL + Drizzle',
  'MCP',
  'Software architecture',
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

export const disciplines: ComponentProps<typeof IconCard>[] = [
  {
    icon: 'full-stack',
    title: 'Full-stack TypeScript',
    text: 'I work in strict TypeScript on both sides: React, TanStack Start and Next.js in the browser, and Effect, Elysia, Bun, Drizzle and PostgreSQL on the server.',
  },
  {
    icon: 'agents',
    title: 'Agent-first engineering',
    text: 'I write the spec, run many Claude Code agents in parallel, and have a separate agent review their work before it merges. The results are accurate and production-quality because I wrote this kind of code by hand for two decades.',
  },
  {
    icon: 'leadership',
    title: 'Engineering leadership',
    text: "I directed a group of more than 20 engineers at Phase2 and created the company's first internship program. At Knapsack I've reviewed more than 1,000 of my colleagues' pull requests, and interviewed, onboarded and mentored new engineers.",
  },
  {
    icon: 'tokens',
    title: 'Design systems engineering',
    text: "I built most of Knapsack's design-token engine. I work on component libraries and multi-brand theming in React, web components, Vue and Angular.",
  },
  {
    icon: 'architecture',
    title: 'Software architecture',
    text: "I was the front-end architect on maccosmetics.com and weightwatchers.com. At Knapsack I designed read-only deploys, so one workspace can serve several fixed versions of a site, even behind a customer's firewall.",
  },
  {
    icon: 'design-to-code',
    title: 'Design to code',
    text: "I use Figma Variables, the plugin API and the REST API to get what designers define into code without anyone retyping it. I built Knapsack's Figma Variables importer.",
  },
];

/** The link to the component library, shown under "What I do" and in the footer. */
export const storybook = {
  href: 'https://storybook.christopherbloom.me/',
  title: 'This site has its own component library',
  text: "Every window, button and chip on this page is a component. Each one is in Storybook, in light and dark, next to the design tokens it's built from.",
  cta: 'Open Storybook',
};

export type CaseStudy = {
  title: string;
  context: string;
  rows: { label: string; text: string }[];
  /** A left-to-right flow, drawn as chips. */
  flow?: string[];
  tags: string[];
  /** Marks the most recent piece of work with a "New!" sticker. */
  fresh?: boolean;
};

export const cases: CaseStudy[] = [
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
        text: "I start from a written spec and plan, run many agents in parallel, and have a second agent review the first one's work. Strict types, tests and lint rules catch what review misses.",
      },
      {
        label: 'Outcome',
        text: "At Knapsack, I took the whole application UI from 2,263 type errors to zero under strict TypeScript, in 18 stacked pull requests. I introduced that workflow to the team. On a product of my own, 264 pull requests merged and 387 test files were written in 40 days.",
      },
    ],
    flow: ['spec', 'plan', 'parallel agents', 'agent review', 'merge'],
    tags: ['Claude Code', 'T3 Code', 'Cursor', 'MCP', 'Strict TypeScript', 'Stacked pull requests'],
    fresh: true,
  },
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
        text: 'I built most of the token engine over five years: output formats, validation, the Tokens Studio parser, and collections and modes.',
      },
      {
        label: 'Approach',
        text: 'Its collections and modes mirror Figma Variables, so designers and engineers work with the same structure. It checks every token, then writes CSS, SCSS and Less.',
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
    title: 'Leading front-end engineering at Phase2',
    context: 'Phase2 Technology · 2014 to 2021',
    rows: [
      {
        label: 'My role',
        text: 'I joined as a senior developer, became front-end lead, and finished as Director of Engineering for front end. I directed a group of more than 20 engineers and stayed hands-on.',
      },
      {
        label: 'Approach',
        text: 'I established the Atomic Design approach we used across the company to connect design with development. I was the top contributor to Particle, our open-source design-system starter, which has more than 300 stars on GitHub.',
      },
      {
        label: 'Growing people',
        text: "I created the company's first internship program. It led to ten hires in two rounds.",
      },
      {
        label: 'On stage',
        text: 'I represented the company at DrupalCon and Decoupled Days.',
      },
    ],
    flow: ['Senior Developer', 'Frontend Lead', 'Director of Engineering'],
    tags: ['Engineering leadership', 'Atomic Design', 'Particle', 'React', 'Vue', 'Web components'],
  },
  {
    title: 'Single sign-on for enterprise customers',
    context: 'Knapsack · 2021 to present',
    rows: [
      {
        label: 'Constraint',
        text: "Enterprise customers need their people to sign in through the company's own identity provider. Knapsack's first login system had no support for SAML.",
      },
      {
        label: 'My role',
        text: "I led the move of every Knapsack user to Auth0, then led single sign-on with every enterprise customer's identity team.",
      },
      {
        label: 'Approach',
        text: 'I compared SAML and OIDC, built a working prototype, and wrote the migration plan before we moved anyone. People type their email first, and the login page sends them to the right identity provider.',
      },
      { label: 'Outcome', text: 'Every enterprise customer signs in with single sign-on.' },
    ],
    flow: ['email', "customer's identity provider", 'Auth0', 'workspace'],
    tags: ['Auth0', 'SAML', 'OIDC', 'TypeScript', 'XState', 'PostgreSQL'],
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
    title: 'The Figma Variables importer',
    context: 'Knapsack · 2024',
    rows: [
      {
        label: 'Constraint',
        text: "A designer's export can contain broken references, and nobody notices until it is already in code.",
      },
      { label: 'My role', text: 'I built the importer and owned it.' },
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
    title: 'Front-end architecture for commerce and consumer sites',
    context: 'Phase2 Technology · 2014 to 2021',
    rows: [
      {
        label: 'Pinterest',
        text: 'help.pinterest.com: as lead developer, I built the React and Flow front end for a machine-learning search over the Drupal help center, and integrated the search engine. The site was a 2019 Webby Awards nominee for Best Home Page and an honoree for Best Navigation/Structure.',
      },
      {
        label: 'M·A·C',
        text: 'maccosmetics.com: as front-end architect, I wrote a custom JavaScript framework out of necessity. The entire front-end application was built on it.',
      },
      {
        label: 'Estée Lauder',
        text: 'esteelauder.com: I led the front-end team in a mobile-first, responsive rebuild.',
      },
      { label: 'Jo Malone', text: 'jomalone.com: I built the Fragrance Combiner, an interactive product tool.' },
      {
        label: 'Weight Watchers',
        text: "weightwatchers.com: as front-end architect, I led the client's CMS team and brought prototyping into their delivery process.",
      },
    ],
    tags: ['JavaScript', 'React', 'Flow', 'Drupal', 'Sass', 'Responsive design', 'Angular', 'Node.js', 'Pattern Lab'],
  },
];

export type SideProject = {
  name: string;
  /** One line above the name: what kind of thing it is. */
  kind: string;
  /** My title on a project I built with a team. */
  role?: string;
  /** Where to see it. Left out when there is nothing public to point at. */
  link?: { label: string; href: string };
  text: string[];
  stack: string[];
  /** The larger projects get a full-width window. */
  featured?: boolean;
};

export const sideProjects: SideProject[] = [
  {
    name: 'Lifebloom Guild Hosting',
    kind: 'A home for World of Warcraft guilds',
    link: { label: 'bloom.rocks', href: 'https://bloom.rocks/' },
    text: [
      "I wanted one place for everything my guild needs, so I built it. A guild connects its Discord server and Battle.net, and gets a roster that stays current, a raid calendar with sign-ups, raid progress from Warcraft Logs, loot and DKP tracking, recruitment with applications and officer votes, and a Discord bot. It hosts many guilds, each with its own permissions and theme. It's live and a lot of people use it.",
      'The whole thing is one Bun process. TanStack Start renders the React front end, Elysia serves the API with types shared end to end, and all the server logic is written in Effect. The data lives in PostgreSQL through Drizzle. Anything that calls an outside service (Battle.net, Warcraft Logs, Discord) runs in a background job queue.',
      'I build it with coding agents. Every change starts from a written spec and plan, and a second agent reviews each pull request before I merge it.',
    ],
    stack: ['TanStack Start', 'Effect', 'Elysia', 'Bun', 'React', 'Drizzle', 'PostgreSQL', 'Better Auth', 'Discord API', 'Tailwind CSS'],
    featured: true,
  },
  {
    name: 'Mush',
    kind: 'Group rides and shuttles for mountain bikers',
    link: { label: 'mush.bike', href: 'https://mush.bike/' },
    text: [
      "Mush is where mountain bikers in Washington and Oregon plan group rides. You add your vehicle, rack and bike once. When you RSVP to a ride, Mush works out the shuttle: who drives, whose bike goes on which rack, and how many seats are left. It's a fully featured web app, with event chat, trail maps and trail work parties.",
      "It started in 2025 as an app called Shuttle, on Next.js, tRPC and Prisma. In 2026 I rebuilt it on Bun, TanStack Start, Elysia, Drizzle and Effect, with PostGIS for the trail maps. XState machines run the chat, RSVP and planning flows. I'm building a native app in Expo too, and it shares those machines with the web app. One package generates the mobile theme from the web stylesheet, so the two stay in step.",
      'I wrote most of the first month of the rebuild by hand. By July, coding agents were writing nearly all of it under my direction.',
    ],
    stack: ['TanStack Start', 'Elysia', 'Effect', 'Bun', 'Drizzle', 'PostGIS', 'XState', 'Expo', 'React Native', 'MapLibre'],
    featured: true,
  },
  {
    name: 'Yacolt Burn Experience',
    kind: 'The site for a mountain-bike shuttle day',
    link: { label: 'yacoltburn.bike', href: 'https://yacoltburn.bike/' },
    text: [
      "The Yacolt Burn Experience is a full-day shuttle event in Yacolt Burn State Forest, organized by the Evergreen MTB Alliance's Southwest chapter. I built its site. It has everything a rider needs on one page: registration with a live count of spots claimed, pricing, the trails, drive times and directions, the history of the forest, sponsors and an FAQ. We registered more riders through it than the event ever had before.",
      "It's a static Astro site hosted on Netlify. Alpine.js handles the interactive parts, a Leaflet map draws the driving routes to the trailhead, and one Netlify Function keeps the registration count. The background artwork is by a real artist, Kathryn Jasperson.",
    ],
    stack: ['Astro', 'Netlify', 'Alpine.js', 'Tailwind CSS', 'Leaflet', 'Netlify Functions'],
    featured: true,
  },
  {
    name: 'World of Warcraft add-ons',
    kind: 'Three add-ons, written in Lua',
    link: { label: 'curseforge.com/members/illepic', href: 'https://www.curseforge.com/members/illepic/projects' },
    text: [
      "Lua was my first programming language, and I still write it. EmergencyAnnounce tells your group when you use a protective cooldown. WipeInsurance shows a paladin who can get the group back up after a wipe. CantHealAnnounce tells your party when the healer can't heal, and when they can again.",
      'All three are on CurseForge, with thousands of downloads between them. GitHub Actions packages and publishes each release. I also had a pull request merged into the DaylightUI add-on suite.',
    ],
    stack: ['Lua', 'WoW add-on API', 'Ace3', 'GitHub Actions', 'CurseForge'],
  },
  {
    name: 'TokeNote',
    kind: 'Cannabis recommendations',
    role: 'Principal software architect',
    text: [
      'TokeNote is a cannabis recommendation app. Its recommendation algorithm is powered by what its users submit. I have been its principal software architect since 2022.',
    ],
    stack: ['TypeScript', 'React', 'RedwoodJS', 'GraphQL', 'XState', 'Elysia'],
  },
  {
    name: 'Infinity Keys',
    kind: 'Puzzles and scavenger hunts in Web3',
    role: 'Principal software architect',
    link: { label: 'github.com/infinity-keys/ik-landing', href: 'https://github.com/infinity-keys/ik-landing' },
    text: [
      "My side project into Web3, built with a team: solve a puzzle or finish a scavenger hunt and you earn an NFT. I was its principal software architect. I built the first version in 2022, with wallet sign-in and XState running the puzzle logic, and reviewed the team's code after that. The code is open source.",
    ],
    stack: ['Next.js', 'Hasura', 'Auth0', 'XState', 'wagmi', 'RedwoodJS'],
  },
  {
    name: 'Sponsor Monkey',
    kind: 'Creator sponsorships in one place',
    text: [
      'Centralize and simplify the sponsorships and promotions of all your favorite creators. It reads the YouTube channels you subscribe to and collects their sponsor links in one list.',
    ],
    stack: ['Next.js', 'tRPC', 'Prisma', 'YouTube Data API', 'OpenAI API'],
  },
  {
    name: 'Downfall guild site',
    kind: 'One guild website, about 17 years',
    link: { label: 'downfallguild.org', href: 'https://www.downfallguild.org/' },
    text: [
      "I've kept my guild's website running for about 17 years. It started on Drupal 5, moved to Drupal 6, became a static page with Alpine.js, and is now a static Astro site. These days it points to the guild's pages on Lifebloom.",
    ],
    stack: ['Drupal', 'PHP', 'Alpine.js', 'Astro', 'Netlify'],
  },
];

export const about = [
  "I started building websites in 2007 and I've stayed between design and engineering ever since. I've been a designer-developer, an agency engineering director, a college instructor and a principal engineer. Today I lead customer experience and services at Knapsack, and I still ship code.",
  'I love this work and I love teaching it. I taught web development at the Art Institute of Portland, co-organized two code-mentoring meetups in Portland, and have mentored new developers one-on-one for more than ten years.',
  "I have an MBA and a bachelor's degree in business and economics from Washington State University. I'm also a council member of the Evergreen Mountain Bike Alliance, and I build trails as a volunteer in southwest Washington.",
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
