s=open('/home/user/liquid-glass/.work/out/hunt/r56-6/patches.cjs').read()
F="glass-notification-center.tsx"
add="""  // B3 a row in use does not fold away as news comes in over it
  ['%s', "function Group({ group, leaves, starts }: { group: News; leaves: boolean; starts: boolean }) {", "function Group({ group, used, leaves, starts }: { group: News; used: boolean; leaves: boolean; starts: boolean }) {"],
  ['%s', "  const most = name ? Math.max(1, Math.floor(maxVisible) || 1) : Infinity\\n", "  // (While somebody is at them, what shows is not folded away under the hand by what comes in over it.)\\n  const [shown, setShown] = useState<readonly string[]>([])\\n  const last = used ? items.reduce((at, item, i) => (shown.includes(item.id) ? i : at), -1) : -1\\n  const most = name ? Math.max(1, Math.floor(maxVisible) || 1, last + 1) : Infinity\\n  const now = items.slice(0, most).map(idOf)\\n  if (now.join('\\\\n') !== shown.join('\\\\n')) setShown(now)\\n"],
  ['%s', "<Group key={", "<Group used={near || within} key={"],
]
"""%(F,F,F)
open('/home/user/liquid-glass/.work/out/hunt/r56-6/patches.cjs','w').write(s.rstrip().rstrip(']').rstrip()+"\n"+add)
