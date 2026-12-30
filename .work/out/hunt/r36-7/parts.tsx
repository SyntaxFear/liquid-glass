import { GlassUserMenu, GlassUserMenuAccounts } from '@/components/liquid-glass/glass-user-menu'
import { GlassMenuItem, GlassMenuSeparator } from '@/components/liquid-glass/glass-menu'
import { GlassJoystick } from '@/components/liquid-glass/glass-joystick'
import { GlassCodeEditor } from '@/components/liquid-glass/glass-code-editor'
import { GlassLeaderboard } from '@/components/liquid-glass/glass-leaderboard'
import { GlassLyrics } from '@/components/liquid-glass/glass-lyrics'
import { GlassOrgChart } from '@/components/liquid-glass/glass-org-chart'
import { GlassMagnifier } from '@/components/liquid-glass/glass-magnifier'
import { GlassLockScreen } from '@/components/liquid-glass/glass-lock-screen'
import { GlassCalculator } from '@/components/liquid-glass/glass-calculator'
import { GlassHotspot, GlassHotspots } from '@/components/liquid-glass/glass-hotspot'
import { GlassPopoverTitle, GlassPopoverDescription } from '@/components/liquid-glass/glass-popover'
import { GlassTiltCard, GlassTiltLayer } from '@/components/liquid-glass/glass-tilt-card'
import { GlassJsonViewer } from '@/components/liquid-glass/glass-json-viewer'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
export const pic = (c = '#2f6f8f') => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400" viewBox="0 0 60 40"><path fill="${c}" d="M0 0h60v40H0z"/><circle cx="20" cy="15" r="8" fill="#f2c14e"/><path fill="#c8402f" d="M35 20h15v12H35z"/></svg>`)}`
const ana = { name: 'Ana Beridze', email: 'ana@example.com', status: 'online' as const }
export const People = [{ id: 'ana', name: 'Ana Beridze', score: 980, change: 2, description: 'Tbilisi' }, { id: 'yuki', name: 'Yuki Tanaka', score: 1204, change: 0, href: '#y', description: 'Kyoto' }, { id: 'kw', name: 'Kwame Mensah', score: 912, change: -1 }, { id: 'priya', name: 'Priya Raman', score: 870, onSelect: () => {}, description: 'Pune' }, { id: 'jo', name: 'Jonas Weber', score: 811 }, { id: 'mina', name: 'Mina Sato', score: 402, me: true }]
export const House = [{ value: 'ana', label: 'Ana Beridze', description: 'Owner', children: [{ value: 'mateo', label: 'Mateo Silva', description: 'Kitchen', children: [{ value: 'yuki', label: 'Yuki Tanaka', description: 'Bread' }, { value: 'omar', label: 'Omar Haddad', description: 'Wine' }] }, { value: 'tom', label: 'Tom Lindqvist', description: 'Garden and the long wall' }] }]
export const Data = { id: 4120, status: 'paid', customer: { name: 'Ana Beridze', phone: null }, items: [{ sku: 'LAMP-02', price: 48.5 }], note: 'Please ring twice, the bell is quiet and the door is heavy.' }
export const CODE = `import { useState } from 'react'\n\nfunction Pier({ boats = 2 }) {\n  // Only those that still leave today.\n  return <Row open>{boats}</Row>\n}`
const menu = <><GlassUserMenuAccounts value="a" accounts={[{ value: 'a', ...ana }, { value: 'b', name: 'Work', email: 'ana@work.example' }]} /><GlassMenuSeparator /><GlassMenuItem>Settings</GlassMenuItem><GlassMenuItem>Sign out</GlassMenuItem></>
export const P: Record<string, () => any> = {
  user: () => <div><GlassUserMenu user={ana}>{menu}</GlassUserMenu> <GlassUserMenu details user={ana}>{menu}</GlassUserMenu> <GlassUserMenu details variant="plain" size="lg" user={ana}>{menu}</GlassUserMenu></div>,
  joy: () => <div><GlassJoystick label="Look around the room" /> <GlassJoystick size="sm" aria-label="b" /></div>,
  code: () => <GlassCodeEditor title="pier.tsx" lang="tsx" defaultValue={CODE} problems={[{ line: 5, message: 'Row is not known here' }]} />,
  codew: () => <GlassCodeEditor aria-label="w" wrap lang="tsx" defaultValue={CODE} />,
  lead: () => <GlassLeaderboard aria-label="Week" podium max={5} items={People} />,
  lyr: () => <GlassLyrics className="h-72" value={5} onValueChange={() => {}} lines={[{ time: 0, text: 'The last tram leaves at two', translation: 'Die letzte Bahn geht um zwei' }, { time: 4.8, text: 'With nobody but you' }, { time: 9.6, text: '' }, { time: 14, text: 'Rain writes on every pane' }]} />,
  org: () => <GlassOrgChart aria-label="House" items={House} defaultValue="tom" />,
  mag: () => <GlassMagnifier className="aspect-[3/2] w-60" rest={{ x: 35, y: 40 }}><img src={pic()} alt="town" /></GlassMagnifier>,
  lock: () => <div className="relative h-[480px] w-72 overflow-clip rounded-[40px]"><p>Under</p><GlassLockScreen inline time={new Date(2026, 9, 16, 9, 41)} wallpaper={pic()} check={() => false}><GlassItemGroup><GlassItem title="Ana Beridze" description="The jeep leaves at six" meta="2 min" /></GlassItemGroup></GlassLockScreen></div>,
  calc: () => <GlassCalculator defaultValue={1234.5} />,
  hot: () => <GlassHotspots className="w-72"><img src={pic()} width={600} height={400} alt="boat" className="w-full" /><GlassHotspot x={42} y={30} label="Sail"><GlassPopoverTitle>Sail</GlassPopoverTitle><GlassPopoverDescription>Cotton, sewn by hand in Batumi.</GlassPopoverDescription></GlassHotspot><GlassHotspot x={80} y={70} label="Two" mark="2" /></GlassHotspots>,
  tilt: () => <GlassTiltCard className="w-72 p-5"><h3 className="text-lg font-semibold">Night boat</h3><p>From Batumi at ten.</p><GlassTiltLayer><b>Seat 12</b></GlassTiltLayer></GlassTiltCard>,
  json: () => <GlassJsonViewer title="order.json" search="Search" defaultExpanded={2} data={Data} />,
}
