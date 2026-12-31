module.exports = [
// B/A: what a button says or shows is built anew as it changes; a finger that lies on it then has its target gone, and UI SDK takes the press for one beside the sheet.
['glass-layer.tsx', "/* What a button says changes letter by letter", "/* A press is the button's and never that of a letter or an icon in it: they are built anew as it changes, and a finger's press whose target is gone as it lifts counts as one beside the sheet, dialog or popover around it. */\n:is(button,a,[role=button]) :is([data-glass-in],span:has(>[data-glass-letter])),:is(button,a,[role=button]):is([data-glass-host],[data-glass-pick])>svg{pointer-events:none}\n/* What a button says changes letter by letter"],
]
