// Small helpers for broker-connect (no network, no database), tested in tools/app-tests/test-broker-connect.mjs
const enc = new TextEncoder(), hex = (b: ArrayBuffer) => [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, '0')).join('')
export const sha256hex = async (s: string) => hex(await crypto.subtle.digest('SHA-256', enc.encode(s)))
const aes = async (pass: string) => crypto.subtle.importKey('raw', await crypto.subtle.digest('SHA-256', enc.encode(pass)), 'AES-GCM', false, ['encrypt', 'decrypt'])
const b64 = (b: Uint8Array) => btoa(String.fromCharCode(...b)), unb64 = (s: string) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0))
// `where` (user + field) is part of the lock: a value copied to another user's row cannot be opened there
export async function seal(text: string, pass: string, where: string): Promise<string> {
  const iv = crypto.getRandomValues(new Uint8Array(12))
  return `v1.${b64(iv)}.${b64(new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv, additionalData: enc.encode(where) }, await aes(pass), enc.encode(text))))}`
}
export async function open(sealed: string, pass: string, where: string): Promise<string> {
  const [v, iv, ct] = sealed.split('.')
  if (v !== 'v1') throw new Error('unknown format')
  return new TextDecoder().decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: unb64(iv), additionalData: enc.encode(where) }, await aes(pass), unb64(ct)))
}
// Zerodha cancels every login at 06:00 IST
export function loggedInToday(savedAt: string | null, now: number): boolean {
  if (!savedAt) return false
  const d = new Date(now + 330 * 60_000)
  let cut = Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate(), 6) - 330 * 60_000
  if (now < cut) cut -= 86_400_000
  return Date.parse(savedAt) >= cut
}
export const loginUrl = (apiKey: string, state: string) =>
  `https://kite.zerodha.com/connect/login?v=3&api_key=${encodeURIComponent(apiKey)}&redirect_params=${encodeURIComponent(`state=${state}`)}`
