module.exports = [
  ['glass-alert.tsx', "${alone ? 'grow basis-40' : ''}", "${alone ? 'grow basis-40' : 'w-full'}"],
  ['glass-accordion.tsx', "'group/panel absolute start-0 top-0 w-max max-w-[min(25rem,100cqw-5rem)] rounded-[inherit] outline-none transition-[visibility] duration-[450ms]", "'group/panel absolute start-0 top-0 w-max max-w-[min(25rem,100cqw-5rem)] has-[>*>.w-full]:w-[min(25rem,100cqw-5rem)] rounded-[inherit] outline-none transition-[visibility] duration-[450ms]"],
  ['glass-message.tsx', 'className={`w-fit max-w-full px-3.5 py-2 ', 'className={`w-fit max-w-full has-[>div>.peer>.w-full]:w-80 px-3.5 py-2 '],
]
