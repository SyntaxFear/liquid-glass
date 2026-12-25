'use server'
import { revalidatePath } from 'next/cache'
let saved = { name: 'Mina', city: 'b', on: true }
export async function read() { return saved }
export async function save(_: any, data: FormData) { await new Promise((r) => setTimeout(r, 1200)); const v = { name: String(data.get('name')), city: String(data.get('city')), on: data.get('on') === 'on', due: data.get('due'), price: data.get('price') }; if (v.name === 'taken') return { error: 'taken', v }; saved = v as any; revalidatePath('/', 'layout'); return { ok: true, v } }
