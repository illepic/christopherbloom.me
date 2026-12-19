/** Example pieces of work, case studies and side projects for the stories. The site's own come from src/data. */
import type { CaseStudy, SideProject, WorkPiece } from '../../lib/work';

export const pieces: WorkPiece[] = [
  {
    id: 'strict-typescript',
    title: 'Strict TypeScript for a large legacy codebase',
    name: 'Strict TypeScript for a large legacy codebase',
    where: { id: 'knapsack', label: 'Knapsack' },
    place: 'Knapsack',
    period: '2026',
    areas: [
      { id: 'full-stack', label: 'Full-stack TypeScript' },
      { id: 'agents', label: 'AI agents' },
      { id: 'performance', label: 'Performance and reliability' }
    ],
    tech: [ 'TypeScript', 'React', 'Claude Code', 'Stacked pull requests', 'Vitest' ],
    problem: "Knapsack's application was a large, older codebase in plain JavaScript. Around 2021 it was converted to TypeScript in one go, with all the strict checks turned off, so it got almost none of the benefits. Turning the checks on showed 2,263 errors.",
    contribution: 'I led the rollout, split it into layers, and directed the coding agents that wrote the changes.',
    approach: "I stacked 18 pull requests on top of each other, each small enough to review. A second agent checked the first one's work, and then a colleague reviewed it.",
    steps: [ 'layer', 'agent writes', 'agent reviews', 'colleague reviews', 'merge' ],
    outcome: {
      headline: '2,263 type errors to 0',
      text: "The whole application UI is now strict TypeScript, and it's in production. The stricter types now catch a whole class of bugs before the code ever merges. I also introduced the team to stacked pull requests."
    }
  },
  {
    id: 'token-engine',
    title: "Knapsack's design-token engine",
    name: "Knapsack's design-token engine",
    where: { id: 'knapsack', label: 'Knapsack' },
    place: 'Knapsack',
    period: '2021 to 2026',
    areas: [
      { id: 'design-systems', label: 'Design systems' },
      { id: 'full-stack', label: 'Full-stack TypeScript' },
      { id: 'performance', label: 'Performance and reliability' }
    ],
    tech: [ 'TypeScript', 'Design tokens', 'Tokens Studio', 'GraphQL' ],
    problem: 'A big design system has thousands of tokens across brands and light and dark modes. Designers keep them in Figma, engineers use them in code, and the two copies drift apart.',
    contribution: 'I built most of the token engine over five years: output formats, validation, the Tokens Studio parser, and collections and modes.',
    approach: 'Its collections and modes mirror Figma Variables, so designers and engineers work with the same structure. It checks every token, then writes CSS, SCSS and Less.',
    steps: [ 'Figma Variables', 'validate', 'collections + modes', 'CSS · SCSS · Less' ],
    outcome: {
      headline: 'In production at Fortune 500 companies',
      text: "Fortune 500 design-system teams run it in production. Converting one customer's 11,000 tokens went from 2,200 ms to 822 ms."
    }
  },
  {
    id: 'read-only-deploys',
    title: 'Read-only deploys: live, test and draft sites from one workspace',
    name: 'Read-only deploys: live, test and draft sites from one workspace',
    where: { id: 'knapsack', label: 'Knapsack' },
    place: 'Knapsack',
    period: '2026',
    areas: [ { id: 'architecture', label: 'Architecture' }, { id: 'full-stack', label: 'Full-stack TypeScript' } ],
    tech: [ 'TypeScript', 'Next.js', 'GraphQL', 'PostgreSQL', 'Hasura', 'Zod', 'Playwright' ],
    problem: 'Customers used to keep a second copy of everything just to preview a change. Our software was made to run one site on a single server, which the customer looks after. A large enterprise customer needed it to do more than that.',
    contribution: 'I proposed the feature from what customers needed, planned and designed it, and built nearly all of it.',
    approach: 'I made our software multi-tenant. Now one workspace runs the live site, the test site and the draft side by side, each at its own address, and only the draft can be edited. I worked through every layer: the database, the API, page loading, address checks and end-to-end tests.',
    steps: [ 'one workspace', 'draft', 'test site', 'live site' ],
    outcome: {
      headline: 'Live 11 weeks after kickoff',
      text: 'It went live in November 2026 with public documentation. It also works for customers who run Knapsack on their own servers, inside their own network.'
    }
  },
  {
    id: 'changelog-pipeline',
    title: 'A changelog that AI drafts from our commits',
    name: 'A changelog that AI drafts from our commits',
    where: { id: 'knapsack', label: 'Knapsack' },
    place: 'Knapsack',
    period: '2026',
    areas: [ { id: 'agents', label: 'AI agents' }, { id: 'full-stack', label: 'Full-stack TypeScript' } ],
    tech: [ 'Anthropic API', 'TypeScript', 'Zod', 'GitHub Actions', 'Claude Code' ],
    problem: "Our release notes come straight from our commit messages. Those are written by engineers for engineers, and they can give away technical or security details that customers shouldn't see in public.",
    contribution: 'I designed the pipeline and wrote it.',
    approach: "Every Monday a job reads the week's commits and calls the Anthropic API several times. One model drafts the entries for customers. The next rewrites them in our house style. Then a second model reviews every entry for security and internal technical details before anyone sees it. Each answer has to match a schema, and a person decides what gets published.",
    steps: [ 'commits', 'AI draft', 'AI style pass', 'AI security review', 'a person merges' ],
    outcome: {
      headline: 'Current every week, with a security check',
      text: "Each week's entries arrive as a pull request that's ready to review. Every entry has been checked for security details, and the public changelog is up to date."
    },
    link: { label: 'docs.knapsack.cloud/changelog', href: 'https://docs.knapsack.cloud/changelog' }
  },
  {
    id: 'sony-music',
    title: 'Artist sites for Sony Music',
    name: 'Artist sites for Sony Music',
    where: { id: 'superstar', label: 'Superstar Media' },
    place: 'Superstar Media',
    period: '2010 to 2014',
    areas: [ { id: 'front-end', label: 'Consumer sites' }, { id: 'leadership', label: 'Leadership and teaching' } ],
    tech: [ 'Drupal', 'PHP', 'Photoshop', 'JavaScript', 'CSS', 'Sass', 'jQuery', 'MySQL' ],
    problem: "Sony Music's artists each needed a site of their own, and new ones kept coming. Every design was a custom one from Sony's own artists, and it arrived as a Photoshop file.",
    contribution: 'I was the main liaison to Sony Music. I also led the theming teams on the larger sites and coordinated quality assurance.',
    approach: 'We sliced up each Photoshop file and built it as a custom Drupal 6 theme: the HTML, CSS and JavaScript, and the PHP templates. No two sites looked alike.',
    steps: [ 'Photoshop file', 'HTML and CSS', 'Drupal theme', 'launch' ],
    sites: [
      'michaeljackson.com',
      'whitneyhouston.com',
      'ozzy.com',
      'kingsofleon.com',
      'avrillavigne.com',
      'paulsimon.com',
      'rodstewart.com',
      'pitbullmusic.com',
      'chrisrock.com',
      'tenaciousd.com',
      'thefray.com',
      'benfolds.com',
      'theshins.com',
      'brandicarlile.com',
      'bulletformyvalentine.com',
      'adamofficial.com',
      'sarabmusic.com',
      'karminmusic.com',
      'epicrecords.com'
    ],
    outcome: {
      headline: 'Dozens of sites, many in under a week',
      text: 'We launched dozens of artist sites, and turned a large share of them around in less than a week each. Most have moved to other platforms since.'
    }
  },
  {
    id: 'internship-program',
    title: "Phase2's first internship program",
    name: "Phase2's first internship program",
    where: { id: 'phase2', label: 'Phase2 Technology' },
    place: 'Phase2 Technology',
    areas: [ { id: 'leadership', label: 'Leadership and teaching' } ],
    tech: [],
    problem: "Graduates of coding bootcamps had the skills, but they didn't have real client work to show for it.",
    contribution: 'I created the program and led it. I designed the coding curriculum, the reviews and the way interns were managed, and I taught nearly all of the technical training.',
    approach: 'We partnered with Epicodus, a coding school in Portland, and interviewed its graduates for a 16-week paid internship. Interns learned our tools and our process, and I worked hard to get them onto real client projects.',
    steps: [ 'interview', '16 weeks paid', 'client work', 'hired' ],
    outcome: {
      headline: 'Ten hires in two rounds',
      text: 'The first round led to four hires and the second to six. Many of them stayed for years, and some still work there today.'
    }
  }
];

