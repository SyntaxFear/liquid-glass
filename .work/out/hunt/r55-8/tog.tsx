'use client'
import { useState } from 'react'
import { RadioGroup } from '@/components/liquid-glass/controls/RadioGroup'
import { Switch } from '@/components/liquid-glass/controls/Switch'
export function Tog(){const [v,s]=useState('two'),[c,sc]=useState(true);return <div className="p-10"><RadioGroup label="Sides" value={v} onChange={s} options={[{value:'one',label:'One side'},{value:'two',label:'Both sides'}]} /><Switch label="Colour" checked={c} onChange={sc} /><output>{v+c}</output></div>}
