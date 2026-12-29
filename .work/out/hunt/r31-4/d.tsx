import { useState } from 'react'
import { GlassAnalogClock } from '@/components/liquid-glass/glass-analog-clock'
import { GlassBarcodeScanner } from '@/components/liquid-glass/glass-barcode-scanner'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassFontPicker } from '@/components/liquid-glass/glass-font-picker'
import { GlassHeatmap, GlassHeatmapDays } from '@/components/liquid-glass/glass-heatmap'
import { GlassShortcutRecorder } from '@/components/liquid-glass/glass-shortcut-recorder'
const rows = ['Oak', 'Elm'], columns = ['8', '9', '10', '11'], data = [[1, 2, 3, 4], [5, 6, 7, 8]]
/** `asked`: what a developer writes first; `kept`: the last cell kept by the page. */
export const Book = () => { const [at, set] = useState<any>(null), [last, keep] = useState<any>(null), [n, book] = useState<string[]>([]); return <div className="w-80"><GlassHeatmap aria-label="g" rows={rows} columns={columns} data={data} onActiveChange={(x) => { set(x); if (x) keep(x) }} /><GlassButton onClick={() => book((a) => [...a, at ? 'cell' : 'none'])}>Asked</GlassButton><GlassButton onClick={() => book((a) => [...a, last ? 'cell' : 'none'])}>Kept</GlassButton><output id="n">{n.join()}</output></div> }
export const Old = () => { const [k, set] = useState('mod+j'), [v, setV] = useState(''); return <div className="grid gap-4"><form><GlassShortcutRecorder aria-label="k" name="k" value={k} defaultValue="mod+k" onValueChange={set} /><button type="reset">Reset</button><output id="k">{k}</output></form><GlassBarcodeScanner className="max-w-xs" detector={{ detect: async () => [] }} onScan={(c) => setV(c.value)} /><output id="v">{v}</output><GlassHeatmapDays locale="ar" aria-label="d" data={[{ date: '2026-10-12', value: 5 }, { date: '2026-12-01', value: 2 }]} /><header className="flex justify-between"><b>x</b><GlassAnalogClock seconds size="sm" /></header><GlassFontPicker aria-label="f" defaultValue="System Mono" /></div> }
