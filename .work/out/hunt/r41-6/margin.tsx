import { wide } from './kit'
const Row = ({ c }: { c: string }) => <>{Object.entries(wide).map(([k, C]) => <div key={k} data-k={k}><C className={c} /></div>)}</>
export const Beside = () => <Row c="lg:ml-64" />
export const Edge = () => <Row c="-mx-4 md:mx-0" />
export const Foot = () => <Row c="md:mx-4" />
