const C = 'src/docs/content.ts'
module.exports = [
  // Data Table: rows you filter yourself
  [C, `What is chosen stays chosen on other pages and under a filter.',
      },`, `What is chosen stays chosen on other pages and under a filter.',
      },
      {
        type: 'p',
        text: 'Where you filter \`data\` yourself, with Tabs or a range of days outside the table, keep \`page\` and set it to 1 along with your filter: the table goes back to page 1 only for its own order and its own filter, and otherwise stays on its page, or on the last one there is. A chosen row that is not in \`data\` any more is not counted, and \`selectionActions\` does not get it. Its id stays in \`selected\` until the next change of the selection, so the row is chosen again if it comes back before that; set \`selected\` to \`[]\` with your filter if it should not be. With \`manual\` the table cannot know the other pages, so every chosen id is counted and handed over.',
      },`],
  [C, `description: 'The page that shows. A new order or filter goes back to 1.' },`, `description: 'The page that shows. A new order or filter of the table goes back to 1; rows you filter yourself do not.' },`],
  // Filters
  [C, `A list passes when one of its values does.' },`, `With \`options\` it may be a list, which passes when one of its values does.' },`],
  [C, `options a list of their values, \`between\` its two ends,`, `options a list of their values, yes or no \`true\` or \`false\`, \`between\` its two ends,`],
  // Description List
  [C, `\`columns\` is the most there are: three from 720 px of room, two from 480, one under that. It goes by the width of the place, not of the window,`, `\`columns\` is the most there are: three from 720 px of room, two from 480, one under that. The room is what is left inside the panel, 32 px less than its width. It goes by the width of the place, not of the window,`],
  [C, `'Each copy button is named with its value: "Copy Booking".',`, `'Each copy button is named after what it copies: "Copy Booking".',`],
  // Chart
  [C, `and is named by the page\\'s language: days, months or years, as many as fit. The scale stands`, `and is named by the page\\'s language: days, months or years, as many as fit. A time with seconds or a zone, as a server sends it (\`2026-10-16T08:00:00Z\`), is taken for a name: hand it over as a Date, \`x={(row) => new Date(row.at)}\`. The scale stands`],
  [C, `from \`x(index)\`, \`y(value)\`, \`left\`, \`right\`, \`top\` and \`bottom\`, in px.' },`, `from \`x(index)\`, \`y(value)\`, \`left\`, \`right\`, \`top\` and \`bottom\`, in px. With \`horizontal\`, \`x\` runs down and \`y\` across.' },`],
  // Number Ticker
  [C, `description: 'Runs once, when the drums stand still or the time has come.' },`, `description: 'Runs once, when the drums stand still or the time has come. A new \`until\` runs it again when its own time comes.' },`],
  // Avatar Group
  [C, `description: 'How many there are in all, where you hand over only the first few.' },`, `description: 'How many there are in all, where you hand over only the first few. Over 99 that are not shown, the number is \`99+\`.' },`],
  // Chip
  [C, `make it a button that stays down, \`onRemove\` gives it a button that takes it away, and with none of them it only marks.`, `make it a button that stays down, \`onClick\` alone a plain button, \`onRemove\` gives it a button that takes it away, and with none of them it only marks.`],
  // Card
  [C, `description: '\`liquid\` only: how much the backdrop is frosted, in px like CSS \`blur()\`. \`0\` shows it sharp.' },
          { name: 'live', type: 'boolean', default: 'false', description: 'Repaint the backdrop every frame, for content that moves behind the card.' },`, `description: '\`liquid\` only: how much the backdrop is frosted, in px like CSS \`blur()\`. \`0\` shows it sharp.' },
          { name: 'optics', type: 'GlassOptics', description: '\`liquid\` only: the fine-tuning of the glass, such as its bend and its rim.' },
          { name: 'live', type: 'boolean', default: 'false', description: 'Repaint the backdrop every frame, for content that moves behind the card.' },`],
  // Kanban
  [C, `default: "'3 of 2 cards'", description: 'What a screen reader says for a column\\'s count.' },`, `default: "'3 cards'", description: 'What a screen reader says for a column\\'s count. With a \`limit\`: \`3 of 2 cards\`.' },`],
]
