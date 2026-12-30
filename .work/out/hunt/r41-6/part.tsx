import { useState } from 'react'
import { GlassFooter, GlassFooterActions, GlassFooterBrand, GlassFooterEnd, GlassFooterGroup, GlassFooterLink, GlassFooterLinks } from '@/components/liquid-glass/glass-footer'
import { GlassControlCenter, GlassControlGroup, GlassControlTile, GlassControlToggle, GlassControlSlider, GlassControlButton } from '@/components/liquid-glass/glass-control-center'
import { GlassLanguageSwitcher } from '@/components/liquid-glass/glass-language-switcher'
import { GlassButton } from '@/components/liquid-glass/glass-button'
export const LISTS = ['hidden md:block', 'hidden md:flex', 'md:hidden', 'max-md:hidden', 'absolute top-2 right-2', 'md:absolute md:top-2 md:right-2', 'fixed bottom-4 right-4', 'ms-auto', 'md:w-1/2', 'max-w-24', 'text-center', 'p-6', 'order-last', 'invisible', 'opacity-50', 'inset-x-0 mx-auto absolute max-w-60', 'max-md:col-span-2', 'underline', 'text-xs', 'mt-4', 'w-full']
const I = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><circle cx="12" cy="12" r="8" /></svg>
export const Parts = () => { const [[k, c], set] = useState(['', '']); (window as any).put = (a: string, b: string) => set([a, b]); (window as any).L = LISTS; const x = (n: string) => ({ className: (n === k ? c : '') + ' x-' + n })
  return <div className="grid gap-6">
  <div className="relative"><GlassFooter><GlassFooterBrand href="#" description="Slow travel." {...x('brand')}>Wayfare</GlassFooterBrand><GlassFooterLinks {...x('links')}><GlassFooterGroup title="Company" {...x('group')}><GlassFooterLink href="#" {...x('link')}>About</GlassFooterLink><GlassFooterLink href="#">Jobs</GlassFooterLink></GlassFooterGroup><GlassFooterGroup title="Trips"><GlassFooterLink href="#">Lofoten</GlassFooterLink></GlassFooterGroup></GlassFooterLinks><GlassFooterEnd {...x('end')}>© 2026 <GlassFooterLink href="#" {...x('small')}>Terms</GlassFooterLink><GlassFooterActions {...x('actions')}><button>Mail</button></GlassFooterActions></GlassFooterEnd></GlassFooter></div>
  <div className="relative"><GlassControlCenter aria-label="Controls"><GlassControlGroup label="Net" {...x('cgroup')}><GlassControlToggle label="Wi-Fi" icon={<I />} {...x('ctoggle')} /></GlassControlGroup><GlassControlSlider label="Light" icon={<I />} defaultValue={50} {...x('cslider')} /><GlassControlButton label="Torch" icon={<I />} {...x('cbutton')} /><GlassControlTile {...x('ctile')}>Mine</GlassControlTile></GlassControlCenter></div>
  <div className="relative"><button {...x('plain')}>words</button><div {...x('block')}>words</div></div>
  <div className="relative h-20"><GlassLanguageSwitcher languages={['en', 'ka']} {...x('lang')} /></div><div className="relative h-20"><GlassButton {...x('button')}>words</GlassButton></div>
  </div> }
