import re
K='src/components/liquid-glass/';D='src/docs/demos/'
def ed(f,*prs):
    s=open(f).read()
    for a,b in prs:
        if s.count(a)<1: print('MISS',f,a[:80])
        s=s.replace(a,b)
    open(f,'w').write(s)
ed(K+'glass-chip.tsx',
("new Map<Node, { x: number; y: number }>()","new Map<Node, { x: number; y: number; w: number }>()"),
("{ x: chip.offsetLeft, y: chip.offsetTop }","{ x: chip.offsetLeft, y: chip.offsetTop, w: chip.offsetWidth }"),
("        Object.assign(chip.style, { position: 'absolute', left: `${was.x}px`, top: `${was.y}px`, margin: '0' })","        // (As wide as it was too: out of the row, a share of the row's width or a cut word would be measured anew.)\n        Object.assign(chip.style, { position: 'absolute', left: `${was.x}px`, top: `${was.y}px`, width: `${was.w}px`, maxWidth: 'none', margin: '0' })"))
R="  // kit-ok: initials in 20 and 24 px have no room for 12.\n"
ed(K+'glass-avatar.tsx',("  xs: { px: 20",R+"  xs: { px: 20"),(' text-[10px] font-semibold [&>*]:size-full" style={mark.box}>',' text-[10px] font-semibold [&>*]:size-full" style={mark.box}>'))
s=open(K+'glass-avatar.tsx').read()
i=s.index("        <span className=\"absolute grid place-items-center overflow-hidden rounded-full text-[10px]")
s=s[:i]+"        // kit-ok: letters in a badge of 10 to 28 px have no room for 12.\n"+s[i:]
open(K+'glass-avatar.tsx','w').write(s)
s=open(K+'glass-avatar-group.tsx').read()
a="      <span className={`absolute inset-px grid"
assert a in s
s=s.replace(a,"      {/* kit-ok: as initials, in 20 and 24 px there is no room for 12. */}\n"+a)
open(K+'glass-avatar-group.tsx','w').write(s)
ed(K+'glass-split-button.tsx',('<Glyph name="chevron-down" strokeWidth={2.4} />','<Glyph name="chevron-down" />'))
ed(K+'glass-copy-button.tsx',
("[labels.idle, labels.copied].map","[labels.idle, labels.copied, labels.failed].map"),
("(Unseen: the width of what it says before and after.)","(Unseen: the width of whatever it may say.)"),
("// The button has room for both words from the start","// The button has room for all it may say from the start"))
ed(D+'glass-avatar-sizes.tsx',
("import { PaintBrush01Icon, Tick02Icon }","import { PaintBrush01Icon }"),
("liquid-glass/glass-avatar'\n","liquid-glass/glass-avatar'\nimport { Glyph } from '@/components/liquid-glass/glass-parts'\n"),
('<HugeiconsIcon icon={Tick02Icon} className="size-4" strokeWidth={2.6} />','<Glyph name="check" />'))
for f in ['avatar-glass','floating-action-button-basic','floating-action-button-extended']:
    ed(D+f'glass-{f}.tsx',(" rounded-[28px]",""))
