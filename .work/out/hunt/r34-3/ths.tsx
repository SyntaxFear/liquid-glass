import { GlassThemeSwitcher as S, GlassThemeScript } from '@/components/liquid-glass/glass-theme-switcher'
export { default as Basic } from '@/docs/demos/glass-theme-switcher-basic'
export { default as Set } from '@/docs/demos/glass-theme-switcher-settings'
export const Script = () => <><GlassThemeScript storageKey="kk" defaultValue="dark" nonce="abc" /><S storageKey="kk" defaultValue="dark" /></>
