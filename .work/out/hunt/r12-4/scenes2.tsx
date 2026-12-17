import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
;(window as any).K_toast = toast
export const Toasts = () => <GlassToaster />
