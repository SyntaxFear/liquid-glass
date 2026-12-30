import { useState } from 'react'
import { GlassNavbar, GlassNavbarBrand } from '@/components/liquid-glass/glass-navbar'
import { all, acts, song, photos, json, skills } from './kit'
const w = () => (typeof window === 'undefined' ? {} : window) as any
const [User, Apps, Weather, Wheel, List, Radial, Talk, View, Radar, Heat, Json, Land, Flip] = ['user', 'apps', 'weather', 'wheel', 'list', 'radial', 'talk', 'view', 'radar', 'heat', 'json', 'land', 'flip'].map((k) => all[k][0])
const list = Array.from({ length: 8 }, (_, i) => song('n' + i, 20, i))
/** `end`: the state the first one is brought to by hand. */
const Home = ({ end }: { end?: boolean }) => <main className="flex min-h-screen flex-col gap-5 bg-gradient-to-br from-[#12324f] to-[#5b2350] p-4 text-white">
  <div className="flex items-center justify-between"><Apps {...all.apps[1]} apps={Array.from({ length: 5 }, (_, i) => ({ value: 'v' + i, label: 'App ' + i, color: `hsl(${i * 60} 70% 45%)` }))} value={undefined} defaultValue={end ? 'v4' : 'v0'} /><User user={{ name: 'Ana Beridze', email: 'ana@example.com' }}>{all.user[2]}</User></div>
  <Weather variant="glass" place="Lisbon" temperature={16} condition="cloudy" hours={all.weather[1].hours} />
  <div className="flex items-center justify-between"><Wheel aria-label="Row" intro={false} options={Array.from({ length: 12 }, (_, i) => 'Row ' + i)} defaultValue={end ? 'Row 11' : 'Row 0'} /><Radial label="Insert" items={acts} /></div>
</main>
export const Used = () => <Home />
export const Fresh = () => <Home end />
export const Desk = () => <main className="flex min-h-screen flex-col gap-5 bg-stage p-4"><Heat {...all.heat[1]} /><Radar {...all.radar[1]} /><List tracks={list} className="h-96 w-full" /><Land defaultValue="GE" aria-label="Country" /></main>
void [Talk, View, Json, Flip, GlassNavbar, GlassNavbarBrand, photos, json, skills, useState, w]
