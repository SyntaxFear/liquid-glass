import { useState } from 'react'
import { all } from './kit'
// Each part in a place of its own; the class is put from outside.
export const One = () => { const [c, set] = useState(''); const [box, setBox] = useState(''); (window as any).put = (a: string, b: string) => (set(a), setBox(b))
  return <div>{Object.entries(all).map(([k, [C, p, kids]]) => <div key={k + c + box} data-k={k} className={`relative mb-3 w-full ${box}`}><C {...p} className={c}>{kids}</C>{box && <i className="shrink-0">x</i>}</div>)}</div> }
// hidden sm:flex sm:w-80 h-72 items-center w-full px-4 pt-10 p-6 w-40 max-w-24 border-2 -mx-2 absolute top-4 right-4 fixed bottom-4 inset-x-4 sticky self-end col-span-2 ml-auto grow
