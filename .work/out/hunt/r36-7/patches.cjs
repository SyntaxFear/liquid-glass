module.exports = [
  // 1. user-menu: the heading over the accounts
  ['glass-menu.tsx', 'px-3.5 pt-2 pb-1 text-xs font-medium opacity-55', 'px-3.5 pt-2 pb-1 text-start text-xs font-medium opacity-55'],
  ['glass-select.tsx', 'className="px-3.5 pt-2 pb-1 text-xs font-medium opacity-55', 'className="px-3.5 pt-2 pb-1 text-start text-xs font-medium opacity-55'],
  // 2. code-editor: what a text area does not take from the page, the letters in colour do not take either
  ['glass-code-editor.tsx', "tracking-normal text-start'", "indent-0 tracking-normal [word-spacing:0] hyphens-manual normal-case text-start'"],
  // 3. json-viewer: a value is written as it is
  ['glass-json-viewer.tsx', 'wrap-anywhere whitespace-pre-wrap">', 'wrap-anywhere whitespace-pre-wrap normal-case">'],
  // 4. lyrics, json-viewer: `bare` in a GlassProse has the bullets of the prose
  ['glass-json-viewer.tsx', '`flex min-w-0 flex-col overflow-clip [:where(&)]:text-start', '`not-prose flex min-w-0 flex-col overflow-clip [:where(&)]:text-start'],
  ['glass-lyrics.tsx', '`flex min-w-0 flex-col ${noWider(className)}', '`not-prose flex min-w-0 flex-col ${noWider(className)}'],
  // 5. org-chart: a name stands beside its face, in a page of either way
  ['glass-org-chart.tsx', 'p-2.5 text-start select-none', 'p-2.5 text-left select-none rtl:text-right'],
  // 6. magnifier: in a place that is scaled the glass shows what is under it
  ['glass-magnifier.tsx', "const [boxX, boxY] = [box.left + root.clientLeft, box.top + root.clientTop]", "// (How much larger the page around it makes it.)\n      const by = box.width / (root.offsetWidth || 1) || 1\n      const [boxX, boxY] = [box.left + root.clientLeft * by, box.top + root.clientTop * by]"],
  ['glass-magnifier.tsx', "const origin = { left: boxX + seeX - reach / z, top: boxY + seeY - reach / z }", "const origin = { left: boxX + (seeX - reach / z) * by, top: boxY + (seeY - reach / z) * by }"],
  ['glass-magnifier.tsx', "back.scale(z, z)", "back.scale(z / by, z / by)"],
  ['glass-magnifier.tsx', "right: origin.left + (2 * reach) / z, bottom: origin.top + (2 * reach) / z }", "right: origin.left + ((2 * reach) / z) * by, bottom: origin.top + ((2 * reach) / z) * by }"],
  ['glass-magnifier.tsx', "const k = Math.max(size.w / w, size.h / h)", "const k = Math.max(size.w / w, size.h / h) * by"],
  ['glass-magnifier.tsx', "boxX - origin.left + (size.w - w * k) / 2, boxY - origin.top + (size.h - h * k) / 2", "boxX - origin.left + (size.w * by - w * k) / 2, boxY - origin.top + (size.h * by - h * k) / 2"],
  ['glass-magnifier.tsx', "screenX: boxX + x,", "screenX: boxX + x * by,"],
  ['glass-magnifier.tsx', "screenY: boxY + y,", "screenY: boxY + y * by,"],
  // (and stands under the pointer)
  ['glass-magnifier.tsx', "return { x: (event.clientX - box.left - el.clientLeft) / Math.max(1, el.clientWidth), y: (event.clientY - box.top - el.clientTop) / Math.max(1, el.clientHeight) }", "// (How much larger the page around it makes it.)\n    const by = box.width / (el.offsetWidth || 1) || 1\n    return { x: (event.clientX - box.left - el.clientLeft * by) / Math.max(1, el.clientWidth * by), y: (event.clientY - box.top - el.clientTop * by) / Math.max(1, el.clientHeight * by) }"],
  // 7. lock-screen, slide-to-confirm: in a place that is scaled the thumb stays under the finger
  ['glass-slide-to-confirm.tsx', "const localX = (e: PointerEvent) => e.clientX - root.getBoundingClientRect().left", "// (How much larger the page around it makes it does not count.)\n    const localX = (e: PointerEvent) => {\n      const { left, width } = root.getBoundingClientRect()\n      return ((e.clientX - left) * root.offsetWidth) / (width || 1)\n    }"],
]
