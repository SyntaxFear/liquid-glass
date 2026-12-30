import { GlassCodeEditor } from '@/components/liquid-glass/glass-code-editor'
import { GlassDrawingCanvas } from '@/components/liquid-glass/glass-drawing-canvas'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { GlassLeaderboard } from '@/components/liquid-glass/glass-leaderboard'
import { GlassPlaylist } from '@/components/liquid-glass/glass-playlist'
import { GlassShoppingCart } from '@/components/liquid-glass/glass-shopping-cart'
const url = '', dirty = false
export const Center = () => <section className="mx-auto max-w-md p-4 text-center text-neutral-900 dark:text-white"><h2 className="text-2xl font-semibold">This week</h2>
  <div data-n="lead"><GlassLeaderboard items={[{ id: 'a', name: 'Ana Beridze', score: 9, description: 'Tbilisi' }, { id: 'b', name: 'Jo', score: 8, href: '#', description: 'Oslo' }, { id: 'c', name: 'Mina Sato', score: 7, me: true }]} /></div>
  <div data-n="cart"><GlassShoppingCart items={[{ id: 'a', title: 'Enamel mug', description: 'Sea blue', price: 3 }]} onQuantityChange={() => {}} /></div>
  <div data-n="play"><GlassPlaylist tracks={[{ id: 'a', title: 'Tram', artist: 'Loma', src: '', duration: 9 }]} /></div>
  <div data-n="item"><GlassItemGroup><GlassItem title="Wi-Fi" description="On" /><GlassItem title="Sound" description="Off" onClick={() => {}} actions={<button>x</button>}><i>under</i></GlassItem></GlassItemGroup></div></section>
export const Link = () => <main className="max-w-sm p-4"><GlassLeaderboard items={[{ id: 'd', name: 'Ana', score: 6, href: '#ana', description: <a href="#club" className="underline">FC Dinamo</a> }]} /></main>
export const None = () => <main className="flex max-w-sm flex-col gap-4 p-4"><GlassDrawingCanvas>{url && <img src={url} alt="" />}</GlassDrawingCanvas><GlassCodeEditor title={dirty && 'Not saved'} defaultValue="a" /></main>
export const Step = () => <main className="max-w-sm p-4"><GlassLeaderboard podium items={[{ id: 'a', name: 'Ana', score: 60, href: '#ana', description: 'Tbilisi' }, { id: 'b', name: 'Bo', score: 50, href: '#bo', description: <a href="#club">Club</a>, change: 1 }]} /></main>
