import { useState } from 'react'
import { GlassVideoPlayer } from '@/components/liquid-glass/glass-video-player'
import { GlassAudioPlayer } from '@/components/liquid-glass/glass-audio-player'
const W: any = typeof window === 'undefined' ? {} : window
const M = typeof location === 'undefined' ? '' : new URLSearchParams(location.search).get('m') ?? W.M ?? ''
const at = (f: string) => (W.M ?? M) + f
const pic = (w = 800, h = 600, c = '#c8402f') => 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><path fill="#cfe3ee" d="M0 0h${w}v${h}H0z"/><path fill="${c}" d="M${w / 8} ${h / 2}h${w / 2}v${h / 3}H${w / 8}z"/></svg>`)
const clear = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="800" height="450"><circle cx="400" cy="225" r="150" fill="#c8402f"/></svg>')
const vtt = (t: string) => 'data:text/vtt,' + encodeURIComponent(`WEBVTT\n\n00:00.000 --> 00:05.000\n${t} one\n\n00:05.000 --> 00:19.000\n${t} <i>two</i>\n`)
const V = (p: any) => <GlassVideoPlayer id="v" muted crossOrigin="anonymous" src={at('v.webm')} label="Film" {...p} />
const all: any = {
  cap: () => <V poster={pic()}><track kind="captions" srcLang="en" label="English" src={vtt('Hello')} default /><track kind="captions" srcLang="tr" label="Türkçe" src={vtt('Merhaba')} /></V>,
  posters: () => <div className="grid w-full gap-4">{[['none', undefined], ['same', pic(800, 450)], ['tall', pic(400, 900)], ['clear', clear], ['missing', './nope.png']].map(([n, p]: any) => <div key={n}><b>{n}</b><V id={'v-' + n} poster={p} /></div>)}</div>,
  auto: () => <div className="grid w-full gap-4">{[['none', undefined], ['tall', pic(400, 900)], ['clear', clear], ['missing', './nope.png']].map(([n, p]: any) => <div key={n}><b>{n}</b><V id={'v-' + n} autoPlay loop poster={p} /></div>)}</div>,
  list: () => { const [i, s] = useState(0); const L = ['v.webm', 'w.webm', 'gone.webm', 'v.webm']; return <div className="w-full"><V src={at(L[i])} poster={[pic(), pic(400, 900, '#2f6f8f'), pic(800, 450, '#2f8f5f'), undefined][i]} onEnded={() => s(1)} autoPlay={W.auto} />{L.map((l, k) => <button key={k} id={'n' + k} onClick={() => s(k)}>{k} </button>)}</div> },
  slow: () => <V src={at('slow.webm')} preload="none" poster={pic(800, 450)} />,
  narrow: () => <V className="w-72" poster={pic()}><track kind="captions" srcLang="en" label="English" src={vtt('Hello')} /></V>,
  aud: () => { const [i, s] = useState(0); const L = ['a.wav', 'b.wav', 'gone.wav']; return <div className="grid w-full gap-4"><GlassAudioPlayer id="a" muted variant="card" title={'Song ' + i} src={at(L[i])} onNext={() => s((i + 1) % 3)} onPrevious={() => s((i + 2) % 3)} onEnded={() => s(1)} /><GlassAudioPlayer id="a2" muted src={at('a.wav')} label="Note" /></div> },
}
export default all
