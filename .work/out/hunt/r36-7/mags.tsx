import { GlassMagnifier } from '@/components/liquid-glass/glass-magnifier'
import { pic } from './parts'
const M = (o: any) => <GlassMagnifier label="A" rest={{ x: 70, y: 40 }} className="aspect-[3/2] w-80" {...o}><img src={pic()} alt="" /></GlassMagnifier>
export const All = () => <div className="grid grid-cols-3 gap-4">{['', 'scale-90', 'scale-50', 'scale-110', '-scale-x-100', '[zoom:0.8]'].map((c) => <div key={c} className={c}><M /></div>)}<div className="scale-75"><M detail={pic('#336633')} /></div></div>
