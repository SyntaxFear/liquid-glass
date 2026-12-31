module.exports = [
  // Activity Feed: what is new waits on the line of the day, and not over the heading that stands above the feed
  ['glass-activity-feed.tsx', 'className="sticky top-[calc(2.5rem+var(--glass-stays-top,0px))] z-10 -mb-6 flex h-0 justify-center"', "className={`sticky ${groupByDay ? 'top-[calc(1.125rem+var(--glass-stays-top,0px))]' : 'top-[calc(2.5rem+var(--glass-stays-top,0px))]'} z-10 -mb-6 flex h-0 justify-center`}"],
  ['glass-activity-feed.tsx', 'className="-mt-7 transition-opacity duration-150 starting:opacity-0"', "className={`${groupByDay ? '-mt-1.5' : '-mt-7'} transition-opacity duration-150 starting:opacity-0`}"],
  // Browser Tabs: closed by its cross while the focus is in its panel, the next tab has the focus and not the page
  ['glass-browser-tabs.tsx', '?.contains(document.activeElement) || (document.activeElement === shuts.current', "?.contains(document.activeElement) || (seen.current === item.value && !!document.activeElement?.closest('[role=tabpanel]') && document.activeElement.closest('[role=tabpanel]') === document.getElementById(list.current.querySelector('[role=tab][aria-selected=true]')?.getAttribute('aria-controls') ?? '')) || (document.activeElement === shuts.current"],
  // Gradient Picker: 135° whole on a phone
  ['glass-gradient-picker.tsx', 'gap-1! ps-3! pe-2! disabled','gap-1! ps-2.5! pe-1.5! disabled'],
]
