import { GlassMaskedInput } from '@/components/liquid-glass/glass-masked-input'
export const Plate = () => <GlassMaskedInput aria-label="Plate" mask="@@-###-@@" uppercase defaultValue="AB123CD" />
export const Tax = () => <GlassMaskedInput aria-label="Plate" mask="##-#######" defaultValue="123456789" />
