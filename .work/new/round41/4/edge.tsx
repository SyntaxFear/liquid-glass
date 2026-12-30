import { useState } from 'react'
import { all } from './parts'
/** Every part of the list that fills its place, in a phone's page with p-4, or in a centred column. */
export const Page = () => { const [[c, k, box], set] = useState(['', 'lyrics', '']); (window as any).put = (c: string, k: string, box = '') => set([c, k, box]); const F = all[k][1]
  return <main><div className={box} data-box=""><F key={c + k + box} className={c} data-c="" /></div></main> }
export const None = () => <i className="max-md:mx-4 sm:mx-6 md:mx-8 -mx-4 md:mx-0 max-md:fixed max-md:inset-x-4 max-md:bottom-4 fixed inset-x-4 bottom-4 md:static" />
