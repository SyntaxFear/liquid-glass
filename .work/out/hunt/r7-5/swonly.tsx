// @ts-nocheck
import * as React from 'react'
import { Switch } from '@/components/liquid-glass/controls/Switch'
const say = (k) => window.log.push(k)
export const SCENES = { settings: () => <div className="p-4" style={{ height: 2600 }}>{Array.from({ length: 24 }, (_, i) => <div key={i} className="flex h-14 items-center justify-between border-b"><span>{'Setting ' + i}</span><Switch aria-label={'S' + i} onChange={(on) => say('S' + i + ' ' + on)} /></div>)}</div> }
