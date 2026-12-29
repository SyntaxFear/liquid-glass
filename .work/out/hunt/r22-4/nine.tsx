import { GlassThemeSwitcher } from '@/components/liquid-glass/glass-theme-switcher'
import { GlassLikeButton } from '@/components/liquid-glass/glass-like-button'
import { GlassFollowButton } from '@/components/liquid-glass/glass-follow-button'
import { GlassHoldButton } from '@/components/liquid-glass/glass-hold-button'
import { GlassDownloadButton } from '@/components/liquid-glass/glass-download-button'
import { GlassNotificationBell, GlassNotificationCenter } from '@/components/liquid-glass/glass-notification-center'
import { GlassAppSwitcher } from '@/components/liquid-glass/glass-app-switcher'
import { GlassUserMenu } from '@/components/liquid-glass/glass-user-menu'
import { GlassRadialMenu } from '@/components/liquid-glass/glass-radial-menu'
import { GlassDock, GlassDockItem } from '@/components/liquid-glass/glass-dock'
import { GlassDynamicIsland } from '@/components/liquid-glass/glass-dynamic-island'
import { GlassControlButton, GlassControlCenter, GlassControlSlider, GlassControlToggle } from '@/components/liquid-glass/glass-control-center'
import { GlassWorkspaceSwitcher } from '@/components/liquid-glass/glass-workspace-switcher'
import { GlassBrowserTabs } from '@/components/liquid-glass/glass-browser-tabs'
import { GlassToaster } from '@/components/liquid-glass/glass-toast'
import { Glyph } from '@/components/liquid-glass/glass-parts'
const G = <Glyph name="check" />
const tabs = Array.from({ length: 8 }, (_, i) => ({ value: 't' + i, label: 'Page number ' + i }))
export function Dock() { return <GlassDock data-t="" aria-label="d">{Array.from({ length: 5 }, (_, i) => <GlassDockItem key={i} label={'a' + i} icon={G} />)}</GlassDock> }
export function Island() { return <GlassDynamicIsland data-t="" activities={[{ id: 'a', label: 'a', leading: G, trailing: '4:32', content: 'x' }]} /> }
export function Control() { return <GlassControlCenter data-t="" aria-label="c"><GlassControlToggle label="a" icon={G} /><GlassControlSlider label="s" icon={G} defaultValue={60} /><GlassControlButton label="b" icon={G} /><GlassControlToggle columns={2} label="Focus" description="Until 6 pm" icon={G} /></GlassControlCenter> }
export function Center() { return <GlassNotificationCenter data-t="" defaultItems={[{ id: 'a', title: 'Inès Moreau', description: 'The contract is signed and back from the lawyers.', group: 'Mail', time: Date.now() }]} /> }
export function Bell() { return <div data-t=""><GlassNotificationBell defaultItems={[{ id: 'a', title: 'x' }]} /></div> }
export function User() { return <GlassUserMenu data-t="" user={{ name: 'Ana Beridze', email: 'ana.beridze.long@example.com' }} details /> }
export function Apps() { return <GlassAppSwitcher data-t="" apps={[]} /> }
export function Work() { return <GlassWorkspaceSwitcher data-t="" workspaces={[{ value: 'a', name: 'Harbour and Sons Limited' }]} /> }
export function Tabs() { return <GlassBrowserTabs data-t="" aria-label="t" defaultItems={tabs} onAdd={() => {}} /> }
export function Radial() { return <GlassRadialMenu data-t="" label="r" items={[{ label: 'a', icon: G }]} /> }
export function Theme() { return <div data-t=""><GlassThemeSwitcher value="light" showLabel /></div> }
export function Like() { return <GlassLikeButton data-t="" count={1283} /> }
export function Follow() { return <GlassFollowButton data-t="" /> }
export function Hold() { return <GlassHoldButton data-t="" onConfirm={() => {}}>Hold to delete</GlassHoldButton> }
export function Down() { return <GlassDownloadButton data-t="" /> }
export function Bell2() { return <><header className="flex justify-end"><GlassNotificationBell defaultItems={[{ id: 'a', title: 'x' }]} /></header><GlassToaster side="bottom" /></> }