/** The first has pictures and buttons, the second several rows, and the third only words. */
export const cases: CaseStudy[] = [
  {
    title: "This site's design system",
    context: 'My own projects · 2026 to present',
    rows: [
      {
        label: 'Constraint',
        text: "It felt wrong to talk about design systems on a site that wasn't built from one. I wanted every part of this site to be something you can open, try and read the code of."
      },
      {
        label: 'My role',
        text: 'I set the direction, the rules and the look, and directed the coding agents that wrote the code.'
      },
      {
        label: 'Approach',
        text: "One file of design tokens, in the W3C community format, holds every color, size, space and speed. Components are built from the tokens, patterns from the components, and the pages only put those together. Each component is in Storybook, in light and dark, next to its accessibility checks. Storybook renders the same files the site uses, so the two can't drift apart. One command checks the rules: it fails if a page has markup of its own, if a style skips the tokens, or if a component has no story."
      },
      {
        label: 'Outcome',
        text: 'More than 90 components and 160 stories, open to anyone. The same tokens and components also make my résumé page and its PDF.'
      }
    ],
    flow: [ 'design tokens', 'components', 'Storybook', 'pages', 'résumé PDF' ],
    tags: [ 'Storybook', 'Astro', 'TypeScript', 'Design tokens', 'Playwright', 'Cloudflare', 'Claude Code' ],
    pictures: [
      {
        name: 'storybook-light',
        alt: 'Storybook showing the top of this page in light mode, beside the list of components, with no accessibility violations found',
        caption: 'The top of this page in Storybook, with its accessibility results below it.',
        width: 1600,
        height: 1200
      },
      {
        name: 'storybook-dark',
        alt: 'The top of this page in Storybook in dark mode, with its colors changed by the tokens',
        caption: 'The same component in dark mode. Only the token values change.',
        width: 1600,
        height: 1200
      }
    ],
    links: [
      { label: 'Open Storybook', href: 'https://storybook.christopherbloom.me/' },
      {
        label: 'This window in Storybook',
        href: 'https://storybook.christopherbloom.me/?path=/docs/patterns-casestudy--docs'
      },
      {
        label: 'The color tokens',
        href: 'https://storybook.christopherbloom.me/?path=/story/foundations-colour--tokens'
      },
      { label: 'Source on GitHub', href: 'https://github.com/illepic/christopherbloom.me' }
    ],
    fresh: true
  },
  {
    title: "Knapsack's design-token engine",
    context: 'Knapsack · 2021 to 2026',
    rows: [
      {
        label: 'Constraint',
        text: 'A big design system has thousands of tokens across brands and light and dark modes. Designers keep them in Figma, engineers use them in code, and the two copies drift apart.'
      },
      {
        label: 'My role',
        text: 'I built most of the token engine over five years: output formats, validation, the Tokens Studio parser, and collections and modes.'
      },
      {
        label: 'Approach',
        text: 'Its collections and modes mirror Figma Variables, so designers and engineers work with the same structure. It checks every token, then writes CSS, SCSS and Less.'
      },
      {
        label: 'Outcome',
        text: "Fortune 500 design-system teams run it in production. Converting one customer's 11,000 tokens went from 2,200 ms to 822 ms."
      }
    ],
    flow: [ 'Figma Variables', 'validate', 'collections + modes', 'CSS · SCSS · Less' ],
    tags: [ 'TypeScript', 'Design tokens', 'Tokens Studio', 'GraphQL' ],
    pictures: [
      {
        name: 'knapsack-theme-table',
        alt: 'The theme collection in Knapsack: a table of variables with a column each for arcadiaLight, arcadiaDark, basisLight, basisDark and Knapsack. The rows are grouped into action, background, brand and text. The action color points to brand.color in every column, and its swatch is purple, orange or red depending on the brand',
        caption: "Five themes in Knapsack's demo. The action color points to the brand color, so it follows each brand.",
        width: 1600,
        height: 1000
      },
      {
        name: 'knapsack-four-themes',
        alt: 'The same web page four times: purple with a sans-serif font for the Arcadia brand, in light and dark, and orange with a serif font for the Basis brand, in light and dark',
        caption: 'One page built from the same components, shown in four of those themes.',
        width: 1600,
        height: 1000
      }
    ],
    links: [ { label: 'Open the public demo', href: 'https://app.knapsack.cloud/site/demo/latest/pages/themes' } ]
  },
  {
    title: 'A custom Figma plugin that rescued a design system',
    context: 'A global apparel brand · 2025',
    rows: [
      {
        label: 'Constraint',
        text: 'The brand had about a hundred thousand design tokens in Figma variables. That was the limit of what Figma could hold, and it kept crashing.'
      },
      {
        label: 'My role',
        text: "I consulted with the brand's design team, and I was the only builder. I directed coding agents on the plugin and shaped the result by hand."
      },
      {
        label: 'Approach',
        text: 'I wrote a custom Figma plugin just for this customer. It runs inside Figma, lists every variable the design uses, and then removes, merges and simplifies them and points the design at the new set. I tested it on their real file, working with their designer every day.'
      },
      {
        label: 'Outcome',
        text: "Figma got much faster for the brand's designers, and they have a set of tokens small enough to manage."
      }
    ],
    flow: [ 'list every variable', 'remove duplicates', 'restructure', 'point the design at the new set' ],
    tags: [ 'Figma Plugin API', 'Figma Variables', 'JavaScript', 'TypeScript', 'Design tokens' ]
  }
];

