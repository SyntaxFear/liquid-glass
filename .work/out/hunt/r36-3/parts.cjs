const fs = require('fs')
const LIST = (process.env.C || 'follow,share,stack,pdf,eq,radar,transfer,testimonial,plate,radial,battery,gauge,clock,top,progress').split(',')
const HANDS = { right: 'text-right', justify: 'text-justify', italic: 'italic', under: 'underline', track: 'tracking-widest', break: 'break-all', loose: 'leading-loose', big: 'text-3xl', pre: 'whitespace-pre', black: 'font-black', sum: 'text-right italic underline tracking-widest break-all leading-loose text-3xl select-none' }
const H = process.env.H ? process.env.H.split(',') : Object.keys(HANDS)
const measure = (p) => p.evaluate(() => {
  const out = {}, root = document.querySelector('[role=dialog]') ?? document.querySelector('[data-hand]'); let n = 0
  const o = document.querySelector('[data-hand]').getBoundingClientRect()
  for (const el of root.querySelectorAll('*')) { n++; const r = el.getBoundingClientRect(); if (!r.width || el.closest('.sr-only')) continue
    const own = [...el.childNodes].filter((x) => x.nodeType === 3 && x.data.trim()).map((x) => x.data).join('').slice(0, 24); const s = getComputedStyle(el)
    let words = null; if (own) { const g = document.createRange(); g.selectNodeContents(el); const b = g.getBoundingClientRect(); words = [b.left - r.left, b.right - r.right, b.bottom - r.bottom].map(Math.round) }
    out[n + el.tagName + (own ? ' "' + own + '"' : '')] = { r: [r.left - o.left, r.top - o.top, r.width, r.height].map((x) => Math.round(x)), own, words, fs: s.fontSize, lh: s.lineHeight, cut: el.scrollWidth > el.clientWidth + 1 && s.overflowX !== 'visible' && s.display !== 'inline' }
  } return out })
module.exports = async ({ open, ok, settle }) => {
  const p = await open('parts/Stage', { nogl: !process.env.GL, width: 900, height: 900, theme: process.env.THEME })
  for (const c of LIST) {
    const go = async (o) => { await p.evaluate(([c, o]) => window.put(c, o), [c, o]); await settle(p, c === 'share' ? 900 : 550); if (/top|progress/.test(c)) { await p.evaluate(() => (document.querySelector('[data-long]').scrollTop = 600)); await settle(p, 400) } }
    await go(''); const was = await measure(p); if (process.env.SHOT) await p.screenshot({ path: `${__dirname}/s-${c}-plain.png` })
    for (const h of H) { await go(HANDS[h] ?? h); const now = await measure(p); const d = []
      for (const k in was) { const a = was[k], b = now[k]; if (!b) { d.push(`gone ${k}`); continue } const e = a.r.map((x, i) => b.r[i] - x); const bits = []; if (e.some((x) => Math.abs(x) > 2)) bits.push('box ' + a.r + ' -> ' + b.r); if (a.own && a.fs !== b.fs) bits.push(`fs ${a.fs}->${b.fs}`); if (a.own && a.lh !== b.lh) bits.push(`lh ${a.lh}->${b.lh}`); if (b.cut && !a.cut) bits.push('CUT'); if (a.words && a.words.some((x, i) => Math.abs(x - b.words[i]) > 2)) bits.push('words ' + a.words + ' -> ' + b.words); if (bits.length && (a.own || /CUT/.test(bits))) d.push(k + ': ' + bits.join('; ')) }
      console.log(`## ${c} ${h}: ${d.length}`); d.slice(0, +process.env.MAX || 6).forEach((x) => console.log('   ' + x)); if (process.env.SHOT) await p.screenshot({ path: `${__dirname}/s-${c}-${h}.png` }) }
  } await p.done() }
