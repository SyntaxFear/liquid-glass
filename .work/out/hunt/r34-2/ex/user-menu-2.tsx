'use client'

import { useState } from 'react'

import { GlassMenuItem, GlassMenuSeparator } from '@/components/liquid-glass/glass-menu'
import { GlassUserMenu, GlassUserMenuAccounts } from '@/components/liquid-glass/glass-user-menu'

const accounts = [
  { value: 'studio', name: 'Mateo Silva', email: 'mateo@studio.example' },
  { value: 'home', name: 'Mateo Silva', email: 'mateo@home.example' },
  { value: 'club', name: 'Rowing Club', email: 'boats@club.example' },
]

// The name beside the picture (`details`), and three accounts to go over to. The head is left out: who is
// signed in is on the button already, and marked in the list. Two have the same name, so the email tells them apart.
export default function Demo() {
  const [account, setAccount] = useState('studio')
  return (
    <div className="flex h-[24rem] w-full items-start justify-center pt-6">
      <GlassUserMenu details head={false} size="lg" align="center" user={accounts.find(({ value }) => value === account)}>
        <GlassUserMenuAccounts accounts={accounts} value={account} onValueChange={setAccount} />
        <GlassMenuSeparator />
        <GlassMenuItem>Add an account</GlassMenuItem>
        <GlassMenuItem>Sign out</GlassMenuItem>
      </GlassUserMenu>
    </div>
  )
}
