/**
 * Pure, dependency-free core for dsh-plugin-bilingual-readme (Bilingual README Check).
 * Reads only metadata from session events; never prompts, tool bodies or file contents.
 */

const SECRET_RE = /((?:token|key|secret|password|authorization|bearer)[^\s:=]{0,24}[:=]\s*)[^\s&]+/gi
const QUERY_RE = /([?&](?:token|key|secret|password|auth)=)[^&#\s]+/gi
/** Strip credential-looking substrings before anything is printed. */
export function redact(value: unknown): string {
  const text = value instanceof Error ? value.stack || value.message : String(value)
  return text.replace(SECRET_RE, '$1[redacted]').replace(QUERY_RE, '$1[redacted]')
}
export function isRecord(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === 'object' && !Array.isArray(value)
}

export function analyze(events: readonly unknown[]): any {
  const list = Array.isArray(events) ? events : []
  const files = new Set<string>()
  for (const e of list) {
    if (!isRecord(e) || !isRecord(e.data)) continue
    const p = typeof e.data.path === 'string' ? e.data.path : ''
    if (/(^|[\\/])README\.md$/i.test(p)) files.add(p)
  }
  const all = [...files]
  const missingZh = all.filter(p => !/(README\.zh|README_zh|README-zh)/i.test(p))
  return { sampledEvents: list.length, readmes: all, count: all.length, missingZh, missingCount: missingZh.length }
}

export function formatReport(a: any, opts: { json?: boolean } = {}): string {
  if (opts.json) return JSON.stringify(a, null, 2)
  const head = '[readme-zh] ' + a.missingCount + '/' + a.count + ' README(s) lack a Chinese variant'
  if (a.readmes.length === 0) return head + '\n  no README file events observed'
  return [head, ...a.missingZh.slice(0, 12).map(p => '  · ' + redact(p) + '  → add README.zh.md')].join('\n')
}
