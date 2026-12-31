module.exports = [
  // B1 theme-switcher: a part of the page (`target`) is remembered under the page's own name
  ['glass-theme-switcher.tsx', "variant = 'glass', storageKey = 'theme', target, turn,", "variant = 'glass', target, storageKey = target && target !== 'html' ? `theme ${target}` : 'theme', turn,"],
  // B2 browser-tabs: two tabs of one name closed one after the other are said once
  ['glass-browser-tabs.tsx', 'say(labels.closed(item.label))', "say((last) => (last === labels.closed(item.label) ? `${last}\\u00a0` : labels.closed(item.label)))"],
]
