import re
L={'blue':('0088ff','0091ff'),'orange':('ea5202','d45003'),'teal':('008f90','0ab4ac'),'purple':('6d2ff1','6f49e4'),'pink':('fe1f9d','e40e80'),'gold':('7f5404','b99a12'),'green':('1a8f46','2fb457'),'red':('e0322f','ef4b4b'),'neutral':('77777e','8e8f98')}
R=[(f"'[--glass-chart-ink:#{a}] dark:[--glass-chart-ink:#{b}]'",f"'[--glass-chart-ink:#{a}] dark:[--glass-chart-ink:#{b}] [[data-glass-tone=light]_&]:[--glass-chart-ink:#{a}] [[data-glass-tone=dark]_&]:[--glass-chart-ink:#{b}]'") for a,b in L.values()]
R+=[
(" Machado 2009) and for the rest (16.7). Change one and check all of them again.\n"," Machado 2009) and for the rest (16.7). Change one and check all of them again. On glass they go by its\n * tone and not by the page's, as every colour of the kit does.\n"),
("easing: 'cubic-bezier(0.4,0,0.2,1)' }","easing: 'cubic-bezier(0.2,0.8,0.2,1)' }"),
("import { FOCUS, LINE, POP, still, useValue,","import { FOCUS, LINE, POP, QUIET, ROW_CORNERS, still, useValue,"),
("                const line = value === 0 ? 'bg-current/30' : LINE\n","                // kit-ok: with values on both sides of it, nought has to be told from the lines around it\n                const line = value === 0 && layout.lines.some((one) => one.value < 0) ? 'bg-current/30' : LINE\n"),
("className=\"absolute -translate-x-1/2 text-current/70\"","className={`absolute -translate-x-1/2 ${QUIET}`}"),
("className=\"absolute start-0 -translate-y-1/2 text-end text-current/70\"","className={`absolute start-0 -translate-y-1/2 text-end ${QUIET}`}"),
("`absolute -translate-x-1/2 text-current/70 ${layout.column","`absolute -translate-x-1/2 ${QUIET} ${layout.column"),
("touch-pan-y rounded-xl select-none","touch-pan-y rounded-[14px] select-none"),
("className=\"truncate text-xs leading-4 text-current/70\"","className={`truncate text-xs leading-4 ${QUIET}`}"),
("className=\"-mx-2 max-w-72","className=\"-mx-3 max-w-74"),
("`flex h-8 items-center rounded-[10px] px-2 transition-[background-color] duration-150 ${now === i ? 'bg-current/8' : ''}`","`flex h-8 items-center px-3 transition-[background-color] duration-150 ${ROW_CORNERS} ${now === i ? 'bg-current/10' : ''}`"),
("className=\"min-w-12 shrink-0 text-end text-current/70 tabular-nums\"","className={`min-w-12 shrink-0 text-end tabular-nums ${QUIET}`}"),
]
