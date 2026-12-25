// file -> [from, to][]
const T=[
['glass-trace.tsx','${TURNS} -rotate-90 rtl:rotate-90 [[data-open]>span>&]:rotate-0','${TURNS} [[data-open]>span>&]:rotate-180'],
['glass-sidebar.tsx',"${open ? '' : '-rotate-90 rtl:rotate-90'}","${open ? 'rotate-180' : ''}"],
['glass-sidebar.tsx',"${item.open ? '' : '-rotate-90 rtl:rotate-90'}","${item.open ? 'rotate-180' : ''}"],
['glass-spinner.tsx',`strokeWidth={2.25} strokeLinecap="round" width={size} height={size} className="shrink-0 transition-opacity duration-150 starting:opacity-0 motion-safe:[animation-timing-function:steps(8)]!">`,`strokeWidth={2.5} strokeLinecap="round" width={size} height={size} className="shrink-0 transition-opacity duration-150 starting:opacity-0"><path d="M21 12a9 9 0 1 1-6.22-8.56" />`],
['glass-spinner.tsx','{FADE.map((opacity, i) => (','{[].map((opacity, i) => ('],
]
export default ()=>({name:'p',enforce:'pre',transform(c,id){for(const [f,a,b] of T)if(id.endsWith('/'+f)){if(!c.includes(a))throw new Error('no match '+f+' '+a);c=c.replace(a,()=>b)}return c}})
