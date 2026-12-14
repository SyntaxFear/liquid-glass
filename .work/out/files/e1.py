import sys,re
def ed(f,*prs):
    s=open(f).read()
    for a,b in prs:
        n=s.count(a)
        if n<1: print('MISS',f,a[:90]); continue
        if n>1: print('MULTI',n,f,a[:60])
        s=s.replace(a,b)
    open(f,'w').write(s)
# toggle
ed('glass-toggle.tsx',
("  neutral: { fill: 'bg-neutral-900 dark:bg-white',","  // kit-ok: neutral is the page's own black or white, solid as the other tones are.\n  neutral: { fill: 'bg-neutral-900 dark:bg-white',"),
("const FLOOD = { in: 320, out: 200, easing: 'cubic-bezier(0.2,0.8,0.2,1)' }","/** In as a plain part that moves (EASE), out as whatever leaves. */\nconst FLOOD = { in: SLIDE, out: { duration: 150, easing: 'cubic-bezier(0.23,1,0.32,1)' } }"),
("{ duration: still ? 150 : on ? FLOOD.in : FLOOD.out, easing: FLOOD.easing, fill: 'forwards' }","{ ...(on ? FLOOD.in : FLOOD.out), ...(still ? { duration: 150 } : {}), fill: 'forwards' }"),
("import { PICKED, type GlassTone }","import { PICKED, SLIDE, type GlassTone }"),
("transition-[color] duration-100","transition-[color] duration-150"),
)
ed('glass-toggle-group.tsx',("transition-[color] duration-100","transition-[color] duration-150"))
# fab
ed('glass-floating-action-button.tsx',
("  /** 44 or 56 px. Default `md`. */","  /** 48 or 56 px. Default `md`. */"),
("  sm: { button: 'h-11! min-w-11 px-[11px]! text-[15px]! [&_svg]:size-5!', across: 44, action: 'md', pad: 'px-[11px]!', tall: 40, inset: 'mx-0.5' },\n","  sm: { button: 'min-w-12 px-[14px]!', across: 48, action: 'md', pad: 'px-[11px]!', tall: 40, inset: 'mx-1' },\n  // kit-ok: 56 px, between Button's `lg` and `xl`: it is found without looking, and 64 would hide a whole row of a phone's list.\n"),
("/** The button; the size of","/** The button (`sm` is GlassButton's `lg`); the size of"),
)
# copy
ed('glass-copy-button.tsx',
("""        <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" className="size-4 shrink-0">
          <path data-glass-draw="" d="m5 12.5 4.5 4.5L19 7.5" />
        </svg>
""","""        // (The dash that draws it in is inherited by the glyph's path.)
        <span data-glass-draw="" className="inline-flex shrink-0">
          <Glyph name="check" />
        </span>
"""),
("""        // (A press lights the glass it lies in, as a choice in a menu does.)
        <button
          data-glass-pick=""
          data-glass-tempo={tempo}
          className={`relative inline-flex shrink-0 cursor-pointer items-center justify-center rounded-full font-semibold whitespace-nowrap select-none before:absolute before:inset-x-0 before:-inset-y-1.5 disabled:cursor-not-allowed disabled:opacity-40 [&_svg]:shrink-0 ${soft.box} ${iconOnly ? soft.square : ''} ${SOFT} ${PRESS} ${FOCUS} ${className}`}
          {...named}
        >
          <GlassStyles />
          <Face />
        </button>
""","""        <GlassSoftButton size={size} iconOnly={iconOnly} data-glass-tempo={tempo} className={className} {...named}>
          <GlassStyles />
          <Face />
        </GlassSoftButton>
"""),
("        <button\n          data-glass-tempo","        // kit-ok: a word of the sentence that is pressed itself, as large as the text and wrapping with it: no soft button can.\n        <button\n          data-glass-pick=\"\"\n          data-glass-tempo"),
("-mx-1 inline max-w-full cursor-pointer rounded-md px-1 text-start","-mx-1.5 inline max-w-full cursor-pointer rounded-full px-1.5 text-start"),
('align-[-0.08em] opacity-70"','align-[-0.08em] opacity-60"'),
("  const soft = SOFT_SIZE[size]\n",""),
("import { FOCUS, Glyph, PRESS, SOFT } from './glass-parts'\n","import { FOCUS, Glyph } from './glass-parts'\nimport { GlassSoftButton } from './glass-soft-button'\n"),
("`soft`, a quiet fill inside\n// something that is glass or a panel already;","`soft`, a GlassSoftButton\n// inside something that is glass or a panel already;"),
("`soft`, which stands inside something, 28, 32 or 40.","`soft`, which stands inside something, 28, 32 or 40, as GlassSoftButton's."),
("`soft`: a quiet fill, inside another surface.","`soft`: a GlassSoftButton, inside another surface."),
)
s=open('glass-copy-button.tsx').read()
s=re.sub(r"/\*\* In a surface it is as tall as an item.*?\n}\n","",s,flags=re.S)
open('glass-copy-button.tsx','w').write(s)
# kbd
ed('glass-kbd.tsx',
("text-[11px]', word","text-xs', word"),("min-w-6 rounded-[7px] text-xs'","min-w-6 rounded-[7px] text-[13px]'"),
("""/** A cap: an edge, and the lip under it. Down, it has gone the lip's one pixel, at once; it comes back slower. */
""","""/** A cap: one small plate. Down, it is darker and a pixel lower, and its shadow is gone. */
"""),
("// It is read, not pressed, so it is plain: an edge, and a lip of 1 px under it that goes when the\n// cap does.","// It is read, not pressed, so it is plain: the kit's small plate, with no glass drawn in it. On glass\n// it takes the glass's own words."),
)
s=open('glass-kbd.tsx').read()
s=re.sub(r"const CAP =\n.*\n","const CAP = `inline-grid place-items-center leading-none font-medium transition-[translate,box-shadow,background-color] duration-150 ease-out data-down:bg-current/15! data-down:shadow-none motion-safe:data-down:translate-y-px ${PLATE} ${INK}`\n",s)
s=s.replace("type ReactNode } from 'react'\n","type ReactNode } from 'react'\n\nimport { INK, PLATE } from './glass-parts'\n",1)
open('glass-kbd.tsx','w').write(s)
# avatar
ed('glass-avatar.tsx',
("size-full! opacity-75","size-full! opacity-70"),
("  busy: { word","  // kit-ok: white is the bar across the red dot, a mark and no ground.\n  busy: { word"),
)
# group
ed('glass-avatar-group.tsx',
("import { EASE, FOCUS, SPRING }","import { EASE, FOCUS, INK, PLATE, PRESS, SPRING }"),
("GlassAvatar, GlassAvatarContext, roundHole","GlassAvatarContext, roundHole"),
("""  const number = <bdi>{more > 99 ? '99+' : `+${more}`}</bdi>
""","""  // The number: the kit's small plate in an avatar's place, with the notch of the last one. (A px inside its box, or the mask of the notch would cut the plate's line.)
  const holes = shown.length ? after(shown[shown.length - 1]).holes : []
  const number = (
    <span className="absolute inset-0 rounded-[inherit]" style={holes.length ? { mask: holes.join() } : undefined}>
      <span className={`absolute inset-px grid place-items-center rounded-[inherit] ps-(--glass-avatar-cut,0px) font-semibold ${AVATAR[size].text} ${PLATE} ${INK}`}>
        <span aria-hidden className="absolute inset-0 rounded-[inherit] bg-current/10 opacity-0 transition-opacity duration-150 group-hover/more:opacity-100" />
        <bdi className="relative">{more > 99 ? '99+' : `+${more}`}</bdi>
      </span>
    </span>
  )
  const disc = `relative block shrink-0 leading-none select-none [--glass-end:right] rtl:[--glass-end:left] ${AVATAR[size].box}`
"""),
("""            <button type="button" aria-label={moreLabel(more)} onClick={onMoreClick} {...stop} className={`${stop.className} cursor-pointer`}>
              <GlassAvatar aria-hidden>{number}</GlassAvatar>
            </button>
""","""            // kit-ok: a disc of the row, as large as the avatars beside it and notched as they are: a soft button is neither.
            <button type="button" data-glass-pick="" data-glass-avatar="" aria-label={moreLabel(more)} onClick={onMoreClick} {...stop} className={`group/more cursor-pointer ${disc} ${stop.className} ${PRESS}`}>
              {number}
            </button>
"""),
("""            <GlassAvatar role="img" aria-label={moreLabel(more)}>
              {number}
            </GlassAvatar>
""","""            <span role="img" data-glass-avatar="" aria-label={moreLabel(more)} className={`${disc} ${corners}`}>
              {number}
            </span>
"""),
("// Past `max` they are a number: +5, a real button with `onMoreClick`.","// Past `max` they are a number on a small plate: +5, a real button with `onMoreClick`."),
)
# radio
ed('controls/RadioGroup.tsx',
("import { focusRing","import { INK, LABEL, QUIET } from '../glass-parts'\nimport { focusRing"),
('className="text-[13px] font-medium text-neutral-500">{label}','className={LABEL}>{label}'),
('className="text-[13px] leading-5 font-medium text-neutral-900 dark:text-white"','className={`text-[13px] leading-5 font-medium ${INK}`}'),
('className="text-[12px] text-neutral-500"','className={`text-xs ${QUIET}`}'),
)
