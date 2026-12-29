import { GlassMaskedInput } from '@/components/liquid-glass/glass-masked-input'
const w = window as any
const S = (props: any) => <GlassMaskedInput aria-label="Text" onValueChange={(v, d) => { w.v = [v, d.text, d.complete] }} {...props} />
export const Plate = () => <S mask="@@-###-@@" uppercase defaultValue="AB193CD" />
export const Serial = () => <S mask="SN-####-####" defaultValue="20261234" />
export const Zip = () => <S mask={['#####', '#####-####']} defaultValue="941031234" />
export const Tax = () => <S mask="##-#######" defaultValue="123456789" />
export const Month = () => <S mask="##/####" placeholder="MM/YYYY" defaultValue="122026" />
export const Mac = () => <S mask="hh:hh:hh:hh:hh:hh" tokens={{ h: /[0-9a-f]/i }} uppercase defaultValue="3C22FB001122" />
