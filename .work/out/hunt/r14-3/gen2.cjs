const fs=require('fs');const src=fs.readFileSync('/home/claude/liquid-glass/.work/tools/sizes-scenes.tsx','utf8')
let s=src.slice(0,src.indexOf('const one = (id)')); const a=src.indexOf('const P = {'),b=src.indexOf('class PopC'); s+=src.slice(a,b)
s+=`
const O2 = [{ value: 'b', label: 'Oslo', icon: i }, { value: 'x', label: 'Porto', icon: i }, { value: 'a', label: 'Lisbon', icon: i }, { value: 'y', label: 'Kraków', icon: i }]
Object.assign(PC, { Select: (r) => <GlassSelect aria-label="S" placeholder="Choose a city" options={O} {...r} />, Combobox: (r) => <GlassCombobox aria-label="C" options={O} {...r} />, MultiSelect: (r) => <GlassMultiSelect aria-label="M" options={O} {...r} />, PhoneInput: (r) => <GlassPhoneInput aria-label="P" defaultCountry="GE" {...r} />, TagsInput: (r) => <GlassTagsInput aria-label="T" suggestions={['harbour', 'night', 'home']} {...r} />,
 NavigationMenu: (r) => <GlassNavigationMenu aria-label="Main" {...r}><GlassNavigationMenuItem value="t"><GlassNavigationMenuTrigger>Travel</GlassNavigationMenuTrigger><GlassNavigationMenuContent className="w-72"><GlassNavigationMenuLink href="#">One</GlassNavigationMenuLink></GlassNavigationMenuContent></GlassNavigationMenuItem></GlassNavigationMenu>,
 Menubar: (r) => <GlassMenubar aria-label="Ed" {...r}><GlassMenubarMenu><GlassMenubarTrigger>File</GlassMenubarTrigger><GlassMenubarContent>{menu}</GlassMenubarContent></GlassMenubarMenu></GlassMenubar>,
 Lightbox: (r) => <GlassLightbox {...r}><GlassLightboxImage src={PIC} alt="Bay" width={300} height={200} /></GlassLightbox>, Search: (r) => <GlassSearch label="Search" placeholder="Search" layers={[{ value: 'apps', label: 'Apps', icon: i, items: [{ value: 'n', label: 'Notes' }] }]} {...r} /> })
export function Pop() { const [st, set] = React.useState<any>({ id: null, p: {}, c: {}, k: 0 }); Object.assign(window as any, { set: (x) => set((o) => ({ ...o, ...x })), pops: Object.keys(PC), O2, O: O })
 return <div className="bg-stage"><button id="before">Before</button><div className="grid h-[700px] place-items-center">{st.id && PC[st.id](st.p, st.c)}</div><div className="h-[800px]"><button id="after">After</button></div></div> }
export function Two() { const [n, s] = React.useState(1); Object.assign(window as any, { two: s }); return <div className="grid gap-10 bg-stage p-6">{Array.from({ length: n }, (_, k) => <div key={k}><PC.Select /></div>)}</div> }
`
fs.writeFileSync(__dirname+'/pop.tsx',s)
