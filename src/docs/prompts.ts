// A ready prompt for every component, for any coding agent. What is particular to a component is one
// sentence, its task below; everything else (the install command, how it is called, what it is not for)
// is read off its page in content.ts, so a prompt can never say something else than the docs.
// Not for the browser: it imports content.ts. A page gets its own prompt through site-data.ts, and
// scripts/ai-files.ts writes them all as files (/prompts/<component>.md).
import { needsOf, nothing, read } from '../../scripts/shown.ts'
import { SHADCN_VERSION, SITE_ORIGIN, installCommand, needsCommand } from '../site/config.ts'
import { AGENT_NAME } from './agents.ts'
import { CATALOG, REGISTRY, pageBySlug, type DocPage } from './content.ts'
import { langOf } from './lang.ts'
import { SCREENS } from './screens.ts'

/** What a person would ask for, with everything in it that an agent would otherwise have to guess. */
const TASKS: Record<string, string> = {
  // Buttons and tools
  button: 'Add a "Get started" glass button to the hero of my home page that links to my sign-up page.',
  'action-button': 'Add a Deploy button that shows "Deploying" while my deploy function runs and "Deployed" with a check once it is done.',
  'sign-in-buttons': 'Build a sign-in card with email, passkey and work account, where the pressed one shows a spinner and an error appears under the buttons.',
  'slide-to-confirm': 'Put a "Slide to pay" control at the end of my checkout that runs my payment, and lets people try again if it fails.',
  'hold-button': 'Make people hold the delete button for a second before the project is deleted.',
  'button-group': 'Put Reply, Archive and Delete for the open message into one group of glass icon buttons, each with a name for screen readers.',
  toggle: 'Add a Mute button to my call screen that stays pressed while the microphone is off.',
  'like-button': 'Let people like a post and see how many others did, and undo it if saving fails.',
  'follow-button': 'Add a follow button to each person in my list, and undo it if the request fails.',
  'toggle-group': 'Add bold, italic and underline toggles over my text field, where any of them can be on together.',
  'split-button': 'Turn my Send button into one with a list behind a chevron: Send later and Send quietly.',
  'copy-button': 'Add a button that copies the invite link and says so on itself, or says that it could not.',
  'download-button': 'Add a download button to the report page that shows the progress and lets people stop it.',
  'floating-action-button': 'Add a floating plus button to the corner of my notes screen that opens into New note, Photo and Voice memo.',
  'radial-menu': 'Put a round button in the corner of the canvas whose tools come out in an arc around it, so that one can also press, drag towards a tool and let go.',
  'back-to-top': 'Add a button that appears when someone scrolls down my article and takes them back to the top.',
  toolbar: 'Give my editor one toolbar with undo and redo, text styles, alignment and insert tools, that folds what does not fit into a menu.',
  'action-bar': 'When rows of my list are ticked, show a bar at the foot of the window with how many, and Move, Export and Delete.',
  // Finding one's way
  navbar: 'Build the top bar of my site: my logo, links to my pages with the current one marked, and a Sign in button; on a phone the links go into a menu.',
  'page-header': 'Give the page of a trip a header with a way back, a large title and a Book button, that turns into a slim glass bar when I scroll.',
  footer: 'Give my site a footer with its name, three groups of links, the legal links and a language picker, that folds on a phone.',
  'navigation-menu': 'Give my site a menu where Products and Resources open panels of links with an icon and a line of text each, and Pricing is a plain link.',
  'app-switcher': 'Put a button with nine dots in the bar that opens a grid of our apps, each with its icon, and mark the one the visitor is in.',
  'workspace-switcher': 'Put a switch at the top of the app that shows the workspace the user is in, lists the others with their logos, and lets them create a new one.',
  sidebar: 'Build the sidebar of my app from my routes, in groups, with the current page marked; it folds to icons and is a sheet on a phone.',
  'user-menu': 'Put my users\' picture at the end of the top bar, with settings, billing and sign out behind it.',
  'tab-bar': 'Add a floating tab bar with Home, Search, Library and Profile to the phone layout of my app.',
  dock: 'Add a dock with our five main tools at the foot of the window; show which are open and how many messages wait.',
  tabs: 'Add Day, Week and Month tabs that switch the range of my chart.',
  'browser-tabs': 'Add a bar of tabs for the open documents: they can be closed, dragged into another order and added to, and one that is not saved is asked about first.',
  breadcrumb: 'Show where the open folder is: a link for each folder above it and its own name last, with my router\'s links.',
  'table-of-contents': 'Add a table of contents beside my articles that follows the heading being read.',
  'scroll-progress': 'Show at the top of my blog post how far the reader has come, counting the article alone and not the comments under it.',
  pagination: 'Page my list of orders, 20 on a page, with real links so that a page can be shared.',
  stepper: 'Split my checkout into Address, Delivery and Payment, where Next checks the step before it goes on.',
  command: 'Add a command palette under ⌘K with going to each page, creating a project and switching the theme.',
  search: 'Add one search field that looks in my projects, files and people at once, each from its own request.',
  // Forms and fields
  form: 'Build my sign-up form with name, email and password, where an email that is taken is said under its field.',
  field: 'Give every control on my settings page a label, a hint and an error message that are tied to it.',
  input: 'Add an email field to my newsletter section that can be cleared and says when the address is not valid.',
  'input-group': 'Show the API key in a field with buttons in it to copy it and to make a new one.',
  textarea: 'Add a message field to my contact form that starts at three lines and grows as people write.',
  'code-editor': 'Let people change their theme as JSON in the settings, with a preview, and show which line is wrong.',
  'number-input': 'Add a guests field to my booking form, from 1 to 8, with minus and plus.',
  'password-input': 'Add a new-password field to my sign-up form that can be shown, with a strength meter and my rules.',
  'phone-input': 'Add a phone number field that starts at the visitor\'s country and gives me the number in international form.',
  'address-input': 'Add a shipping address to my checkout, with suggestions from our address API as the street is typed.',
  'masked-input': 'Add a field for a number plate that writes the dashes by itself and does not send one that is not whole.',
  'card-input': 'Add a card field to my checkout that takes only Visa and Mastercard, and hands the card to my payment provider.',
  'otp-input': 'Build the step where people type the 6-digit code from their email, sent as soon as it is whole.',
  'number-keypad': 'Add a screen that asks for an amount with large number keys and a Send button.',
  'virtual-keyboard': 'Add an on-screen keyboard to the check-in page, with an @ key, that writes in the field that has the focus.',
  calculator: 'Put a calculator in a popover beside the price field, and write its result into the field.',
  'shortcut-recorder': 'Add a settings page where people record their own shortcut for search, and refuse one that another action has.',
  'tags-input': 'Add a tags field to my post editor, up to five, with the tags I already use as suggestions.',
  'editable-text': 'Make the title of my project editable where it stands, saved on Enter and put back on Escape.',
  'rich-text-editor': 'Add an editor for posts with headings, lists, quotes and links, and show the saved text on the post\'s page.',
  'file-upload': 'Add a place to drop receipts, PDF or images up to 10 MB, that uploads each one and shows how far it is.',
  'barcode-scanner': 'Let the people at the door scan the guests\' tickets one after the other, and count who has come.',
  'image-cropper': 'Let people crop their profile picture to a square before it is uploaded.',
  'signature-pad': 'Add a signature to the end of my delivery form, required, and sent with it as a picture.',
  'drawing-canvas': 'Let people mark the damage on a photo of their car, and send the marks with the claim form.',
  // Choosing
  switch: 'Add a switch for email notifications to my settings that saves at once and goes back if saving fails.',
  'theme-switcher': 'Give the site a dark look, and let visitors choose between light, dark and what their system has, with a small button in the bar at the top. It must not flash white on loading.',
  checkbox: 'Add an "I accept the terms" checkbox to my form, without which it cannot be sent.',
  'radio-group': 'Ask for the delivery in my checkout: Standard, Express or Pick-up, one of them, with a line about each.',
  'choice-card': 'Show my three plans as cards to choose from, each with its price and what is in it.',
  select: 'Add a currency select to my settings with my list of currencies.',
  'native-select': 'Add a country select to my address form that opens the phone\'s own list and works before scripts load.',
  combobox: 'Add a customer field that finds people by name from my API as I type.',
  'multi-select': 'Let people put several team members on a task, from a list they can search.',
  'country-picker': 'Add a country field to my address form, with Georgia and Turkey first and the rest below.',
  listbox: 'Show my folders as a list that stays in view, where the chosen one decides which notes are shown.',
  'transfer-list': 'Let an admin move people from everybody in the company into a project team, with a search over both lists.',
  cascader: 'In the form for a new product, let the seller choose its category, three levels deep, with a search over all of them.',
  'wheel-picker': 'Add a cooking timer to my kitchen page: a wheel for the hours and one for the minutes, in steps of 5.',
  'tree-view': 'Show the files of the project as a tree with folders that open, where a file can be chosen and renamed.',
  slider: 'Add a volume slider from 0 to 100 to my player.',
  knob: 'Add knobs for gain, bass and treble to my audio settings, side by side.',
  joystick: 'Let people move the camera with a joystick that springs back when they let go.',
  'xy-pad': 'Let people set the balance and the fade of the sound in one move on an XY pad.',
  'color-picker': 'Let people choose a colour for a label, from my swatches or any other, and keep it as hex.',
  'gradient-picker': 'Let people make the background of their page with a gradient picker.',
  'seat-picker': 'Let people pick up to four seats for a show, with prices by tier.',
  'font-picker': 'Add a font picker for the headings of my editor, with the fonts of my own server.',
  rating: 'Ask for a rating of one to five stars after an order, and show the average beside the product\'s name.',
  poll: 'Ask the team where the summer party shall be, and show the shares once somebody has voted.',
  'emoji-picker': 'Let people react to a post with an emoji, and show the reactions with their counts.',
  'icon-picker': 'Let people choose an icon for each of my folders, from the icon set that my app uses.',
  // Dates and times
  calendar: 'Show a month where people choose the day of their visit, with the days we are closed turned off.',
  'date-picker': 'Add a due date to my task form that can be typed or picked, and cannot be in the past.',
  'date-range-picker': 'Add the dates of a stay to my booking form, arrival and departure, two nights at least.',
  'month-picker': 'Let people choose the month of the invoice on my billing page, from March 2025 to this month.',
  'booking-slots': 'Let visitors of my clinic\'s site book a visit: show the free times of the next four weeks and send the one they press.',
  'time-picker': 'Add a pick-up time to my order form, every half hour from 09:00 to 18:00.',
  'time-zone-picker': 'Add a time zone field to my settings page that starts at the visitor\'s own time zone.',
  'date-reel': 'Add wheels for a day and a time to my "Send later" sheet, in steps of 5 minutes, never in the past.',
  'duration-picker': 'Let people set how long their workout rest is, between 30 seconds and 5 minutes, in steps of 5 seconds.',
  'event-calendar': 'Show my bookings on a week, where they can be moved and made longer by hand and the change is saved.',
  // What opens
  'dropdown-menu': 'Put Rename, Duplicate and Delete behind the three dots of my project card.',
  menu: 'Add a View menu with columns that can be shown or hidden, one of three densities, and an Export submenu.',
  'language-switcher': 'Put a language switcher in my footer that links to the English, German and Georgian version of the page.',
  'context-menu': 'Add a right-click menu to the files in my list: Open, Rename, Move and Delete, which are also in a visible menu.',
  menubar: 'Add a menu bar to my editor with File, Edit and View, their commands and their shortcuts.',
  popover: 'Let a Remind me button open into a small surface with three times to choose from and a field for another.',
  'dynamic-island': 'Show the running timer and the current song in a Dynamic Island at the top of the app, and let each open into its controls.',
  'control-center': 'Build the quick settings of the app as a Control Center: Wi-Fi and Bluetooth toggles, brightness and volume sliders, and a Focus switch.',
  tooltip: 'Give every icon button in my app a tooltip with its name, and its shortcut where it has one.',
  'hover-card': 'Show a person\'s picture, role and team when the pointer rests on their name in my list.',
  hotspot: 'Put three points on the photo of the boat, and show what each part is when I press one.',
  popconfirm: 'Ask before a row of my table is deleted, right at its Delete button, and wait until it is gone.',
  dialog: 'Add a dialog to rename a project, with one field, Cancel and Rename, that closes once it is saved.',
  sheet: 'Put the filters of my shop into a sheet that comes from the side, and from below on a phone.',
  'share-sheet': 'Add a share button to the article page that opens a sheet with people, apps and Copy link.',
  'floating-window': 'Keep my notes in a small window over the page that can be moved, resized and folded away.',
  lightbox: 'Let the pictures of my gallery open large, one after another, with their captions.',
  'quick-look': 'Show the files that came with a message in a grid, and let people look at each one without downloading it.',
  'lock-screen': 'Put the page away behind the time when I press Lock, and let me slide it open again with a four digit code.',
  tour: 'Show new people round my dashboard in four steps, once, with a way to skip it and to see it again.',
  // News and waiting
  toast: 'Show a toast when a note is archived, with Undo, and one when saving fails.',
  confetti: 'Throw confetti out of the ring when the savings goal is reached.',
  'notification-center': 'Keep what our toasts say in a Notification Center: a bell in the header with the count of unread ones, grouped by where they come from.',
  alert: 'Show on the billing page that the last payment failed, with a button to update the card.',
  banner: 'Announce my new release across the top of the site, with a link, and keep it closed for whoever closes it.',
  'cookie-consent': 'Ask my visitors once about statistics and maps, remember the answer, and load the map only for those who said yes.',
  'empty-state': 'When there are no projects yet, say so in the empty list, with a button to create the first one.',
  'result-page': 'After checkout show a page that waits for the bank and then says that the trip is booked, with the booking number to copy and a button to my trips.',
  'onboarding-checklist': 'Greet new people on my dashboard with a list of four first steps: make an account, choose a home station, invite friends, plan a trip. Show how many are done, open the next one by itself, and let them put the list away.',
  progress: 'Show how far my export has come, and that it is running while the length is not known yet.',
  'progress-circle': 'Show today\'s steps against the goal as a ring, with the number in its middle.',
  battery: 'Show the battery of each of my four sensors at the end of its row, with a bolt on the one that is charging.',
  'storage-meter': 'Show how much of the 15 GB of an account is taken by mail, photos and files, and how much is free.',
  'top-loading-bar': 'Show a loading line at the top of the page whenever my router goes from one page to the next.',
  spinner: 'Show a small spinner beside "Searching" while my search runs, but not when it is done in an instant.',
  skeleton: 'Stand in for my product cards while they load, in their shape, so that nothing jumps.',
  'status-dot': 'Show whether each of my services is running, slow or down, with a word beside the dot.',
  badge: 'Mark the new feature on my pricing card with a "New" badge.',
  // Lists and figures
  table: 'Show my invoices in a table with number, date, customer and amount, that reads well on a phone.',
  'data-table': 'Build the orders page: a table that sorts, searches, picks rows and pages through my data.',
  'tree-table': 'Show our budget as a table where I can open each department and see what its total is made of.',
  filters: 'Let people narrow the orders by status, amount and date, and keep the conditions in the address.',
  item: 'Show my messages as a list of rows with sender, first line and time, where a row can be archived or deleted.',
  'virtual-list': 'Show our 40,000 customers in one list that scrolls smoothly, and load the next ones as I get to the end.',
  'description-list': 'Show the details of an order: number, customer, address, delivery and total, with the number easy to copy.',
  timeline: 'Show where a parcel is: ordered, packed, on its way and delivered, each with its time.',
  'activity-feed': 'Show my team what happened in the project, newest first, without moving what they are reading.',
  'comment-thread': 'Add comments with replies and likes under my article, saved through our API.',
  'sortable-list': 'Let people put their tasks in order by hand, with a finger and with the keyboard, and save the order.',
  kanban: 'Build a board of my tasks with To do, Doing and Done, where moving a card saves its new state.',
  chart: 'Plot the visits of the last 30 days as a line, with last month behind it.',
  'sankey-chart': 'Show how a month\'s income splits into rent, food and savings as a sankey chart.',
  'flow-diagram': 'Draw how an order goes from the click to the parcel, with the question whether it is in stock, as a flow diagram.',
  'org-chart': 'Show our company as an org chart, with the teams folded in at first and a photo for each person.',
  'gantt-chart': 'Make a plan of our launch as a Gantt chart: tasks with their days, what waits for what, and let me move them.',
  'word-cloud': 'Show the words our guests use most in their reviews as a word cloud, with food in orange.',
  treemap: 'Show where the money of a month went as tiles, in groups for house, food, travel and rest, each with a colour.',
  'scatter-plot': 'Show whether houses cost less the farther they are from the centre, a point each, with a colour and a shape for each part of town.',
  'radar-chart': 'Show what guests say of two houses, out of ten for quiet, kitchen, beds and garden, as a radar chart.',
  'funnel-chart': 'Show how many visitors open the page, pick dates and book, as a funnel chart.',
  'candlestick-chart': 'Show the price of coffee by day as candles, with its mean over the last eight days as a line.',
  heatmap: 'Show how many guests come in each hour of the week as a heatmap, with the closed hours left empty.',
  stat: 'Show revenue, orders and refunds of this month at the top of my dashboard, each against last month.',
  leaderboard: 'Show this week\'s top five players with a podium, and my own place under them.',
  gauge: 'Show the server\'s load on a gauge that turns orange above 60 and red above 85.',
  'number-ticker': 'Count down to the opening day on my launch page.',
  stopwatch: 'Add a stopwatch to my running page that keeps the laps and saves them when I stop.',
  'world-clock': 'Show on our contact page what time it is in our three offices and whether that is today or tomorrow there.',
  'analog-clock': 'Put a clock with a second hand on our welcome screen, and under it two small ones for Tokyo and New York.',
  'flip-clock': 'Make a full-width clock with seconds for the screen in our lobby, over a photo.',
  // Content and layout
  card: 'Put a weather card over the photo on my home screen, with the city, the temperature and a line for today.',
  'weather-card': 'Show the weather at the destination of a trip: now, the next hours and three days, from the data our weather service sends.',
  testimonial: 'Put three quotes of customers in a row on the price page, each with name, picture and stars.',
  'product-card': 'Show the products of my shop as cards with a picture, a price and a button that adds them to the cart.',
  'shopping-cart': 'Show the cart of my shop, where people change how many they want, take things out and check out.',
  coupon: 'Show a discount code that people can copy or apply to their order, with its last day.',
  receipt: 'Show the receipt of an order that is paid: its things, the sums, how it was paid and a code to open it again.',
  ticket: 'Show a ticket on a phone: what it is for, when and which seat, and the code that is scanned at the door.',
  'pricing-table': 'Show the plans of an app side by side: a price by the month or the year, what is in each, and a button to take one.',
  'flip-card': 'Show the word of the day on a card that turns over to its meaning.',
  'tilt-card': 'Show a concert ticket on a card that leans under the pointer, with its title floating above it.',
  'spotlight-card': 'Show four features side by side, with one soft light that follows the pointer across the cards.',
  'bento-grid': 'Show what our product can do as a board of tiles, with the main feature twice as large as the rest.',
  'masonry-grid': 'Show our guests\' letters, short and long, in columns that close up without gaps.',
  'card-stack': 'Show today\'s tips as a pile of cards that people flick through.',
  avatar: 'Show the signed-in person\'s picture in the header, with their initials until it is there.',
  'avatar-group': 'Show who is in each project: four faces and a number for the rest.',
  chip: 'Add filter chips over my list, Unread, Starred and With files, that can be on together.',
  kbd: 'List the keyboard shortcuts of my app, with the right keys for a Mac and for Windows.',
  separator: 'Part "Sign in with email" from "Continue with Google" with a line that says "or".',
  typography: 'Style the Markdown of my blog posts: headings, lists, quotes, code and pictures.',
  'code-block': 'Show the code in my docs with colours, line numbers and a copy button, and install commands in tabs for npm and pnpm.',
  'json-viewer': 'Show the raw answer of our server on the order page so that support can open it, search it and copy a part.',
  'qr-code': 'Show a QR code for the invite link, with my logo in its middle, that can be saved for print.',
  map: 'Show our shops on a map beside a list of them, with one choice between the two, and tiles from our own server.',
  'pdf-viewer': 'Show the contract as a PDF beside the form, with a download in its bar.',
  marquee: 'Let the logos of my customers pass by under the hero of my landing page.',
  accordion: 'Add the frequently asked questions to my pricing page, opened one at a time.',
  collapsible: 'Hide the advanced settings of my form behind one row that opens.',
  'scroll-area': 'Give my list of notifications a box of its own that scrolls, with a fade where there is more.',
  'resizable-panels': 'Put my list of mails beside the open one, with a line between them that can be dragged and is remembered.',
  'aspect-ratio': 'Keep the place of the cover pictures on my cards while they load, all 16 by 9.',
  'compare-slider': 'Show the photo before and after the edit, with a line to drag between the two.',
  'viewer-360': 'Show the shoe from every side, turned by hand, on its product page.',
  magnifier: 'Let people look closer at a photo of fabric without leaving the page.',
  sweep: 'Turn the whole page behind a band of colour when someone presses Open the app, and show the dashboard behind it.',
  // Media and conversation
  'video-player': 'Show my product film with its poster, captions, speed and full screen.',
  'story-viewer': 'Add stories to the top of my app, like on Instagram, with replies.',
  'audio-player': 'Play the episodes of my podcast, with cover, name and a bar one can drag.',
  playlist: 'Add an album player to my site: the songs in a list, and the one that is playing on top.',
  lyrics: 'Show the lyrics next to my music player, and light up the line that is being sung.',
  equalizer: 'Add an equalizer with presets to the sound settings.',
  'voice-input': 'Let people record a voice message in my chat, and send it or throw it away.',
  'call-controls': 'Put mute, camera and hang-up buttons over my video call.',
  'message-scroller': 'Build the scrolling part of my chat: it follows new messages at the end, and loads older ones at the top.',
  message: 'Show the conversation with my assistant: my questions as bubbles, its answers as text that appears while it is written.',
  marker: 'Put the day between the messages of my chat, and a line where the unread ones begin.',
  attachment: 'Show the files and pictures somebody is about to send over the message field, each with its progress and a way to remove it.',
  'prompt-input': 'Build the message box of my assistant, with files, a choice of models and a Stop button while it answers.',
  questionnaire: 'Ask new people three questions on their first day, one at a time, and hand me all the answers at the end.',
  trace: 'Show what my assistant did before it answered: its searches and tool calls, folded into one line once it is done.',
}