/** One with pictures, and one with links in its text. */
export const projects: SideProject[] = [
  {
    name: 'Mush',
    link: { label: 'mush.bike', href: 'https://mush.bike/' },
    kind: 'Group rides and shuttles for mountain bikers',
    text: [
      "Mush is where mountain bikers in Washington and Oregon plan group rides. You add your vehicle, rack and bike once. When you RSVP to a ride, Mush works out the shuttle: who drives, whose bike goes on which rack, and how many seats are left. It's a fully featured web app, with event chat, trail maps and trail work parties.",
      "It started in 2025 as an app called Shuttle, on Next.js, tRPC and Prisma. In 2026 I rebuilt it on Bun, TanStack Start, Elysia, Drizzle and Effect, with PostGIS for the trail maps. XState machines run the chat, RSVP and planning flows. I'm building a native app in Expo too, and it shares those machines with the web app. One package generates the mobile theme from the web stylesheet, so the two stay in step.",
      'I wrote most of the first month of the rebuild by hand. By July, coding agents were writing nearly all of it under my direction.'
    ],
    stack: [
      'TanStack Start',
      'Elysia',
      'Effect',
      'Bun',
      'Drizzle',
      'PostGIS',
      'XState',
      'Expo',
      'React Native',
      'MapLibre'
    ],
    pictures: [
      {
        name: 'mush',
        alt: 'The Post Canyon page in Mush, in dark mode: a relief map with green, blue and black trails winding through the hills, and markers for each parking area',
        caption: 'The trails at Post Canyon, near Hood River, and where to park.',
        width: 1600,
        height: 990
      },
      {
        name: 'mush-dashboard',
        alt: 'The Mush dashboard in dark mode: a greeting, the next rides, recent activity, a count of bikes, vehicles and racks, and a list of riding friends',
        caption: 'The dashboard: your next rides, your gear and your crew. The names of the crew are made up.',
        width: 1600,
        height: 990
      }
    ],
    featured: true
  },
  {
    name: 'World of Warcraft addons',
    link: { label: 'curseforge.com/members/illepic', href: 'https://www.curseforge.com/members/illepic/projects' },
    kind: 'Three addons, written in Lua',
    text: [
      "Lua was my first programming language over 20 years ago, and I still enjoy noodling with WoW addons these days. EmergencyAnnounce tells your group when you use a protective cooldown. WipeInsurance shows a player who can get the group back up after a wipe (and makes it easy to save them). CantHealAnnounce tells your party when the healer can't heal, and when they can again. These are all things I wanted to improve for myself in the game.",
      'All three are on CurseForge, with thousands of downloads between them. GitHub Actions packages and publishes each release. I also had a pull request merged into the DaylightUI addon suite.'
    ],
    links: [
      { phrase: 'EmergencyAnnounce', href: 'https://www.curseforge.com/wow/addons/emergencyannounce' },
      { phrase: 'WipeInsurance', href: 'https://www.curseforge.com/wow/addons/wipeinsurance' },
      { phrase: 'CantHealAnnounce', href: 'https://www.curseforge.com/wow/addons/canthealannounce' },
      { phrase: 'DaylightUI', href: 'https://daylightui.com/' }
    ],
    stack: [ 'Lua', 'WoW addon API', 'Ace3', 'GitHub Actions', 'CurseForge' ],
    featured: true
  }
];
