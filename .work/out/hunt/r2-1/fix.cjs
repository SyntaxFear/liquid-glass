// run.cjs with repairs applied in the build only (no source file is touched)
const fs=require('fs'); const w=fs.writeFileSync
const E=[
 ['glass-select.tsx','<SelectValue />','<SelectValue className="min-w-0 truncate text-start" />'],
 ['glass-rich-text-editor.tsx','data-empty:before:absolute','data-empty:before:absolute data-empty:before:[padding-inline-end:inherit]'],
 ['glass-number-input.tsx','`h-[1lh] w-full','`h-[1lh] text-ellipsis w-full'],
 ['glass-popup.tsx',"(page.stale || (key !== page.key","(page.stale || recoloured || (key !== page.key"],
 ['glass-field-list.tsx',"onQueryChange: (next: string, { reason }: { reason: ComboboxQueryChangeReason }) => {\n        const byHand = reason === 'input-change'","onQueryChange: (next: string, { reason, event }: any) => {\n        const byHand = reason === 'input-change'\n        const input = event?.target\n        if (byHand && input instanceof HTMLInputElement && input !== document.activeElement) {\n          const hit = [...met.values()].find((o) => [o.label, o.value].some((s) => s.toLocaleLowerCase() === next.trim().toLocaleLowerCase()))\n          setTimeout(() => { const now = controller.getValue() as any; if (hit) controller.setValue((Array.isArray(now) ? [...new Set([...now, hit.value])] : hit.value) as any); type(null); controller.setOpen(false) })\n          return\n        }"],
]
fs.writeFileSync=(f,d,...a)=>{ if(/vite\.config\.ts$/.test(f)) d=d.replace('plugins: [',`plugins: [{name:'try',enforce:'pre',transform(c:string,id:string){for(const [n,a,b] of ${JSON.stringify(E)}) if(id.split('?')[0].endsWith('/'+n)){if(!c.includes(a)) throw new Error('no match '+n); c=c.replace(a,()=>b)} return c}},`); return w(f,d,...a)}
require('./run.cjs')
