// The landing page's words. What the setup of each coding agent says is
// src/docs/agents.ts's, and the names of the components are the docs' own.
import type { Locale } from '../i18n'

const en = {
  nav: { label: 'Main', components: 'Components', agents: 'AI agents', start: 'Start', docs: 'Docs', github: 'GitHub', menu: 'Menu', close: 'Close', theme: 'Light or dark' },
  hero: {
    title: 'Glass, alive.',
    lead: (n: number) => `${n} ready-made pieces for your website or app. Free to use, and your AI can use them too.`,
    start: 'Get started',
    play: 'Play with it',
    hint: 'Pull the drop. Or tap it.',
  },
  play: {
    title: 'Go on, touch it.',
    lead: 'Each control is a real piece from the kit. Together they shape the liquid.',
    shape: 'Shape',
    shapes: { one: 'Drop', many: 'Drops', ring: 'Ring', wave: 'Wave' },
    colour: 'Colour',
    mood: 'Energy',
    dark: 'Lights off',
    splash: 'Splash',
    surprise: 'Surprise me',
  },
  what: {
    first: 'Liquid Glass is a box of building blocks for websites and apps.',
    rest: 'Buttons, menus, calendars, charts. Take the ones you need. They are yours to change, and they cost nothing.',
  },
  pieces: {
    title: (n: number) => `${n} pieces. All live.`,
    lead: 'Say what you need, or pick one from the list and try it right here.',
    find: 'What do you need?',
    findHint: 'Pick a date, upload a photo…',
    clear: 'Clear',
    list: 'Pieces',
    ideas: [
      ['Calendar', 'event-calendar'],
      ['Board', 'kanban'],
      ['Chart', 'chart'],
      ['Chat', 'message-scroller'],
      ['Music', 'audio-player'],
      ['Wheel', 'date-reel'],
    ] as [string, string][],
    found: (n: number) => (n === 1 ? '1 piece found' : `${n} pieces found`),
    none: 'Nothing for that yet',
    noneText: 'Try other words.',
    failed: 'The search did not load. Try again.',
    open: 'How to use it',
    all: 'See them all on one page',
  },
  agents: {
    title: 'Or just ask your AI.',
    lead: 'It already knows every piece: which one fits, how to add it, and how to use it well.',
    label: 'Ask for something',
    asks: [
      { slug: 'slide-to-confirm', short: 'Confirm a payment', ask: 'Nobody should pay by accident. Can you fix that?', answer: 'Done. Paying now takes a slide to the end.' },
      { slug: 'calendar', short: 'Pick a day', ask: 'Let people choose a day for their visit.', answer: 'Done. They can choose a day now.' },
      { slug: 'chart', short: 'Show my sales', ask: 'Show how sales went this year.', answer: 'Done. Move along the line to read each month.' },
    ],
    steps: ['Found the right piece', 'Read how to use it', 'Added it to the project', 'Checked the code'],
    working: 'Working',
    worked: (time: string) => `Worked for ${time}`,
    slide: 'Slide to pay €24',
    paying: 'Paying',
    paid: 'Paid',
    setup: 'Set it up once.',
    setupLead: 'Choose your tool. Two steps, then ask for what you want in your own words.',
    tool: 'Your tool',
    copy: 'Copy',
    files: [
      ['For agents', 'ai', 'The guide: skill, MCP and rules in one place.'],
      ['Prompts', 'prompts', 'A ready prompt for each component.'],
      ['llms.txt', 'llms', 'All the docs as plain text.'],
    ] as [string, string, string][],
  },
  details: {
    title: 'Good to everyone.',
    items: [
      ['Works by keyboard', 'Every piece can be used without a mouse, and is read out by screen readers.'],
      ['Light and dark', 'The glass looks at what is behind it and keeps its words readable.'],
      ['Calm when asked', 'If someone prefers less motion, things fade and do not move.'],
      ['Never an empty box', 'On an old device, each piece keeps a plain look and still works.'],
      ['Easy on the battery', 'When nothing moves, the pieces draw nothing.'],
      ['Yours to keep', 'The files are copied into your project. No account, no key.'],
    ] as [string, string][],
  },
  start: {
    title: 'Start in a minute.',
    lead: 'For React 19 and Tailwind CSS 4, in Next.js, Vite or TanStack Start.',
    steps: [
      ['Install one', 'The shadcn CLI copies the files into your project.'],
      ['Use it', 'Write it like any other component. Change what you like.'],
    ] as [string, string][],
    guide: 'Read the installation guide',
  },
  questions: {
    title: 'Questions.',
    items: [
      ['Is it free?', 'Yes. It is open source under the MIT licence, for private and commercial work.'],
      ['Do I need the whole kit?', 'No. Install one component and you get that one, with the parts it is made of.'],
      ['Which browsers does it work in?', 'The glass needs WebGL2, which today\'s Chrome, Edge, Safari and Firefox have. Without it, the components keep a plain look.'],
      ['Can I change how it looks?', 'Yes, through props and Tailwind classes. The files are in your project, so nothing is out of reach.'],
      ['Which AI agents can use it?', 'Claude Code, Codex, OpenCode, Grok Build (Cursor), GitHub Copilot and Antigravity (Gemini CLI) have their own steps here. Any other tool that reads skills or speaks MCP works too.'],
      ['Who made it?', 'It began as Liquid Glass by bilalgursen, and grew from there. The behaviour under the glass is UI SDK.'],
    ] as [string, string][],
  },
  closing: { title: 'Ready?', slide: 'Slide to start', opening: 'Opening' },
  footer: { line: 'Open source, MIT licensed.', credit: 'Built on Liquid Glass by' },
}

export type LandingCopy = typeof en

/** (One language. The other key goes with the site's own list of languages.) */
export const LANDING: Record<Locale, LandingCopy> = { en, tr: en }
