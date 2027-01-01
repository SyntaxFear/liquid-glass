const N=['glass-notification-center.tsx'];const L='const last = begin < 0 ? 0 : begin + items.filter((item) => shown.includes(item.id)).length'
module.exports=[
// B1: what comes in between, too, folds nothing away
['glass-notification-center.tsx',"  const [shown, setShown] = useState<readonly string[]>([])\n","  const [shown, setShown] = useState<readonly string[]>([])\n  const [known, setKnown] = useState<readonly string[]>([])\n  const all = items.map(idOf)\n"],
['glass-notification-center.tsx',L,"const last = begin < 0 ? 0 : all.reduce((n, id, i) => (i < n && (i < begin || !known.includes(id)) ? n + 1 : n), all.filter((id) => shown.includes(id)).length)"],
['glass-notification-center.tsx',"  if (now.join('\\n') !== shown.join('\\n')) setShown(now)\n","  if (now.join('\\n') !== shown.join('\\n')) setShown(now)\n  if (all.join('\\n') !== known.join('\\n')) setKnown(all)\n"],
// B2: a dashed line that runs stays dashed under glass
['dom-snapshot.ts',"(!/^opacity|dash/.test(name) || still)","(!/^opacity|dash/.test(name) || still || (name === 'stroke-dasharray' && !original.getAnimations().some(({ effect }) => effect instanceof KeyframeEffect && effect.getKeyframes().some((key) => name in key || 'strokeDasharray' in key))))"],
]
