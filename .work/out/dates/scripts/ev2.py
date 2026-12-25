R=[
("""/** The cover of the pane once more, light or dark as the pane is: under an event, so that the lines of the hours do not run through its words, and under what stands over the hours, which also blurs them (`FROST`). */
const GROUND = 'bg-white/60 dark:bg-black/60 [[data-glass-tone=light]_&]:bg-white/60 [[data-glass-tone=dark]_&]:bg-black/60'
const FROST = `${GROUND} backdrop-blur-[10.25px] backdrop-saturate-150`
""","""/** Under an event, light or dark as the pane is: the lines of the hours and the days do not run through its words. */
const GROUND = 'bg-white/85 dark:bg-black/80 [[data-glass-tone=light]_&]:bg-white/85 [[data-glass-tone=dark]_&]:bg-black/80'
/** Under the names of the days, which stand over the hours: the pane's own frost once more (Table's header has the same). */
const FROST = 'bg-white/60 backdrop-blur-[10.25px] backdrop-saturate-150 dark:bg-black/60 [[data-glass-tone=light]_&]:bg-white/60 [[data-glass-tone=dark]_&]:bg-black/60'
"""),
("className={`${EVENT} ${GROUND} ${cut}`}","className={`${EVENT} ${plain ? '' : GROUND} ${cut}`}"),
('<div ref={root} {...board} className="relative h-full">','{/* (Cut 1 px inside the pane, whose line at the edge nothing may cover.) */}\n      <div ref={root} {...board} className="relative h-full overflow-clip rounded-[19px]">'),
('<GlassPanel className="min-h-0 flex-1 overflow-clip">','<GlassPanel className="min-h-0 flex-1 p-px">'),
('<GlassScrollArea ref={scroller} className','<GlassScrollArea ref={scroller} edges="line" className'),
]
