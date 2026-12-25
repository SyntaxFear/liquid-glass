// Tried repairs: file → [from, to]. `PATCH=1 node lab.cjs <script>` builds with them (in memory; no source is written).
module.exports={
 'glass-date-reel.tsx':[[`    if (spec.step === 1 || segment.value === null || segment.value % spec.step === 0) return
    ctl.setValue(compose(reelSegments(reels), mode, { minute: valueAt(spec, index(spec, segment.value)) }))`,`    if (spec.step === 1) return
    // (The digit that ends the minute takes the focus on before React has drawn it: the value is read after that.)
    setTimeout(() => {
      const reel = reels.reels.get(segment.type)
      if (!reel || reel.value === null || reel.value % spec.step === 0) return
      ctl.setValue(compose(reelSegments(reels), mode, { minute: valueAt(spec, index(spec, reel.value)) }))
    })`]],
 'glass-sortable-list.tsx':[["className={`flex flex-col ${width} ${panel ?","className={`flex min-w-0 flex-col ${width} ${panel ?"]],
 'glass-listbox.tsx':[["`flex flex-col ${width}","`flex min-w-0 flex-col ${width}"]],
 'glass-tree-view.tsx':[["`flex flex-col ${width}","`flex min-w-0 flex-col ${width}"]],
 'glass-chip.tsx':[["`relative flex flex-wrap ","`relative flex min-w-0 flex-wrap "]],
 'glass-kanban.tsx':[["(h-|max-h-|size-|flex-1)/.test(className) ? '' : 'h-[30rem]'","(h-|size-)/.test(className) ? '' : /(^|[\\s:])!?flex-1/.test(className) ? 'min-h-0 [contain:size] [contain-intrinsic-height:30rem]' : 'h-[30rem]'"]],
 'glass-event-calendar.tsx':[["has('h-|max-h-|size-|flex-1') ? '' : 'h-[38rem]'","has('h-|size-') ? '' : has('flex-1') ? 'min-h-0 [contain:size] [contain-intrinsic-height:38rem]' : 'h-[38rem]'"]],
}
