B='/home/user/liquid-glass/.work/out/hunt/r2-5/tree/src/components/liquid-glass/'
def r(f,a,b):
    s=open(B+f).read(); assert s.count(a)==1,(f,a,s.count(a)); open(B+f,'w').write(s.replace(a,b))
r('glass-event-calendar.tsx',"    stop()\n    h.by = null\n    back ||=","    stop()\n    if (h.by === 'pointer' && !it.fresh) h.led = true\n    h.by = null\n    back ||=")
s=open(B+'glass-time-picker.tsx').read()
i=s.index('/** The row a typed number means'); j=s.index('/** One part of the time')
b=s[i:j]
b=b.replace("    for (const digits of [before + event.key, event.key]) {","    // (The colon may be left out, as in the field.)\n    if (!/\\d/.test(event.key)) return event.preventDefault()\n    const bare = (text: string) => text.replace(/\\D/g, '')\n    for (const digits of [before + event.key, event.key]) {").replace("text === digits || text === `0${digits}`","bare(text) === digits || bare(text) === `0${digits}`").replace("text.startsWith(digits) || text.startsWith(`0${digits}`)","bare(text).startsWith(digits) || bare(text).startsWith(`0${digits}`)")
open(B+'glass-time-picker.tsx','w').write(s[:i]+b+s[j:])
r('glass-kanban.tsx',"'gap-3'} ${listClassName}`}","'gap-3'} ${/(^|\\s)!?(p|py|pb)-/.test(listClassName) ? '' : 'pb-4'} ${listClassName}`}")
f='glass-date-range-picker.tsx'
r(f,"        type(end, next)\n","        type(end, next)\n        const on = document.activeElement\n        if (end === 0 && next && next >= '1000' && details.reason === 'input-change' && on && on === [...(root.current?.querySelectorAll('[data-date-end=\"0\"] input:not([type=hidden])') ?? [])].at(-1)) root.current?.querySelector<HTMLElement>('[data-date-end=\"1\"] input:not([type=hidden])')?.focus({ preventScroll: true })\n")
r(f,"      id={`${id}-${end}`}\n","      id={`${id}-${end}`}\n      data-date-end={end}\n")
r(f,"    setOpen(next)\n  }","    setOpen(next)\n    const begun = typed[0] ?? typed[1]\n    if (next && !value && begun) picker.setMonth(monthToOpen(begun, shows, min, max) as never)\n  }")
r('glass-date-picker.tsx',"      onKeyDown={(event: KeyboardEvent<HTMLDivElement>) => {\n","      onBlur={() => value && value < '0100' && change(`20${value.slice(2)}`, { reason: 'input-change' })}\n      onKeyDown={(event: KeyboardEvent<HTMLDivElement>) => {\n")
