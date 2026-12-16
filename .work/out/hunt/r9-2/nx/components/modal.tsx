'use client'
import { useRouter } from 'next/navigation'
import type { ReactNode } from 'react'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogFooter, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
export function Modal({ title, children }: { title: string; children?: ReactNode }) { const router = useRouter(); return <GlassDialog defaultOpen onOpenChange={(open) => { if (!open) router.back() }}><GlassDialogContent><GlassDialogTitle>{title}</GlassDialogTitle>{children}<GlassDialogFooter><GlassDialogClose>Close</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog> }
