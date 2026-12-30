// TEST ONLY: the edge functions' supabase-js import -> pg-client.mjs
import { registerHooks } from 'node:module'
registerHooks({ resolve: (s, c, next) => s.startsWith('https://esm.sh/@supabase/') ? { url: new URL('./pg-client.mjs', import.meta.url).href, shortCircuit: true } : next(s, c) })