/** How the component is called, from its page: the first piece of code under Usage. */
const usageOf = (page: DocPage) => {
  const from = page.blocks.findIndex((b) => b.type === 'h' && b.text === 'Usage')
  return page.blocks.slice(from).find((b): b is { type: 'code'; code: string } => b.type === 'code' && typeof b.code === 'string' && langOf(b.title) === 'tsx')
}

const WORDS = {
  use: (name: string) => `Use ${name} from Liquid Glass UI. It is installed as real files: do not write a version of your own.`,
  read: (url: string, slug: string) => `Read its page first: ${url} (or \`get_component\` "${slug}" of the ${AGENT_NAME} MCP server).`,
  init: 'It needs React 19, Tailwind CSS 4.1 or newer and an `@/` alias. If the project has no `components.json`, run this first:',
  install: 'Install it, with what this code needs besides:',
  call: 'Call it like this. Names, texts and data are samples: write mine.',
  not: 'If I turn out to need one of these, use that instead and tell me:',
  rules: ['Never edit the files in `components/liquid-glass/`. Change the look with props and `className` only.', 'Import from the component\'s own file, as above.', 'Fit my project: its routes, data, language and the way its code is written.'],
  done: 'You are done when the project type-checks and builds, the control works with the keyboard alone, and it looks right in light and dark and on a screen 390 px wide. Then tell me in a few lines what you changed.',
} as const

