import os
os.chdir('/home/user/liquid-glass/.work/trees/files/src/components/liquid-glass')
def sub(f, pairs):
    s=open(f).read()
    for a,b,*k in pairs:
        n=s.count(a)
        if n!=(k[0] if k else 1): print('!!',f,n,a[:80]); continue
        s=s.replace(a,b)
    open(f,'w').write(s)
sub('glass-filters.tsx',[
("const FIELD = 'h-10 w-full min-w-0 rounded-full bg-current/5 px-4 text-[16px] font-medium outline-none placeholder:font-normal placeholder:text-current/60 sm:text-sm'","const FIELD = `${FIELD_BOX} cursor-text`"),
("/** A field in the pane: a soft capsule, since the pane is the glass. */","/** A field in the pane. (Its element is a `label`: a press beside the input, on the icon too, leads into it.) */"),
("'-mx-1.5 -mb-1.5 w-auto max-h-66","'-m-1.5 w-auto max-h-66"),
("<div ref={pane} className=\"flex flex-col gap-0.5\">","<div ref={pane} className=\"flex flex-col gap-2\">"),
('''        <div className="relative">
          <Glyph name="search" className="pointer-events-none absolute inset-y-0 start-3.5 my-auto opacity-60" />
''','''        <label className={`${FIELD} ps-3.5`}>
          <Glyph name="search" className="size-3.5 opacity-60" />
'''),
('className={`${FIELD} ps-10!`} />\n        </div>','className={FIELD_TEXT} />\n        </label>'),
("        <NumberInputControl aria-label","        <label className={FIELD}>\n          <NumberInputControl aria-label"),
("className={`${FIELD} tabular-nums`} />\n","className={`${FIELD_TEXT} tabular-nums`} />\n        </label>\n"),
("  return <input type=\"text\" aria-label={`${field.label}, ${labels.value}`}","  return (\n    <label className={FIELD}>\n      <input type=\"text\" aria-label={`${field.label}, ${labels.value}`}"),
("autoComplete=\"off\" className={FIELD} />\n","autoComplete=\"off\" className={FIELD_TEXT} />\n    </label>\n  )\n"),
("import { Glyph, INK,","import { FIELD_BOX, FIELD_TEXT, Glyph, INK,"),
])
sub('glass-emoji-picker.tsx',[
('data-glass-item=""','data-glass-part=""',3),
('<div className="flex h-10 min-w-0 flex-1 items-center rounded-full bg-current/5 ps-3 pe-1">\n              <Glyph name="search" className="opacity-60" />','<label className={`${FIELD_BOX} cursor-text ps-3.5`}>\n              <Glyph name="search" className="size-3.5 opacity-60" />'),
('className="h-full min-w-0 flex-1 bg-transparent px-2 text-[16px] font-medium outline-none placeholder:font-normal placeholder:text-current/60 sm:text-sm"\n              />\n            </div>','className={FIELD_TEXT}\n              />\n            </label>'),
("import { EASE, Glyph","import { EASE, FIELD_BOX, FIELD_TEXT, Glyph"),
("place-items-center border border-black/10 bg-white/60 leading-none","place-items-center leading-none"),
("disabled:opacity-40 dark:border-white/15 dark:bg-white/10 ${/","disabled:opacity-40 ${BUTTON_FALLBACK} ${/"),
("import { GlassButtonGroup,","import { BUTTON_FALLBACK } from './glass-button'\nimport { GlassButtonGroup,"),
])
sub('glass-color-picker.tsx',[
('data-glass-item=""','data-glass-part=""',3),
('className="flex h-10 items-center rounded-full bg-current/5 ps-2 pe-1"','className={`${FIELD_BOX} ps-2 pe-1`}'),
('className="h-full min-w-0 flex-1 bg-transparent ps-2 text-[16px] font-medium tracking-tight tabular-nums outline-none disabled:cursor-not-allowed sm:text-[13px] rtl:ps-0 rtl:pe-2 rtl:text-end"','className={`h-full tracking-tight tabular-nums disabled:cursor-not-allowed rtl:text-end ${FIELD_TEXT}`}'),
("rounded-[inherit] border border-black/10 bg-white/60 font-medium","rounded-[inherit] font-medium"),
("disabled:opacity-40 dark:border-white/15 dark:bg-white/10 ${s.box}","disabled:opacity-40 ${BUTTON_FALLBACK} ${s.box}"),
("import { FOCUS, Glyph, PRESS","import { FIELD_BOX, FIELD_TEXT, FOCUS, Glyph, PRESS"),
("import { GlassCard } from './glass-card'\n","import { BUTTON_FALLBACK } from './glass-button'\nimport { GlassCard } from './glass-card'\n"),
])
sub('glass-image-cropper.tsx',[
("pb-[76px]","pb-[68px]"),("inset-x-3 bottom-3 flex","inset-x-2 bottom-2 flex"),
('<div aria-hidden className="absolute inset-0 bg-black/50" />','{/* (With a thin line, or the stage has no edge on a dark page.) */}\n        <div aria-hidden className="absolute inset-0 rounded-[inherit] bg-black/50 inset-ring inset-ring-white/8" />'),
("const ICON = {\n  rotate: 'M20 12a8 8 0 1 1-2.6-5.9L20 8.5M20 4v4.5h-4.5',\n  flip: 'M12 3.5v17M8.5 7.5 3.5 17h5zM15.5 7.5l5 9.5h-5z',\n}\nconst Mark = ({ path }: { path: string }) => (","/** The kit has no such mark: a picture and its mirror image. */\nconst Flip = () => ("),
("<path d={path} />","<path d=\"M12 3.5v17M8.5 7.5 3.5 17h5zM15.5 7.5l5 9.5h-5z\" />"),
("<Mark path={ICON.rotate} />","<Glyph name=\"rotate\" />"),("<Mark path={ICON.flip} />","<Flip />"),
])
sub('glass-signature-pad.tsx',[
("/** The kit has no such mark: an arrow that goes back. */\nconst UNDO = 'M8.5 5 4.5 9l4 4M4.5 9H14a5 5 0 0 1 0 10h-3.5'\n\n",""),
('''                <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="rtl:-scale-x-100">
                  <path d={UNDO} />
                </svg>''','''                <Glyph name="undo" />'''),
])
sub('glass-rich-text-editor.tsx',[
("  undo: 'M8.5 5 4.5 9l4 4M4.5 9H14a5 5 0 0 1 0 10h-3.5',\n",""),
("  const pen = PEN[name as","  if (name === 'undo') return <Glyph name=\"undo\" />\n  const pen = PEN[name as"),
("numbers|quote|indent|outdent|undo|redo","numbers|quote|indent|outdent|redo"),
("placeholder:text-current/50","placeholder:text-current/60"),
])
s=open('glass-file-upload.tsx').read(); i=s.index("/** What lies on the picture's edge: the disc"); j=s.index("/** The round well for one picture, which"); s=s[:i]+s[j:]; s=s.replace("`${DISC} ${badge}`","`${CORNER_DISC} ${badge}`").replace("import { EASE, FOCUS,","import { CORNER_DISC, EASE, FOCUS,"); open('glass-file-upload.tsx','w').write(s)
