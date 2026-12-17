module.exports = [
  // A: only the answers (buttons, links) wrap and grow; and a height of yours stays (the kit's own are h-10 and h-12)
  ['glass-dialog.tsx', "'flex-col-reverse *:h-auto *:whitespace-normal' : 'flex-wrap-reverse *:h-auto *:min-w-fit *:whitespace-normal *:grow *:basis-[calc(50%-5px)]'", "'flex-col-reverse [&>:is(a,button):is(.h-10,.h-12)]:h-auto [&>:is(a,button)]:whitespace-normal' : 'flex-wrap-reverse [&>:is(a,button):is(.h-10,.h-12)]:h-auto [&>:is(a,button)]:min-w-fit [&>:is(a,button)]:whitespace-normal *:grow *:basis-[calc(50%-5px)]'"],
  // A: only a toast that the kit lays out wraps
  ['glass-toast.tsx', '<div className="flex min-w-0 flex-[1_1_10rem] flex-col gap-0.5 py-0.5 wrap-anywhere">\n                  <GlassToastTitle />', '<div data-glass-toast-words="" className="flex min-w-0 flex-[1_1_10rem] flex-col gap-0.5 py-0.5 wrap-anywhere">\n                  <GlassToastTitle />'],
  ['glass-toast.tsx', '<div className="flex min-w-0 flex-[1_1_10rem] flex-col gap-0.5 py-0.5 wrap-anywhere">\n            <GlassToastTitle />', '<div data-glass-toast-words="" className="flex min-w-0 flex-[1_1_10rem] flex-col gap-0.5 py-0.5 wrap-anywhere">\n            <GlassToastTitle />'],
  ['glass-toast.tsx', 'className="flex h-full flex-wrap items-center gap-3', 'className="flex h-full has-[>[data-glass-toast-words]]:flex-wrap items-center gap-3'],
  // B: max-w-60
  ['glass-tabs.tsx', "import { hugs, SURFACE_INK }", "import { hugs, noWider, SURFACE_INK }"],
  ['glass-tabs.tsx', "`relative isolate inline-flex max-w-full ${OFF_AS_ONE}", "`relative isolate inline-flex ${noWider(className)} ${OFF_AS_ONE}"],
  // a dot on a name
  ['glass-tabs.tsx', "min-w-0 overflow-x-clip text-ellipsis", "-mx-2.5 min-w-0 overflow-x-clip px-2.5 text-ellipsis"],
  // A: Cancel and the action go down together, to the end of the toast
  ['glass-toast.tsx', '{item.cancel && <GlassToastClose action={item.cancel.onCancel}>{item.cancel.label}</GlassToastClose>}\n                <GlassToastAction />', '{item.cancel ? (\n                  <div className="ms-auto flex max-w-full flex-wrap items-center justify-end gap-3 group-has-data-glass-cut/toast:-mt-1">\n                    <GlassToastClose action={item.cancel.onCancel}>{item.cancel.label}</GlassToastClose>\n                    <GlassToastAction />\n                  </div>\n                ) : (\n                  <GlassToastAction />\n                )}'],
  // B: under the lens a cut name is cut too
  ['glass-lens.tsx', "  const walk = (el: Element) => {", "  const walk = (el: Element, room?: { left: number; right: number }) => {"],
  ['glass-lens.tsx', "    for (const n of el.childNodes) {\n      if (n instanceof Element) walk(n)", "    // (A name that is cut on the page is cut under the lens too.)\n    if (st.textOverflow === 'ellipsis') room = { left: r.left + parseFloat(st.paddingLeft), right: r.right - parseFloat(st.paddingRight) }\n    for (const n of el.childNodes) {\n      if (n instanceof Element) walk(n, room)"],
  ['glass-lens.tsx', "        for (const [ctx, color] of [", "        const own = text\n        for (const [ctx, color] of ["],
  ['glass-lens.tsx', "          const mt = ctx.measureText(text)", "          const rtl = st.direction === 'rtl'\n          const most = room ? (rtl ? m.right - room.left : room.right - m.left) : Infinity\n          let text = own\n          if (m.width > most + 1) {\n            const letters = [...own]\n            while (letters.length && ctx.measureText(letters.join('') + '…').width > most) letters.pop()\n            text = letters.join('') + '…'\n          }\n          const mt = ctx.measureText(text)"],
  ['glass-lens.tsx', "ctx.fillText(text, m.left - o.left,", "ctx.fillText(text, (rtl && text !== own ? m.right - mt.width : m.left) - o.left,"],
]
