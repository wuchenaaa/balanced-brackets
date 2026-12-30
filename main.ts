import { readFileSync } from 'fs'
const s = readFileSync(process.argv[2], 'utf8')
const lines = s.split('\n')
if (lines.at(-1) === '') lines.pop()
const open = '([{'
const close: Record<string, string> = { ')': '(', ']': '[', '}': '{' }
const out = lines.map((line) => {
  const st: string[] = []
  for (const c of line) {
    if (open.includes(c)) st.push(c)
    else if (close[c] && st.pop() !== close[c]) return 'false'
  }
  return String(st.length === 0)
})
if (out.length) console.log(out.join('\n'))
