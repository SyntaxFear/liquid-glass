exec(open('/tmp/claude-0/s/327986534439/scratchpad/e1.py').read().split("sub('glass-file-upload.tsx'")[0])
D='../../docs/demos/'
sub('glass-emoji-picker.tsx',[
("import { EASE, FOCUS_INSIDE, Glyph, GROUP_LABEL, POP, PRESS, QUIET","import { EASE, Glyph, GROUP_LABEL, POP, QUIET"),
("import type { GlassSurface } from './glass-surface'\n","import { GlassSoftButton } from './glass-soft-button'\nimport type { GlassSurface } from './glass-surface'\n"),
("import { EASE, Glyph","import { EASE, Glyph"),
("import { GlassCard } from './glass-card'\n","import { GlassCard } from './glass-card'\nimport { GlassEmptyState } from './glass-empty-state'\n"),
])
sub('glass-color-picker.tsx',[
("import { FOCUS, FOCUS_INSIDE, Glyph, PRESS, SOFT, SURFACE_INK, useValue }","import { FOCUS, Glyph, PRESS, SURFACE_INK, softButton, useValue }"),
("import type { GlassSurface } from './glass-surface'\n","import { GlassSoftButton } from './glass-soft-button'\nimport type { GlassSurface } from './glass-surface'\n"),
])
sub('glass-filters.tsx',[
("'-ms-1.5 min-w-0 shrink! px-1.5!","'-ms-1.5 px-1.5!"),
("data-[open]:bg-current/10 disabled:opacity-100!'","data-[open]:bg-current/10'"),
("`shrink-0! font-normal! data-[open]:opacity-100 ${","`font-normal! data-[open]:opacity-100 disabled:opacity-70! ${"),
("${PART.replace(' disabled:opacity-100!', ' disabled:opacity-70!')}","${PART}"),
("${softButton('sm', 'bare')} opacity-100! ${s.part}","${softButton('sm', 'bare')} min-w-0 shrink! opacity-100! ${s.part}"),
])
s=open(D+'glass-filters-views.tsx').read()
a,b=s.split('        <ul className="divide-y divide-current/15">\n'); i=b.index('        </ul>')
b='\n'.join('  '+l if l else l for l in b[:i].split('\n')[:-1])+'\n'+b[i:]
open(D+'glass-filters-views.tsx','w').write(a+'        <ul className="divide-y divide-current/15">\n'+b)
