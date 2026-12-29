module.exports = [
  // 1 to 3: Activity Feed, `hold` under a bar that stays
  ['glass-activity-feed.tsx', "import { FILLED, FOCUS, TONE, fills, type GlassTone } from './glass-parts'", "import { FILLED, FOCUS, TONE, fills, useStays, type GlassTone } from './glass-parts'"],
  ['glass-activity-feed.tsx', "  const [tips] = useState(createTooltipController)\n", "  const [tips] = useState(createTooltipController)\n  // (Under a bar that stays: as much lower as the page keeps free for one, `scroll-pt-20`.)\n  const waits = useRef<HTMLDivElement>(null)\n  useStays(waits, hold)\n"],
  ['glass-activity-feed.tsx', '<div role="status" className="sticky top-10 z-10', '<div ref={waits} role="status" className="sticky top-[calc(2.5rem+var(--glass-stays-top,0px))] z-10'],
]
