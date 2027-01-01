// TEST ONLY: the edge functions' supabase-js import -> pg-client.mjs; deno's old serve() and crypto-js -> tiny stand-ins (nothing real is encrypted in a test)
import { registerHooks } from 'node:module'
const js = (code) => ({ url: 'data:text/javascript,' + encodeURIComponent(code), shortCircuit: true })
registerHooks({ resolve: (s, c, next) => s.startsWith('https://esm.sh/@supabase/') ? { url: new URL('./pg-client.mjs', import.meta.url).href, shortCircuit: true }
  : s.startsWith('https://deno.land/') ? js('export const serve = (h) => globalThis.Deno.serve(h)')
  : s.startsWith('https://esm.sh/crypto-js') ? js('export default { AES: { encrypt: (v) => ({ toString: () => "sealed:" + v.length }) } }') : next(s, c) })
