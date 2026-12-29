import { useState } from 'react'
import { GlassLeaderboard } from '@/components/liquid-glass/glass-leaderboard'
const all = ['Ana', 'Bo', 'Cy', 'Di']
export const Monday = () => { const [n, s] = useState(1); return <div className="max-w-md"><GlassLeaderboard aria-label="This week" podium items={all.map((name, i) => ({ id: name, name, score: i < n ? 10 + i * 5 : null }))} /><button onClick={() => s(n + 1)}>Next</button></div> }
