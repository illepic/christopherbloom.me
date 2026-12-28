/** An example résumé for the stories: a copy of the public one, made when this was written. The site's own comes from src/data. */
import type { Resume } from '@lib/resume';

export const resume: Resume = {
  name: 'Christopher Bloom',
  location: 'Portland, Oregon',
  headline: 'Front-end Architect and Engineering Lead',
  tagline: 'Front-end platforms, design systems, agent-first engineering',
  links: [
    { label: 'christopherbloom.me', href: 'https://christopherbloom.me' },
    { label: 'linkedin.com/in/illepic', href: 'https://www.linkedin.com/in/illepic' },
    { label: 'github.com/illepic', href: 'https://github.com/illepic' }
  ],
  summary: [
    'Front-end architect and engineering lead with nearly 20 years in web platforms and design systems. At Phase2 I directed a group of more than 20 engineers. At Knapsack, a design system platform that Fortune 500 teams run in production, I built most of the design token engine, led the move to a new authentication platform and enterprise single sign-on, and did sales engineering that led directly to revenue.',
    'I work agent-first. I write the spec, run many Claude Code agents in parallel, and have a separate agent review their work before it merges. The results are accurate and production-quality because I wrote this kind of code by hand for two decades.',
    'I love this work and I love teaching it. I bring that energy to every team and every demo.'
  ],
  strengths: [
    'Engineering leadership',
    'Software architecture',
    'AI-first autonomous agent workflows',
    'Design systems engineering',
    'Full-stack TypeScript',
    'JavaScript, React, HTML, CSS',
    'Enterprise sales engineering',
    'Speaking, teaching and mentoring'
  ],
  highlights: [
    { value: '20+', text: 'engineers in the group I led at Phase2' },
    { value: '10', text: 'hires from the internship program I created' },
    { value: '21', text: 'conference and meetup talks' },
    { value: '400+', text: 'contact points across dozens of engagements' },
    { value: '2,263 to 0', text: 'type errors in the Knapsack application' },
    { value: '240 s to 5 s', text: 'build time for a Global 500 customer' }
  ],
  experience: [
    {
      org: 'Knapsack',
      place: 'Portland, Oregon',
      about: 'Design system platform for enterprise teams',
      period: '2021 to present',
      roles: [
        { title: 'Forward-deployed Engineer', period: '2025 to present' },
        { title: 'Principal Front-end Engineer', period: '2021 to 2025' }
      ],
      work: [
        {
          label: 'Technical leadership',
          bullets: [
            "Technical lead on enterprise sales since 2025, with demos on prospects' own components that led directly to revenue. Has also led customer experience and services since 2026.",
            'Tech lead on an AI design system engagement at a Fortune Global 500 pharmaceutical company, and owner of the rollout that connected their design system to AI tools over MCP.',
            "Reviewed more than 1,000 of my colleagues' pull requests and mentored engineers on the team."
          ],
          tech: [
            'React',               'Web components',
            'Vue',                 'Angular',
            'Component libraries', 'Multi-brand theming',
            'MCP',                 'Tailwind CSS',
            'Storybook',           'GitHub',
            'GitLab',              'Vercel',
            'Cloudflare',          'Bitbucket',
            'Handlebars',          'Astro',
            'Vite'
          ]
        },
        {
          label: 'Architecture',
          bullets: [
            "Built most of the platform's design token engine: output formats, validation, a Tokens Studio parser, and collections and modes that mirror Figma Variables.",
            'Led the move of the entire sign-in system from Firebase Auth to a top enterprise authentication platform, then built single sign-on (SAML, OIDC) on it for every enterprise customer.',
            "Designed and built read-only deploys, so one workspace can serve several fixed versions of a site, even behind a customer's firewall."
          ],
          tech: [
            'TypeScript', 'JavaScript',
            'React',      'Next.js',
            'Node.js',    'GraphQL',
            'XState',     'PostgreSQL',
            'Vitest',     'Playwright',
            'Hasura',     'Apollo',
            'SAML',       'OIDC',
            'Microsoft Entra ID', 'Zod',
            'pnpm',       'Vite'
          ]
        },
        {
          label: 'Agent-first engineering',
          bullets: [
            'Ships product code agent-first with Claude Code and T3 Code. Moved the whole application UI to strict TypeScript in 18 stacked pull requests, a workflow I introduced to the team.',
            "Wrote Knapsack's changelog pipeline on the Anthropic API, with draft, style and review stages and schema-checked output."
          ],
          tech: [
            'Claude Code',
            'T3 Code',
            'Vercel Board',
            'Cursor',
            'Anthropic API',
            'MCP',
            'Vercel eve',
            'Agent skills',
            'Subagents',
            'Stacked pull requests',
            'Zod',
            'Jev'
          ]
        },
        {
          label: 'Design systems and performance',
          bullets: [
            "Cut a customer's workspace build from 240 seconds to 5, and conversion of their 11,000 design tokens from 2,200 ms to 822 ms.",
            "Built Knapsack's Figma Variables importer, which reports broken references before export, and a Figma plugin that took a global apparel brand from about 100,000 design tokens to a few thousand."
          ],
          tech: [
            'Figma Variables',
            'Figma Plugin API',
            'Figma REST API',
            'Code Connect',
            'Tokens Studio',
            'Style Dictionary',
            'W3C design tokens',
            'CSS variables',
            'Sass',
            'Less',
            'Figma MCP'
          ]
        }
      ]
    },
    {
      org: 'Phase2 Technology',
      about: 'Digital agency for enterprise and consumer brands',
      period: '2014 to 2021',
      roles: [
        { title: 'Director of Engineering, Frontend', period: '2018 to 2021' },
        { title: 'Frontend Lead', period: '2016 to 2018' },
        { title: 'Senior Developer', period: '2014 to 2016' }
      ],
      work: [
        {
          label: 'Engineering and thought leadership',
          bullets: [
            "Directed a group of more than 20 engineers while staying hands-on, and created the company's first internship program: ten hires in two rounds.",
            'Top contributor to Particle, an open-source design system starter (300+ stars).',
            'Established the Atomic Design approach used across the company to connect design with development.'
          ],
          tech: [
            'Atomic Design', 'Particle',
            'TypeScript',    'React',
            'Vue',           'Web components',
            'Tailwind CSS',  'Pattern Lab',
            'webpack',       'GraphQL',
            'Twig',          'Sass',
            'Redux',         'RxJS',
            'StencilJS',     'Babel',
            'Elm'
          ]
        },
        {
          label: 'Architecture for commerce and consumer sites',
          bullets: [
            'help.pinterest.com: as lead developer, built the React and Flow front end for a machine-learning search over the Drupal help center, and integrated the search engine, Inbenta. Webby Awards nominee for Best Home Page (2019).',
            "maccosmetics.com: as front-end architect, designed and wrote the JavaScript framework that the whole storefront ran on. Third-party frameworks weren't allowed.",
            'esteelauder.com: led the front-end team on its mobile-first rebuild. We built it first as a working prototype made of small components, months before there were servers.',
            'jomalone.com: built the interactive Fragrance Combiner, which ran for six years.',
            "weightwatchers.com: as front-end architect, led the client's CMS team and brought prototypes and A/B tests into their process. One test of a front-page button brought in substantially more revenue."
          ],
          tech: [
            'JavaScript',  'HTML',
            'CSS',         'React',
            'Flow',        'Sass',
            'Angular',     'Responsive design',
            'Node.js',     'webpack',
            'jQuery',      'Pattern Lab',
            'Drupal',      'Mustache',
            'Grunt',       'Gulp',
            'WebdriverIO', 'Mocha',
            'Chai',        'Lodash',
            'Vagrant',     'PHP',
            'npm'
          ]
        }
      ]
    },
    {
      org: 'Superstar Media',
      period: '2010 to 2014',
      roles: [ { title: 'VP of Drupal Design and Development' } ],
      work: [
        {
          bullets: [
            'Main liaison to Sony Music for dozens of artist sites, including michaeljackson.com, whitneyhouston.com, ozzy.com, kingsofleon.com and avrillavigne.com.',
            'Led distributed theming teams on the larger builds, and coordinated quality assurance across all client work.',
            'Built custom themes end to end, from HTML, CSS and JavaScript to PHP templates.',
            'Helped grow the business: three new clients and two new hires in six months.'
          ],
          tech: [
            'HTML5',
            'CSS',
            'JavaScript',
            'Sass',
            'jQuery',
            'Responsive design',
            'Drupal',
            'PHP',
            'MySQL',
            'Photoshop',
            'Web standards',
            'Vagrant',
            'Git'
          ]
        }
      ]
    }
  ],
  earlier: [
    {
      org: 'Orchestra',
      title: 'Director of Design and Development',
      period: '2009 to 2010',
      note: 'Led design, visual identity and code.'
    },
    {
      org: 'Art Institute of Portland',
      title: 'Instructor',
      period: '2011 to 2014',
      note: 'Built and taught three courses in web development.'
    },
    {
      org: 'Omega Business Solutions',
      title: 'Web App Developer and Designer',
      period: '2007 to 2008',
      note: 'Extended SAP Business One with C#, .NET and SQL Server.'
    }
  ],
  projects: [
    {
      name: 'christopherbloom.me',
      link: { label: 'storybook.christopherbloom.me', href: 'https://storybook.christopherbloom.me/' },
      text: 'My portfolio, built from its own design system: design tokens in the W3C format and more than 100 components, each in Storybook in light and dark with its accessibility checks.',
      tech: [
        'Storybook',     'W3C design tokens',
        'Terrazzo',      'CSS variables',
        'Astro',         'TypeScript',
        'Zod',           'Playwright',
        'Bun',           'Cloudflare',
        'Claude Code'
      ]
    },
    {
      name: 'Mush',
      link: { label: 'mush.bike', href: 'https://mush.bike/' },
      text: 'A ride-planning web app for mountain bikers in Washington and Oregon, with a native app in progress. A package I built syncs its design tokens from CSS to React Native.',
      tech: [
        'React',        'React Native',
        'Expo',         'TanStack Start',
        'XState',       'MapLibre',
        'Elysia',       'Bun',
        'Drizzle',      'PostGIS',
        'Tailwind CSS', 'Better Auth',
        'WebSockets',   'shadcn/ui'
      ]
    }
  ],
  community: [
    {
      label: 'Talks',
      text: '21 conference and meetup talks, including DrupalCon (2016, 2017, 2021), Decoupled Days (2018, 2019, 2021) and the Seattle Design Systems Meetup (2024). Since 2021 most of my presenting has been to customers and prospects, with more than 400 contact points across dozens of engagements.'
    },
    {
      label: 'Webinars and podcast',
      text: '“Systems of Systems and Theming in Design Systems with Brad Frost” (2024), “The Intelligent Product Engine: How MCP Powers Contextual AI Workflows” (2025), “Tokens, Tokens, Tokens” (2026), and host of Design Systems Podcast episode 133.'
    },
    {
      label: 'Mentoring',
      text: 'Volunteer code mentor since 2014: co-organizer of two Portland coding meetups until 2020, then about 300 one-to-one remote sessions.'
    },
    { label: 'Trail building', text: 'Volunteer trail builder in southwest Washington.' }
  ],
  education: [ 'MBA, Washington State University', 'BA, Business and Economics (MIS), Washington State University' ],
  nonprofit: [ 'Council member, Evergreen Mountain Bike Alliance' ],
  pages: 2
};
