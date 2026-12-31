module.exports = [
  // Cascader: where there is room for the last name alone, no half a letter of the way stands before it (the way goes to a line below, out of sight)
  ['glass-cascader.tsx', '<span id={made} className="flex min-w-0 flex-1 text-start whitespace-pre">', '<span id={made} className="flex h-lh min-w-0 flex-1 flex-wrap-reverse content-end overflow-hidden text-start whitespace-pre">'],
  ['glass-cascader.tsx', 'className="min-w-0 shrink-[9999] truncate opacity-60"', 'className="max-w-max min-w-0 grow basis-[2em] truncate opacity-60"'],
  ['glass-cascader.tsx', '<span className="min-w-0 truncate">{names.at(-1)}</span>', '<span className="max-w-full min-w-0 truncate">{names.at(-1)}</span>'],
]
