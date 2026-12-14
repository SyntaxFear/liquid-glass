R=[
("import { CAPSULE, DateSegments,","import { DateSegments,"),
("import { FOCUS_INSIDE, Glyph, LIST_SURFACE, PICKED, SOFT, useValue } from './glass-parts'\nimport { GlassPopupContext, GlassPopupSurface, useGlassPopup } from './glass-popup'\n","import { FOCUS_INSIDE, Glyph, LIST_SURFACE, useValue } from './glass-parts'\nimport { GlassPopupContext, GlassPopupSurface, useGlassPopup } from './glass-popup'\nimport { GlassSoftButton } from './glass-soft-button'\n"),
("flex-wrap gap-1.5 ${columns","flex-wrap gap-x-1.5 gap-y-3 ${columns"),
("<button key={i} type=\"button\" data-glass-pick=\"\" aria-pressed={chosen} onClick={() => done(time())} className={`h-8 px-3 text-[13px] ${CAPSULE} ${chosen ? PICKED : SOFT}`}>","<GlassSoftButton key={i} variant={chosen ? 'solid' : 'quiet'} aria-pressed={chosen} onClick={() => done(time())}>"),
("                {label}\n              </button>","                {label}\n              </GlassSoftButton>"),
("tabular-nums select-none data-[disabled]:cursor-not-allowed","tabular-nums select-none transition-[background-color] duration-150 data-[disabled]:cursor-not-allowed"),
]
