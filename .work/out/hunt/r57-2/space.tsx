import { useState } from 'react'
import { useShortcut } from '@ui-sdk/react/shortcuts'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassShortcutRecorder } from '@/components/liquid-glass/glass-shortcut-recorder'
import { Switch } from '@/components/liquid-glass/controls/Switch'
const App = ({ careful }: { careful?: boolean }) => { const [keys, setKeys] = useState('space'), [play, setPlay] = useState(0), [next, setNext] = useState(0), [on, setOn] = useState(false)
  useShortcut(keys, () => setPlay((n) => n + 1), careful ? { when: () => !document.activeElement?.matches('button, [role=button], summary, input, select') } : {})
  return <div className="flex flex-col items-start gap-4 p-8"><GlassShortcutRecorder bare aria-label="Play and pause" value={keys} onValueChange={setKeys} /><GlassButton onClick={() => setNext(next + 1)}>Next song</GlassButton><Switch label="Loud" checked={on} onChange={setOn} /><p id="o">play {play} next {next} loud {String(on)}</p></div> }
export const Plain = () => <App />
export const Careful = () => <App careful />
