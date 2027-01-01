const D='dom-snapshot.ts'
module.exports=[
[D,"const SHAPES = ['x',","const SHAPES = ['stroke-dashoffset', 'x',"],
[D,"const LINES = ['stroke-width', 'stroke-dashoffset', ","const LINES = ['stroke-width', "],
// (a dash that is animated stays as it was written, as the opacity does)
[D,"(name !== 'opacity' || still)","(!/^opacity|dash/.test(name) || still)"],
]
const K='glass-virtual-keyboard.tsx',N='glass-notification-center.tsx'
module.exports.push(
[K,"el.getClientRects().length > 0 && !el.closest('[inert]') && (isField","el.getClientRects().length > 0 && (isField"],
[K,"const el = target?.current ?? last.current\n","// (What lies under a dialog is not written in, but for a field you have named.)\n    const el = target?.current ?? (last.current?.closest('[inert]') ? null : last.current)\n"],
[K,"    // (One in a dialog does not write behind it.)\n    if (before?.closest('[role=dialog]') === root.current?.closest('[role=dialog]')) note(before ?? null)\n","    note(before ?? null)\n"],
[N,"  const last = used ? items.reduce((at, item, i) => (shown.includes(item.id) ? i : at), -1) : -1\n","  const begin = used ? items.findIndex((item) => shown.includes(item.id)) : -1\n  const last = begin < 0 ? 0 : begin + items.filter((item) => shown.includes(item.id)).length\n"],
[N,"|| 1, last + 1) : Infinity","|| 1, last) : Infinity"],
)
