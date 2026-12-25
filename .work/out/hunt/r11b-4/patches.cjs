module.exports = [
  ['glass-navigation-menu.tsx', "    if (goes && document.activeElement === document.body) queueMicrotask(", "    const word = document.activeElement as HTMLElement | null\n    // (A word that was pressed or reached with the keys while another's panel is open keeps it.)\n    if (from && to && from !== to && word?.closest('[data-slot=navigation-menu-trigger]')) queueMicrotask(() => word.focus({ preventScroll: true }))\n    if (goes && document.activeElement === document.body) queueMicrotask("],
]
module.exports.push(
  ['glass-table.tsx', "  }, [stays, stickyHeader, stickyColumn])", "  }, [stays, stickyHeader, stickyColumn, variant])"],
  ['glass-attachment.tsx', "export function GlassAttachmentGroup({ children,", "export function GlassAttachmentGroup(props: GlassAttachmentGroupProps) {\n  // (With a viewer around it or without, it is another row: the arrow keys are bound to it anew.)\n  return <AttachmentRow key={`${props.lightbox !== false}`} {...props} />\n}\n\nfunction AttachmentRow({ children,"],
)
