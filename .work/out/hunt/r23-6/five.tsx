import { type ReactNode } from 'react'
import { Shop, Dock, Sankey, Tree, Calls, Draw } from './two'
const Tall = ({ children }: { children: ReactNode }) => <div className="h-[2500px] overflow-x-clip pt-40">{children}</div>
export const TShop = () => <Tall><Shop /></Tall>
export const TDock = () => <Tall><Dock /></Tall>
export const TSankey = () => <Tall><Sankey /></Tall>
export const TTree = () => <Tall><Tree /></Tall>
export const TCalls = () => <Tall><Calls /></Tall>
export { Draw, Dock, Sankey, Tree, Calls, Shop }
export const TPlain = () => <Tall><p>Plain</p></Tall>
