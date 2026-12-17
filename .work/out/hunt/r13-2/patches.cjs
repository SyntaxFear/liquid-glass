module.exports = [
  ['glass-event-calendar.tsx', "import { SPRINGS, clamp, stepSpring, type Spring } from './engine'", "import { SPRINGS, clamp, getGlassEngine, stepSpring, type Spring } from './engine'"],
  ['glass-event-calendar.tsx', "      hush(touch)\n    }\n    const mine", "      getGlassEngine()?.dim(event.pointerId)\n      hush(touch)\n    }\n    const mine"],
  ['glass-item.tsx', "        el.setPointerCapture(event.pointerId)\n        return", "        el.setPointerCapture(event.pointerId)\n        getGlassEngine()?.dim(event.pointerId)\n        return"],
  ['glass-item.tsx', "import { GlassPanel } from './glass-panel'", "import { getGlassEngine } from './engine'\nimport { GlassPanel } from './glass-panel'"],
  ['glass-tabs.tsx', "relative inline-flex cursor-pointer", "relative inline-flex flex-auto cursor-pointer"],
  ['glass-tab-bar.tsx', "      data-glass-host=\"\"\n      className=\"relative isolate flex h-[62px]", "      data-glass-host=\"\"\n      data-glass-skip=\"\"\n      className=\"relative isolate flex h-[62px]"],
]
