module.exports = [...require('./patches.cjs'),
  // B. the steps of a track that has slid on: the track itself is elsewhere, its steps lie under the glass
  ['liquid-glass/engine.ts', "else if (beneath(what, host) && meets(what.getBoundingClientRect(), host.getBoundingClientRect())) v.dirty = true", "else if (beneath(what, host) && [what, ...what.children].some((el) => meets(el.getBoundingClientRect(), host.getBoundingClientRect()))) v.dirty = true"],
]
