// Prompts for whole screens: the Prompts page and `build_screen` of the MCP server.
// Plain data and one function; content.ts reads it, so it imports nothing of content.ts. (prompts.ts
// checks that every component named here is one.)
import { SITE_ORIGIN } from '../site/config.ts'
import { AGENT_NAME } from './agents.ts'

export type Screen = {
  id: string
  title: string
  /** What is asked for, in a sentence. */
  ask: string
  /** What is on it, the important first. */
  parts: string[]
  /** The components it is likely made of, by the name they are imported by. */
  use: string[]
}

export const SCREENS: Screen[] = [
  {
    id: 'settings',
    title: 'A settings page',
    ask: 'Build the settings page of my app.',
    parts: [
      'Profile: picture, name and email, with one Save button that shows it is saving and that it has saved.',
      'Notifications: a switch for each kind, which saves at once.',
      'Appearance: light, dark or like the system.',
      'Delete account, last and apart, which asks before it does.',
    ],
    use: ['GlassPanel', 'GlassForm', 'GlassField', 'GlassInput', 'GlassAvatar', 'Switch', 'GlassTabs', 'GlassActionButton', 'GlassDialog', 'GlassToast'],
  },
  {
    id: 'dashboard',
    title: 'A dashboard',
    ask: 'Build the first screen of my dashboard.',
    parts: [
      'Four figures of this month, each against the last.',
      'One chart, with tabs for its range.',
      'The ten newest orders, each opening its own page.',
      'A sidebar with my pages, which is a sheet on a phone.',
    ],
    use: ['GlassSidebar', 'GlassStat', 'GlassChart', 'GlassTabs', 'GlassTable', 'GlassSkeleton', 'GlassEmptyState'],
  },
  {
    id: 'sign-in',
    title: 'Sign-in',
    ask: 'Build the sign-in and sign-up of my app.',
    parts: [
      'Email and password, with the message of an error under its field.',
      'For a new account, my rules for the password and how strong it is.',
      'Then a code of 6 digits from the email, which can be sent again after 30 seconds.',
      'Continue with Google, parted from the rest.',
    ],
    use: ['GlassPanel', 'GlassForm', 'GlassField', 'GlassInput', 'GlassPasswordInput', 'GlassOtpInput', 'GlassSeparator', 'GlassButton'],
  },
  {
    id: 'orders',
    title: 'A list of records',
    ask: 'Build the page with all my orders.',
    parts: [
      'A table that sorts, with 25 rows on a page.',
      'Filters for status, amount and date, kept in the address, so that a view can be shared.',
      'With rows chosen: export them, or mark them as sent.',
      'One order opens at the side, without leaving the list.',
    ],
    use: ['GlassDataTable', 'GlassFilters', 'GlassActionBar', 'GlassSheet', 'GlassDescriptionList', 'GlassStatusDot', 'GlassEmptyState'],
  },
  {
    id: 'checkout',
    title: 'A checkout',
    ask: 'Build the checkout of my shop.',
    parts: [
      'Three steps: address, delivery, payment. A step is checked before the next one opens.',
      'Delivery is chosen from cards with a price and a day.',
      'The total stays in view and follows every choice.',
      'Paying is a slide, and says when it failed and why.',
    ],
    use: ['GlassStepper', 'GlassForm', 'GlassField', 'GlassInput', 'GlassPhoneInput', 'GlassNativeSelect', 'GlassChoiceCard', 'GlassDescriptionList', 'GlassSlideToConfirm', 'GlassAlert'],
  },
  {
    id: 'assistant',
    title: 'A chat with an assistant',
    ask: 'Build the chat of my AI assistant.',
    parts: [
      'My questions as bubbles, its answers as plain text that appears while it is written.',
      'What it did before it answered, folded into one line.',
      'A message box with files, a choice of models, and Stop while it answers.',
      'The list follows the answer, and stays where I am when I scroll up.',
    ],
    use: ['GlassMessageScroller', 'GlassMessage', 'GlassProse', 'GlassCodeBlock', 'GlassTrace', 'GlassPromptInput', 'GlassAttachment', 'GlassMarker'],
  },
  {
    id: 'landing',
    title: 'A landing page',
    ask: 'Build the landing page of my product.',
    parts: [
      'A top bar with my logo, three links and one button.',
      'One sentence that says what it is, one button, and a picture of it behind the glass.',
      'Three things it does, each with a picture; no icons in circles.',
      'Prices, questions and a footer.',
    ],
    use: ['GlassNavbar', 'GlassButton', 'GlassImage', 'GlassChoiceCard', 'GlassAccordion', 'GlassMarquee'],
  },
  {
    id: 'replace',
    title: 'Glass for the controls you have',
    ask: 'Replace the controls on one of my pages with Liquid Glass ones. The page is: (its file or address).',
    parts: [
      'First list what is there and what takes its place, and show me the list before you change anything.',
      'What a control does, its names and its tests stay as they are.',
      'Panels and texts stay plain; not everything has to be glass.',
    ],
    use: [],
  },
  {
    id: 'review',
    title: 'A second look',
    ask: 'Look over how my app uses Liquid Glass UI, and tell me what to change. Change nothing yet.',
    parts: [
      'Files in `components/liquid-glass/` that are no longer as they were installed.',
      'Controls written by hand that the kit has.',
      'Glass on glass, two heights in one row, icons without a name, buttons closer than 8 px.',
      'What fails with the keyboard, in dark mode, or 390 px wide.',
    ],
    use: [],
  },
]

const WORDS = {
  kit: 'Use the components of Liquid Glass UI for the controls. They are installed as real files: do not write glass of your own.',
  parts: 'What matters:',
  read: `Before you write anything, read ${SITE_ORIGIN}/docs/layout.md (or \`get_guide\` "layout" of the ${AGENT_NAME} MCP server), and the page of each component you use: ${SITE_ORIGIN}/docs/<component>.md (or \`get_component\`). All of them are listed in ${SITE_ORIGIN}/llms.txt.`,
  likely: (names: string) => `Likely the right ones: ${names}. Take others where they fit better.`,
  rules: ['Install with the command on the page, `--overwrite` at its end, all in one run.', 'Never edit the files in `components/liquid-glass/`.', 'Glass is for the controls. Content rests on one quiet panel, and glass never lies on glass.', 'One height in a row of controls. 8 px or more between two glass buttons.', 'Use my data, routes and words. Where one is missing, ask me instead of inventing it.', 'Show what is seen while something loads, when there is nothing, and when it fails.'],
  done: 'You are done when the project type-checks and builds, everything can be reached and used with the keyboard, and it looks right in light and dark, and 390 px wide. Then tell me in a few lines what you did.',
} as const

const inWords = (names: string[]) => new Intl.ListFormat('en-GB').format(names.map((n) => `\`${n}\``))

/** The whole prompt. `ask` in place of the screen's own: what somebody has written. */
export function screenPrompt({ ask, parts, use }: Pick<Screen, 'ask' | 'parts' | 'use'>): string {
  const w = WORDS
  return [
    ask,
    ...(parts.length ? [`${w.parts}\n${parts.map((p) => `- ${p}`).join('\n')}`] : []),
    w.kit,
    ...(use.length ? [w.likely(inWords(use))] : []),
    w.read,
    w.rules.map((r) => `- ${r}`).join('\n'),
    w.done,
  ].join('\n\n')
}
