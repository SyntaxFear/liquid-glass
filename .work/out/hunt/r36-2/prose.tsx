import { GlassProse } from '@/components/liquid-glass/glass-typography'
import * as A from './a'
const In = (C: any) => () => <GlassProse className="max-w-none!"><C /></GlassProse>
const Off = (C: any) => () => <div className="glass-off"><C /></div>
export const P = In(A.Poll), POff = Off(A.Poll), V = In(A.Viewer), VOff = Off(A.Viewer), T = In(A.Treemap), TOff = Off(A.Treemap), B = In(A.Booking), BOff = Off(A.Booking), C = In(A.Candles), COff = Off(A.Candles), S = In(A.Scatter), SOff = Off(A.Scatter), F = In(A.Footer), FOff = Off(A.Footer), L = In(A.VirtualList), LOff = Off(A.VirtualList), R = In(A.ResultPage), ROff = Off(A.ResultPage), K = In(A.Keypad), KOff = Off(A.Keypad), Y = In(A.Keyboard), YOff = Off(A.Keyboard), X = In(A.Scanner), XOff = Off(A.Scanner), W = In(A.Cascader), WOff = Off(A.Cascader), Z = In(A.TimeZone), ZOff = Off(A.TimeZone), M = In(A.Like), MOff = Off(A.Like)
export const None = () => <div className="pointer-events-none"><div className="pointer-events-auto w-fit"><A.TimeZone /></div><p className="h-60" /><div className="pointer-events-auto w-fit"><A.Cascader /></div></div>
