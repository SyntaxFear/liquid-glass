module.exports = [
  // A: what opens from a bar that lets presses through (`pointer-events-none`, its button `pointer-events-auto`) is pressed.
  ['glass-layer.tsx', '@layer components{:where([data-glass-host]){position:relative;isolation:isolate}}', '@layer components{:where([data-glass-host]){position:relative;isolation:isolate}:where([popover]:is([data-slot$="-content"],[data-slot$="-backdrop"])){pointer-events:auto}}'],
  // B: a list or a paragraph of the kit's own keeps its place in an article (`prose` of Tailwind's typography; GlassProse for Storage Meter and Sign-in Buttons, which are no glass)
  ['glass-item.tsx', '<ul ref={rows} role="list" className={`flex min-w-0 flex-col text-start', '<ul ref={rows} role="list" className={`not-prose flex min-w-0 flex-col text-start'],
  ['glass-storage-meter.tsx', '<div className={`flex min-w-0 flex-col gap-2 ${ownWidth', '<div className={`not-prose flex min-w-0 flex-col gap-2 ${ownWidth'],
  ['glass-weather-card.tsx', 'className: `isolate flex min-w-[min(100%,11rem)]', 'className: `not-prose isolate flex min-w-[min(100%,11rem)]'],
  ['glass-onboarding-checklist.tsx', "className: `${ownWidth(className) ? '' : 'w-88'}", "className: `not-prose ${ownWidth(className) ? '' : 'w-88'}"],
  ['glass-sign-in-buttons.tsx', 'className={`flex min-w-0 flex-col ${fills(className)}', 'className={`not-prose flex min-w-0 flex-col ${fills(className)}'],
  // B: right to left, a size in Latin letters (Hebrew, Persian, Urdu: 46 GB) touches its name: a margin of the `bdi` goes by the direction of what is in it
  ['glass-storage-meter.tsx', '<span className="min-w-0 truncate">{label}</span>', '<span className="me-1.5 min-w-0 truncate">{label}</span>'],
  ['glass-storage-meter.tsx', '<bdi className={`ms-1.5 shrink-0', '<bdi className={`shrink-0'],
]
