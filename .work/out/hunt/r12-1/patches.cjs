module.exports = [
  ['glass-sortable-list.tsx', "data-disabled={item.disabled ? '' : undefined} className", "data-disabled={item.disabled ? '' : undefined} {...(handle || off ? undefined : { 'data-drawer-no-drag': '', 'data-carousel-no-drag': '' })} className"],
  ['glass-kanban.tsx', "{ 'data-sortable-handle': '', className:", "{ 'data-sortable-handle': '', 'data-drawer-no-drag': '', 'data-carousel-no-drag': '', className:"],
  ['glass-event-calendar.tsx', "  const board = {\n    onPointerDown,", "  const board = {\n    ...(movable || onCreate ? { 'data-drawer-no-drag': '', 'data-carousel-no-drag': '' } : undefined),\n    onPointerDown,"],
  ['glass-data-table.tsx', "      onFocus={begin}\n", "      data-drawer-no-drag=\"\"\n      data-carousel-no-drag=\"\"\n      onFocus={begin}\n"],
  ['glass-sidebar.tsx', "      ref={rail}\n      type=\"button\"\n", "      ref={rail}\n      type=\"button\"\n      data-drawer-no-drag=\"\"\n      data-carousel-no-drag=\"\"\n"],
  ['glass-tree-view.tsx', "<TreeItem key={item.value} value={item.value} ", "<TreeItem key={item.value} {...(onMove ? { 'data-drawer-no-drag': '', 'data-carousel-no-drag': '' } : undefined)} value={item.value} "],
]
