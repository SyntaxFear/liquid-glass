import { GlassLanguageSwitcher } from '@/components/liquid-glass/glass-language-switcher'
import { GlassNavbar, GlassNavbarAction, GlassNavbarActions, GlassNavbarBrand } from '@/components/liquid-glass/glass-navbar'
const LS = ['en', 'de', 'pt-BR', 'pt-PT', 'id']
const L = (p: any) => <GlassLanguageSwitcher variant="plain" languages={LS} defaultValue="en" {...p} />
export const Bars = () => <div className="grid gap-4">
  <div data-b="actions"><GlassNavbar><GlassNavbarBrand>Shop</GlassNavbarBrand><GlassNavbarActions><L /></GlassNavbarActions></GlassNavbar></div>
  <div data-b="actions long"><GlassNavbar><GlassNavbarBrand>Shop</GlassNavbarBrand><GlassNavbarActions><L defaultValue="pt-BR" /></GlassNavbarActions></GlassNavbar></div>
  <div data-b="actions and button"><GlassNavbar><GlassNavbarBrand>North and Pine</GlassNavbarBrand><GlassNavbarActions><L defaultValue="id" /><GlassNavbarAction>Sign in</GlassNavbarAction></GlassNavbarActions></GlassNavbar></div>
  <div data-b="direct"><GlassNavbar><span className="flex-1">Shop</span><L /></GlassNavbar></div>
  <div data-b="direct long"><GlassNavbar><span className="flex-1">Shop</span><L defaultValue="pt-BR" /></GlassNavbar></div>
  <div data-b="in a div"><GlassNavbar><span className="flex-1">Shop</span><div><L /></div></GlassNavbar></div>
  <div data-b="flex row"><div className="flex items-center justify-between gap-3"><b>North and Pine</b><div className="flex gap-2"><L variant="glass" defaultValue="id" /><L display="code" /></div></div></div>
</div>
