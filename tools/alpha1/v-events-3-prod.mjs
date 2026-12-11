import fs from 'fs'; import { eventsByDay } from './classify.mjs' // V-events-3 (Copilot R-017B-1): production classifier on the saved fallback items
const [fbFile, hol, DAY] = process.argv.slice(2)
const H = new Set(JSON.parse(fs.readFileSync(hol)))
const add = (d, n) => new Date(Date.parse(d + 'T00:00:00Z') + n * 864e5).toISOString().slice(0, 10)
const td = []; for (let d = add(DAY, -40); d <= add(DAY, 10); d = add(d, 1)) { const w = new Date(d + 'T00:00:00Z').getUTCDay(); if (w && w !== 6 && !H.has(d)) td.push(d) }
const fb = JSON.parse(fs.readFileSync(fbFile))
const ev = eventsByDay(fb.items, td).get(DAY) ?? new Map()
const t1 = [], t2 = []; for (const [s, f] of ev) { if (f.tier1) t1.push(s); else if (f.tier2) t2.push(s) }
fs.writeFileSync('v-events-3-prod.json', JSON.stringify({ tier1: t1.sort(), tier2: t2.sort(), td }))
console.log('prod', t1.length, t2.length)
