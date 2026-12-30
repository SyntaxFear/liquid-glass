module.exports = [
  ['glass-heatmap.tsx', '<div aria-hidden className="absolute inset-y-0 start-0 text-xs leading-4 whitespace-nowrap">', '<div aria-hidden className="absolute inset-y-0 start-0 text-[12px] leading-4 tracking-normal whitespace-nowrap">'],
  ['glass-heatmap.tsx', 'absolute inset-x-0 bottom-0 text-xs leading-4 whitespace-nowrap tabular-nums', 'absolute inset-x-0 bottom-0 text-[12px] leading-4 tracking-normal whitespace-nowrap tabular-nums'],
  ['glass-heatmap.tsx', 'all ? across - 8 : whole)\n', 'all ? across - 8 : starts ? width - start : whole)\n'],
  ['glass-heatmap.tsx', 'at: clamp(at, w / 2, whole - w / 2)', 'at: w > whole ? at : clamp(at, w / 2, whole - w / 2)'],
  ['glass-menu.tsx', 'px-3.5 pt-2 pb-1 text-xs font-medium opacity-55', 'px-3.5 pt-2 pb-1 text-start text-xs font-medium opacity-55'],
  ['glass-story-viewer.tsx', "onClick={(event) => away('outside-press', event.nativeEvent)}", "onClick={(event) => event.detail < 2 && away('outside-press', event.nativeEvent)}"],
  ['glass-download-button.tsx', "if (said !== 'pending') return\n", "if (said !== 'pending' || event.detail > 1) return\n"],
]
