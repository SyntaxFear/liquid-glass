from ed import ed
ed('glass-attachment.tsx',
(r"""strokeWidth={2.75} className="size-2.5" />""",r"""strokeWidth={2.75} className="size-2.5!" />"""),
(r"import { FOCUS, Glyph, PRESS, TONE }",r"import { FOCUS, Glyph, PLATE, PRESS, TONE }"),
(r"/** A ring that is full",r"""/** A row on the page is a plate, as the message beside it is. On glass, where a plate would be a second pane, it is a soft fill. */
const ON_PAGE = `${PLATE} in-data-[glass-tone]:bg-current/10! in-data-[glass-tone]:shadow-none! in-data-[glass-tone]:ring-0!`
const ON_PAGE_PRESSED = 'transition-[background-color,scale,filter]! hover:brightness-95 dark:hover:brightness-110 in-data-[glass-tone]:hover:bg-current/15! in-data-[glass-tone]:hover:brightness-100!'
/** A ring that is full"""),
(r"`bg-current/10 ${s.pad}`",r"`${ON_PAGE} ${s.pad}`"),
(r"tile ? '' : 'hover:bg-current/15'",r"tile ? '' : ON_PAGE_PRESSED"),
)
ed('glass-message.tsx',
(r"""--glass-message-head:6px;margin-top:2px}
""",r"""--glass-message-head:6px;margin-top:2px}
:where([data-glass-message=them]+[data-glass-message=them]:not([data-glass-apart])){margin-top:4px}
"""),
(r"The corners are Messages': 20 px, and 6 between two of a run.",r"The corners are Messages': 20 px, and 6 between two of a run. (2 px are seen between two of them, whose lines lie outside: 4 of theirs.)"),
)