/** The task alone: what the page's own prompt begins with, and what a landing page may show. */
export const taskFor = (slug: string) => {
  const task = TASKS[slug]
  if (!task) throw new Error(`[prompts] no task for ${slug}: write one in src/docs/prompts.ts`)
  return task
}

/** The whole prompt for a component, as plain Markdown. A harness that calls skills by name gets its `call` (agents.ts) and a space put before it. */
export function promptFor(slug: string): string {
  const page = pageBySlug(slug)
  const item = page?.blocks.find((b) => b.type === 'install')?.item
  const usage = page && usageOf(page)
  if (!page?.name || !item || !usage) throw new Error(`[prompts] ${slug} has no name, install command or Usage code`)
  const w = WORDS
  // One run brings the component and whatever else the code is made of; `--overwrite`, or the CLI stops to ask.
  const more = needsOf([usage.code], { items: [item], packages: [] })
  const commands = nothing(more) ? [installCommand(item)] : needsCommand({ items: [item, ...more.items], packages: more.packages })
  const avoid = page.blocks.flatMap((b) => (b.type === 'when' ? b.avoid : []))
  const steps = [
    w.read(`${SITE_ORIGIN}/docs/${slug}.md`, slug),
    `${w.init}\n\n   \`\`\`bash\n   npx shadcn@${SHADCN_VERSION} init -d\n   \`\`\``,
    `${w.install}\n\n   \`\`\`bash\n${commands.map((c) => `   ${c.includes(' add http') ? `${c} --overwrite` : c}`).join('\n')}\n   \`\`\``,
    `${w.call}\n\n   \`\`\`tsx\n${usage.code
      .split('\n')
      .map((line) => (line ? `   ${line}` : ''))
      .join('\n')}\n   \`\`\``,
  ]
  return [
    taskFor(slug),
    w.use(`\`${page.name}\``),
    steps.map((s, i) => `${i + 1}. ${s}`).join('\n\n'),
    ...(avoid.length ? [`${w.not}\n${avoid.map((a) => `- ${a}`).join('\n')}`] : []),
    w.rules.map((r) => `- ${r}`).join('\n'),
    w.done,
  ].join('\n\n')
}

// The screens name components, or a part of one: a name its file exports.
const KIT = REGISTRY.flatMap((i) => i.entries).map(read).join('\n')
for (const s of SCREENS) for (const name of s.use) if (!new RegExp(`^export (?:const|function) ${name}\\b|^export \\{[^}]*\\b${name}\\b`, 'm').test(KIT)) throw new Error(`[prompts] ${s.id}: ${name} is no component`)
// A component without a task, or a task without its component, stops the build.
for (const p of CATALOG) taskFor(p.slug)
for (const slug of Object.keys(TASKS)) if (!CATALOG.some((p) => p.slug === slug)) throw new Error(`[prompts] a task for ${slug}, which is no component`)
