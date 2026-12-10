// dashboard.mjs - V0.1 end-of-day dashboard (R-017, approved by Copilot 8 Dec 22:30). Infrastructure only - reads the day's V0.1 files, changes nothing.
// Writes data\dashboard-DAY.html and data\dashboard-DAY.json. Runs at the end of the 15:40 exit-shadow replay (last step of the day), or by hand: node dashboard.mjs DAY
// Shows: process log + crashes, config check, events (API list, fallback list - record only), engine ranking live vs replay (V5.1: top-20, events, candidates),
// Alpha #1 trades live vs replay (V5), exit shadow live vs replay, and the V6 criteria as PASS/FAIL.
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url'
const here = path.dirname(fileURLToPath(import.meta.url))
const rd = (f) => { try { return fs.readFileSync(f, 'utf8') } catch { return null } }
const js = (f) => { try { return JSON.parse(fs.readFileSync(f, 'utf8')) } catch { return null } }
const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const csvRows = (txt) => { if (!txt) return null; const [h, ...r] = txt.trim().split(/\r?\n/); const c = h.split(','); return r.filter(Boolean).map((l) => Object.fromEntries(l.split(',').map((x, i) => [c[i], x]))) }

export function buildDashboard(DAY, base = here, { runningStep = null } = {}) {   // runningStep: the step that is calling us (its end line is not written yet)
  const D = path.join(base, 'data'), L = path.join(base, 'logs')
  const sup = rd(path.join(L, `v01-${DAY}.log`)) ?? ''
  const ends = [...sup.matchAll(/end (\S+) \(exit (\d+|null)\)/g)].map((m) => ({ step: m[1], code: m[2] }))
  const crashes = ends.filter((e) => e.code !== '0' && e.step !== 'config').concat(/\] ! /.test(sup) ? [{ step: 'supervisor', code: 'error line' }] : [])
  const cfg = (rd(path.join(L, `config-${DAY}.out.txt`)) ?? '').trim().split(/\r?\n/).filter(Boolean).at(-1) ?? 'missing'
  const ev = js(path.join(D, `events-${DAY}.json`)), fb = js(path.join(D, `events-fallback-${DAY}.json`))
  const live = js(path.join(D, `alpha1-list-${DAY}.json`)), rep = js(path.join(D, `alpha1-replay-list-${DAY}.json`))
  const tLive = csvRows(rd(path.join(D, `alpha1-shadow-${DAY}.csv`))) ?? [], tRep = csvRows(rd(path.join(D, `alpha1-replay-${DAY}.csv`))) ?? []
  const xLive = rd(path.join(D, `exit-shadow-${DAY}.csv`)), xRep = rd(path.join(D, `exit-shadow-${DAY}-replay.csv`))
  const top = (x) => (x?.top20 ?? []).map((r) => r.sym).join(' ')
  const cand = (x) => (x?.list ?? []).map((r) => `${r.sym}/T${r.tier}`).sort().join(' ')
  const tkey = (rows) => rows.map((t) => [t.symbol, t.tier, t.dir, t.entry_time, t.exit_time, t.reason, t.R_net].join('|')).sort().join('\n')
  const v51 = live && rep ? { top20_equal: top(live) === top(rep), candidates_equal: cand(live) === cand(rep), events_in_replay: rep.events_status } : null
  const v5 = { live_trades: tLive.length, replay_trades: tRep.length, equal: tkey(tLive) === tkey(tRep) }
  const exitEq = xLive != null && xRep != null ? xLive === xRep : null
  const started = [...sup.matchAll(/start (\S+)/g)].map((m) => m[1])
  const openSteps = started.filter((st) => st !== runningStep && !ends.some((e) => e.step === st))
  const dayDone = /day complete/.test(sup) || (runningStep != null && openSteps.length === 0 && ends.some((e) => e.step === 'alpha1-replay'))
  const v6 = {
    'no crashes': crashes.length === 0,
    'no missing events': ev?.status === 'OK' || ev?.status === 'FALLBACK',
    'engine ranked': !!live?.top20?.length,
    'replay = live (V5 trades)': v5.equal,
    'replay = live (V5.1 ranking/candidates)': v51 ? v51.top20_equal && v51.candidates_equal : false,
    'exit shadow replay = live': exitEq === true,
    'dashboard generated': true,
    'logs complete (every step ended)': dayDone,
  }
  const out = { day: DAY, built: new Date().toISOString(), event_source: ev?.status === 'FALLBACK' ? 'RSS' : ev?.status === 'OK' ? 'API' : 'none', coverage_status: (ev?.coverage?.overnight || fb?.coverage?.overnight) ? 'PASS' : 'FAIL', overlap_check: fb?.window?.overlap ? 'PASS' : 'FAIL', crashes, config: cfg, events: ev ? { status: ev.status, tier1: ev.tier1?.length, tier2: ev.tier2?.length, errors: ev.errors } : null,
    fallback: fb ? { counts: fb.counts, use: fb.use, tier1: fb.tier1?.map((x) => x.sym) } : null, v5, v51, exit_shadow_equal: exitEq, v6, v6_pass: Object.values(v6).every(Boolean) }
  fs.writeFileSync(path.join(D, `dashboard-${DAY}.json`), JSON.stringify(out, null, 1))
  const ok = (b) => (b === true ? '<b style="color:#1a7f37">PASS</b>' : b === false ? '<b style="color:#c62828">FAIL</b>' : '-')
  const tr = (k, v) => `<tr><td>${esc(k)}</td><td>${v}</td></tr>`
  const tradeTable = (rows) => rows.length ? `<table><tr><th>stock</th><th>tier</th><th>side</th><th>in</th><th>out</th><th>reason</th><th>R net</th></tr>${rows.map((t) => `<tr><td>${esc(t.symbol)}</td><td>${esc(t.tier)}</td><td>${esc(t.dir)}</td><td>${esc(t.entry_time)}</td><td>${esc(t.exit_time)}</td><td>${esc(t.reason)}</td><td>${esc(t.R_net)}</td></tr>`).join('')}</table>` : '<p>none</p>'
  const html = `<!DOCTYPE html><html><head><meta charset="utf-8"><title>V0.1 dashboard ${DAY}</title><style>body{font:14px system-ui,Segoe UI,sans-serif;max-width:960px;margin:24px auto;padding:0 16px;color:#222}h1{font-size:22px}h2{font-size:16px;margin-top:28px;border-bottom:1px solid #ddd}table{border-collapse:collapse;margin:6px 0}td,th{border:1px solid #ddd;padding:4px 8px;text-align:left;vertical-align:top}code{font-size:12px}</style></head><body>
<h1>V0.1 (Alpha #1 shadow, paper only) - ${DAY}</h1><p>V6 overall: ${ok(out.v6_pass)} &nbsp; built ${esc(out.built)}</p>
<h2>V6 criteria</h2><table>${Object.entries(v6).map(([k, v]) => tr(k, ok(v))).join('')}</table>
<h2>Processes</h2><table>${ends.map((e) => tr(e.step, `exit ${esc(e.code)}`)).join('')}</table><p>Config check: <code>${esc(cfg)}</code></p>
<h2>Events</h2><table>${tr('API list', ev ? `${esc(ev.status)} | Tier 1 ${ev.tier1?.length ?? 0} | Tier 2 ${ev.tier2?.length ?? 0}${ev.errors?.length ? ' | ' + esc(ev.errors.join('; ')) : ''}` : 'missing')}${tr('Event source / coverage / overlap (Copilot R-017B-1 log)', ev ? `${ev.status === 'FALLBACK' ? 'RSS fallback' : ev.status === 'OK' ? 'API' : 'none'} | coverage ${ev.coverage?.overnight || fb?.coverage?.overnight ? 'PASS' : 'FAIL'} | overlap ${fb?.window?.overlap ? 'PASS' : 'FAIL'}${fb?.coverage?.by ? ' (' + esc(fb.coverage.by) + ')' : ''}` : 'missing')}${tr('Fallback', fb ? `Tier 1 ${fb.counts.tier1}: ${esc(fb.tier1.map((x) => x.sym).join(' '))} | Tier 2 ${fb.counts.tier2} | rss items ${fb.counts.rss_items} | recorded ${fb.counts.recorded_items}` : 'not run')}</table>
<h2>Ranking at 09:15 - live vs replay (V5.1)</h2><table>${tr('live top-20', esc(top(live)) || '-')}${tr('replay top-20', esc(top(rep)) || '-')}${tr('top-20 equal', ok(v51?.top20_equal))}${tr('candidates live / replay', `${esc(cand(live)) || 'none'} / ${esc(cand(rep)) || 'none'}`)}${tr('candidates equal', ok(v51?.candidates_equal))}</table>
<h2>Alpha #1 trades - live vs replay (V5)</h2><p>live ${v5.live_trades}, replay ${v5.replay_trades}, equal ${ok(v5.equal)}</p><h3>live</h3>${tradeTable(tLive)}<h3>replay</h3>${tradeTable(tRep)}
<h2>Exit shadow (V0 trades, observation only)</h2><p>live file = replay file: ${ok(exitEq)}</p>
<h2>Supervisor log</h2><pre>${esc(sup)}</pre></body></html>`
  fs.writeFileSync(path.join(D, `dashboard-${DAY}.html`), html)
  return out
}
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const DAY = process.argv[2] ?? new Date(Date.now() + 330 * 60_000).toISOString().slice(0, 10)
  const o = buildDashboard(DAY, process.env.OUT_DIR ?? here); console.log(`[dashboard ${DAY}] V6 ${o.v6_pass ? 'PASS' : 'FAIL'}: ${Object.entries(o.v6).filter(([, v]) => !v).map(([k]) => k).join(', ') || 'all criteria met'}`)
}
