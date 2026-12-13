// fo-compact.mjs - V0.1 Track C: builds v01\discovery\data\fo-compact.csv from the downloaded F&O bhavcopies (STOCK FUTURES only):
// date, symbol, oi (sum over all expiries), chg_oi (sum), near_close, near_prev (near-month futures close / previous close). Rebuilt when new files exist.
// Reads only v01\discovery\data\fo\*.zip; writes only fo-compact.csv. Handles both NSE formats (old FUTSTK/OPEN_INT/CHG_IN_OI, new UDiFF STF/OpnIntrst/ChngInOpnIntrst).
import fs from 'node:fs'; import path from 'node:path'; import zlib from 'node:zlib'; import { fileURLToPath } from 'node:url'
const here = path.dirname(fileURLToPath(import.meta.url)); const dir = path.join(here, '..', 'data', 'fo'); const out = path.join(here, '..', 'data', 'fo-compact.csv')
const files = fs.readdirSync(dir).filter((f) => /^\d{4}-\d\d-\d\d\.zip$/.test(f)).sort()
if (fs.existsSync(out) && fs.statSync(out).mtimeMs > Math.max(...files.map((f) => fs.statSync(path.join(dir, f)).mtimeMs))) process.exit(0)
const unzip1 = (b) => { // first entry of a zip (local file header)
  if (b.readUInt32LE(0) !== 0x04034b50) throw new Error('not zip'); const method = b.readUInt16LE(8); let csize = b.readUInt32LE(18); const nlen = b.readUInt16LE(26), xlen = b.readUInt16LE(28), start = 30 + nlen + xlen
  if (csize === 0 || csize === 0xffffffff) { // size in central directory
    const eocd = b.lastIndexOf(Buffer.from([0x50, 0x4b, 0x05, 0x06])); const cd = b.readUInt32LE(eocd + 16); csize = b.readUInt32LE(cd + 20) }
  const data = b.subarray(start, start + csize); return method === 0 ? data : zlib.inflateRawSync(data) }
const split = (line) => { const r = []; let cur = '', q = false; for (const ch of line) { if (ch === '"') q = !q; else if (ch === ',' && !q) { r.push(cur); cur = '' } else cur += ch } r.push(cur); return r.map((s) => s.trim()) }
const rows = ['date,symbol,oi,chg_oi,near_close,near_prev,near_expiry']; let bad = 0
for (const f of files) {
  const d = f.slice(0, 10)
  try {
    const t = unzip1(fs.readFileSync(path.join(dir, f))).toString('latin1').split(/\r?\n/).filter(Boolean); const h = split(t[0]).map((s) => s.toUpperCase())
    const nw = h.includes('FININSTRMTP'); const I = (n) => h.indexOf(n)
    const c = nw ? { tp: I('FININSTRMTP'), sym: I('TCKRSYMB'), exp: I('XPRYDT'), oi: I('OPNINTRST'), ch: I('CHNGINOPNINTRST'), cl: I('CLSPRIC'), pc: I('PRVSCLSGPRIC'), want: 'STF' }
                 : { tp: I('INSTRUMENT'), sym: I('SYMBOL'), exp: I('EXPIRY_DT'), oi: I('OPEN_INT'), ch: I('CHG_IN_OI'), cl: I('CLOSE'), pc: -1, want: 'FUTSTK' }
    const m = new Map()
    for (const line of t.slice(1)) { const v = split(line); if (v[c.tp] !== c.want) continue
      const s = v[c.sym], e = new Date(v[c.exp]).getTime() || Date.parse(v[c.exp]); const o = m.get(s) ?? { oi: 0, ch: 0, near: null }
      o.oi += +v[c.oi] || 0; o.ch += +v[c.ch] || 0
      if (!o.near || e < o.near.e) o.near = { e, cl: +v[c.cl], pc: c.pc >= 0 ? +v[c.pc] : NaN, x: v[c.exp] }
      m.set(s, o) }
    for (const [s, o] of m) rows.push([d, s, o.oi, o.ch, o.near.cl, Number.isFinite(o.near.pc) ? o.near.pc : '', o.near.x].join(','))
  } catch { bad++ }
}
fs.writeFileSync(out, rows.join('\n') + '\n'); fs.appendFileSync(path.join(here, '..', 'data', 'fo-log.txt'), `[compact] ${files.length} files, ${rows.length - 1} rows, ${bad} unreadable\n`)
