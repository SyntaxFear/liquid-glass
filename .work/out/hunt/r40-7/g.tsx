import { all, ICONS } from './most'
export const A = () => <div className="grid gap-6">{['footerglass', 'hold', 'holdsoft', 'holdicon', 'stack', 'joystick', 'gauge'].map((k) => <div key={k}>{all[k]('')}</div>)}</div>
export const B = () => <div className="grid justify-items-start gap-6">{['keypad', 'iconpicker', 'month', 'masked', 'island'].map((k) => <div className="w-full" key={k}>{all[k]('')}</div>)}</div>
export const C = () => <div className="grid gap-6">{['testimonial', 'plate', 'tglass', 'hotspots', 'cart'].map((k) => <div key={k}>{all[k]('')}</div>)}</div>
