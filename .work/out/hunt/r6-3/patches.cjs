// Repairs, tried: PATCH=1 node lab.cjs main <script>. [file, from, to]
const T = "inline-flex h-12 shrink-0", P = "[&_svg]:shrink-0 ${className}`}"
module.exports = [
  // 1. a height and a room of yours on the triggers of Popover, Menu, Dropdown Menu
  ['glass-popover.tsx', 'className={`inline-flex h-12 shrink-0', "className={`inline-flex ${ownHeight(className) ? '' : 'h-12'} ${/(^|\\s)!?(px|ps|pe|p)-/.test(className) ? '' : 'px-5'} shrink-0"],
  ['glass-popover.tsx', 'bg-white/60 px-5 text-[15px]', 'bg-white/60 text-[15px]'],
  ['glass-popover.tsx', 'ownWidth, useGoesAlong', 'ownHeight, ownWidth, useGoesAlong'],
  ['glass-menu.tsx', 'className={`inline-flex h-12 shrink-0', "className={`inline-flex ${ownHeight(className) ? '' : 'h-12'} ${/(^|\\s)!?(px|ps|pe|p)-/.test(className) ? '' : 'px-5'} shrink-0"],
  ['glass-menu.tsx', 'bg-white/60 px-5 text-[15px]', 'bg-white/60 text-[15px]'],
  ['glass-menu.tsx', 'cutWords, OPENED_ROOM, useGoesAlong', 'cutWords, OPENED_ROOM, ownHeight, useGoesAlong'],
  ['glass-dropdown-menu.tsx', 'className={`inline-flex h-10 shrink-0', "className={`inline-flex ${ownHeight(className) ? '' : 'h-10'} ${/(^|\\s)!?(px|ps|pe|p)-/.test(className) ? '' : 'px-5'} shrink-0"],
  ['glass-dropdown-menu.tsx', 'bg-white/60 px-5 text-sm', 'bg-white/60 text-sm'],
  ['glass-dropdown-menu.tsx', 'cutWords, noWider, OPENED_ROOM, useGoesAlong', 'cutWords, noWider, OPENED_ROOM, ownHeight, useGoesAlong'],
  // 2. Data Table: the field takes a line of its own where the controls leave it less than 10rem
  ['glass-data-table.tsx', 'col-span-full row-start-1 mb-3 flex items-center gap-2', 'col-span-full row-start-1 mb-3 flex flex-wrap items-center gap-2'],
  ['glass-data-table.tsx', 'me-auto min-w-0 flex-1', 'me-auto min-w-0 flex-[1_1_10rem]'],
  // 3. Sidebar: a button that is a place (`current` given) puts the sheet away, as a link does
  ['glass-sidebar.tsx', 'export function GlassSidebarMenuButton({ current = false,', 'export function GlassSidebarMenuButton({ current: at,'],
  ['glass-sidebar.tsx', '  const goes = rest.href !== undefined || !!rest.asChild\n', '  const current = at ?? false\n  const goes = rest.href !== undefined || !!rest.asChild\n'],
  ['glass-sidebar.tsx', 'if (goes && sheet && !event.metaKey', 'if ((goes || (at !== undefined && !folds)) && sheet && !event.metaKey'],
  // 4. Stepper: the room of the upright one's panels, also across
  ['glass-stepper.tsx', 'outline-none transition-opacity duration-150 starting:opacity-0 ${className}', "outline-none transition-opacity duration-150 starting:opacity-0 ${/(^|\\s)!?(pt|py|p)-/.test(className) ? '' : 'pt-6'} ${className}"],
  // 6. a menu's item that answers with a Promise closes the menu at once, as the props table says
  ['glass-menu.tsx', "export function GlassMenuItem({ children, asChild = false, shortcut, className = '', ...rest }", "export function GlassMenuItem({ children, asChild = false, shortcut, className = '', onSelect, ...rest }"],
  ['glass-menu.tsx', '<MenuItem render={own} aria-key', '<MenuItem render={own} onSelect={onSelect && ((event) => void onSelect(event))} aria-key'],
  ['glass-dropdown-menu.tsx', "export function GlassDropdownMenuItem({ children, className = '', ...rest }", "export function GlassDropdownMenuItem({ children, className = '', onSelect, ...rest }"],
  ['glass-dropdown-menu.tsx', '    <MenuItem\n', '    <MenuItem\n      onSelect={onSelect && ((event) => void onSelect(event))}\n'],
  // 5. Tab Bar: no warning
  ['glass-tab-bar.tsx', 'defaultValue={defaultValue ?? items[0]?.value}', 'defaultValue={value === undefined ? (defaultValue ?? items[0]?.value) : undefined}'],
]
