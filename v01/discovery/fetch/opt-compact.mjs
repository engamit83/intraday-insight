// opt-compact.mjs - V0.1 Track C (S12): builds v01\discovery\data\opt-compact.csv from the downloaded F&O bhavcopies (STOCK OPTIONS only):
// date, symbol, contracts (sum all strikes/expiries/CE+PE), oi (shares), chg_oi, call_oi, put_oi. Rebuilt only when new files exist.
// Reads only v01\discovery\data\fo\*.zip; writes only opt-compact.csv. Handles both NSE formats (old FUTSTK/OPEN_INT/CHG_IN_OI, new UDiFF STF/OpnIntrst/ChngInOpnIntrst).
import fs from 'node:fs'; import path from 'node:path'; import zlib from 'node:zlib'; import { fileURLToPath } from 'node:url'
const here = path.dirname(fileURLToPath(import.meta.url)); const dir = path.join(here, '..', 'data', 'fo'); const out = path.join(here, '..', 'data', 'opt-compact.csv')
const files = fs.readdirSync(dir).filter((f) => /^\d{4}-\d\d-\d\d\.zip$/.test(f)).sort()
if (fs.existsSync(out) && fs.statSync(out).mtimeMs > Math.max(...files.map((f) => fs.statSync(path.join(dir, f)).mtimeMs))) process.exit(0)
const unzip1 = (b) => { // first entry of a zip (local file header)
  if (b.readUInt32LE(0) !== 0x04034b50) throw new Error('not zip'); const method = b.readUInt16LE(8); let csize = b.readUInt32LE(18); const nlen = b.readUInt16LE(26), xlen = b.readUInt16LE(28), start = 30 + nlen + xlen
  if (csize === 0 || csize === 0xffffffff) { // size in central directory
    const eocd = b.lastIndexOf(Buffer.from([0x50, 0x4b, 0x05, 0x06])); const cd = b.readUInt32LE(eocd + 16); csize = b.readUInt32LE(cd + 20) }
  const data = b.subarray(start, start + csize); return method === 0 ? data : zlib.inflateRawSync(data) }
const split = (line) => { const r = []; let cur = '', q = false; for (const ch of line) { if (ch === '"') q = !q; else if (ch === ',' && !q) { r.push(cur); cur = '' } else cur += ch } r.push(cur); return r.map((s) => s.trim()) }
const rows = ['date,symbol,contracts,oi,chg_oi,call_oi,put_oi']; let bad = 0
for (const f of files) {
  const d = f.slice(0, 10)
  try {
    const t = unzip1(fs.readFileSync(path.join(dir, f))).toString('latin1').split(/\r?\n/).filter(Boolean); const h = split(t[0]).map((s) => s.toUpperCase())
    const nw = h.includes('FININSTRMTP'); const I = (n) => h.indexOf(n)
    const c = nw ? { tp: I('FININSTRMTP'), sym: I('TCKRSYMB'), ot: I('OPTNTP'), vol: I('TTLTRADGVOL'), oi: I('OPNINTRST'), ch: I('CHNGINOPNINTRST'), want: 'STO', key: ',STO,' }
                 : { tp: I('INSTRUMENT'), sym: I('SYMBOL'), ot: I('OPTION_TYP'), vol: I('CONTRACTS'), oi: I('OPEN_INT'), ch: I('CHG_IN_OI'), want: 'OPTSTK', key: 'OPTSTK,' }
    const m = new Map()
    for (const line of t.slice(1)) { if (!line.includes(c.key)) continue; const v = split(line); if (v[c.tp] !== c.want) continue
      const s = v[c.sym]; const o = m.get(s) ?? { n: 0, oi: 0, ch: 0, ce: 0, pe: 0 }; const oi = +v[c.oi] || 0
      o.n += +v[c.vol] || 0; o.oi += oi; o.ch += +v[c.ch] || 0; if (v[c.ot] === 'CE') o.ce += oi; else if (v[c.ot] === 'PE') o.pe += oi
      m.set(s, o) }
    for (const [s, o] of m) rows.push([d, s, o.n, o.oi, o.ch, o.ce, o.pe].join(','))
  } catch { bad++ }
}
fs.writeFileSync(out, rows.join('\n') + '\n'); fs.appendFileSync(path.join(here, '..', 'data', 'fo-log.txt'), `[opt-compact] ${files.length} files, ${rows.length - 1} rows, ${bad} unreadable\n`)
