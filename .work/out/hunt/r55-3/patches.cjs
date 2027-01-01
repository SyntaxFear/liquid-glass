module.exports = [
  // navbar: on a dark page without WebGL2 the page one is on is marked in the dark theme's own grey, as in Tabs (glass-tabs.tsx:62)
  ['glass-navbar.tsx', 'bg-black/[0.075] in-data-[glass-tone=dark]:bg-black/[0.34]', 'bg-black/[0.075] dark:bg-black/[0.34] [[data-glass-tone=light]_&]:bg-black/[0.075] [[data-glass-tone=dark]_&]:bg-black/[0.34]'],
]
