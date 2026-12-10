// @ts-nocheck
import * as React from 'react'
import * as T from './things'
import { KINDS } from '../../src/docs/kinds'
export * from './boxes'
export const Check = () => { const all = KINDS.flatMap((k) => k.pages), mine = T.THINGS.map((x) => x[0]); window.__things = T.THINGS.map((x) => [x[0], x[2]]); return <pre id="chk">{JSON.stringify({ all: all.length, mine: mine.length, missing: all.filter((x) => !mine.includes(x)), extra: mine.filter((x) => !all.includes(x)) })}</pre> }
