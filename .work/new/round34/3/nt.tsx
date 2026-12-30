import { useEffect, useState } from 'react'
import { GlassThemeSwitcher } from '@/components/liquid-glass/glass-theme-switcher'
// next-themes 0.4: useState(() => getTheme(key, default)), and getTheme gives undefined on a server
const useTheme = () => { const [theme, setTheme] = useState<any>(() => (typeof window === 'undefined' ? undefined : (localStorage.getItem('nt') ?? 'dark'))); useEffect(() => { document.documentElement.className = theme }, [theme]); return { theme, setTheme: (t: string) => { localStorage.setItem('nt', t); setTheme(t) } } }
export function Three() { const { theme, setTheme } = useTheme(); return <div className="p-6"><GlassThemeSwitcher value={theme} onValueChange={setTheme} /></div> }
export function One() { const { theme, setTheme } = useTheme(); return <div className="p-6"><GlassThemeSwitcher compact value={theme} onValueChange={setTheme} /></div> }
