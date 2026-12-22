// truScanner's pattern scan, ported from the published Python package (truscanner 0.2.12 on PyPI, MIT licence,
// src/regex_scanner.py). The patterns are the package's own files. Everything runs in the visitor's browser.
export type Finding = { line: number; text: string; name: string; category: string; sensitivity: string };
type Element = { name: string; category: string; sensitivity: string; patterns: RegExp[]; keywords: string[] };

let loading: Promise<Element[]> | undefined;

export function loadPatterns(url = '/demo/truscanner/patterns.json'): Promise<Element[]> {
  loading ??= fetch(url)
    .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
    .then(compile)
    .catch((error) => {
      loading = undefined; // let the next try fetch again
      throw error;
    });
  return loading;
}

export function compile(rows: [string, string, string, string[]][]): Element[] {
  return rows.map(([name, category, sensitivity, sources]) => ({
    name,
    category,
    sensitivity,
    patterns: sources.flatMap((s) => {
      try {
        return [new RegExp(s.replace('(?i)', ''), s.includes('(?i)') ? 'gi' : 'g')];
      } catch {
        return [];
      }
    }),
    keywords: sources.flatMap((s) => [
      ...(s.replace(/\\[a-zA-Z]/g, ' ').match(/[a-zA-Z]{3,}/g) ?? []).map((w) => w.toLowerCase()),
      ...(s.includes('@') ? ['@'] : []),
    ]),
  }));
}

const COMMENT = ['//', '#', '/*', '*/', '*'];
const MARKUP = ['device-width', 'device-height', 'apple-touch-icon', 'viewport', 'meta name', 'content=', 'rel='];
const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

function isFalsePositive(line: string, matched: string, pos: number): boolean {
  const lower = line.toLowerCase();
  const word = matched.toLowerCase().trim();
  const m = escape(matched);
  const has = (source: string) => new RegExp(source, 'i').test(line);

  let comment = line.indexOf('//');
  if (comment === -1) comment = line.indexOf('#');
  if (comment !== -1 && pos > comment) return true;
  const open = line.slice(0, Math.max(0, pos)).lastIndexOf('/*');
  if (open !== -1) {
    const close = line.indexOf('*/', open);
    if (close === -1 || close > pos) return true;
  }
  if (MARKUP.some((a) => lower.includes(a))) return true;
  if (lower.includes('font-family') || lower.includes('google fonts')) return true;
  if (['device', 'google', 'apple'].includes(word) && ['width', 'height', 'touch-icon', 'font', 'meta'].some((t) => lower.includes(t))) return true;
  if (/["']\s*(email|phone|name|address)\s*(field|column|attribute|property)/.test(lower)) return true;
  if (/\b(SELECT|INSERT\s+INTO|UPDATE\s+\w+\s+SET)\s+/i.test(line) && /["']/.test(line)) {
    const before = line.slice(0, Math.max(0, pos));
    const start = Math.max(before.lastIndexOf('"'), before.lastIndexOf("'"));
    const ends = ['"', "'"].map((q) => line.indexOf(q, pos)).map((i) => (i === -1 ? line.length : i));
    if (start !== -1 && Math.min(...ends) > pos) return true;
  }
  if (has(`\\bfunction\\s+\\w+\\s*\\([^)]*\\b${m}\\b`)) return true;
  if (has(`\\b${m}\\s*[:=]\\s*["']?\\s*[,}]`)) return true;
  if (has(`\\breturn\\s+${m}\\s*[;,]`)) return true;
  if (word === 'email' && !line.includes('@')) return true;
  if (['phone', 'mobile'].includes(word) && !/\d{6,}/.test(line)) return true;
  if (has(`\\b(const|let|var)\\s+${m}\\s*[;,]`)) return true;
  return has(`\\b${m}\\s*=\\s*["']?\\s*[;,\\n]`);
}

export function scan(text: string, elements: Element[]): Finding[] {
  const lines = text.split('\n');
  const starts = [0];
  for (const l of lines) starts.push(starts[starts.length - 1] + l.length + 1);
  const lower = text.toLowerCase();
  const byLine = new Map<number, Finding[]>();

  for (const el of elements) {
    if (el.keywords.length && !el.keywords.some((k) => lower.includes(k))) continue;
    const seen = new Set<number>();
    for (const pattern of el.patterns) {
      for (const match of text.matchAll(pattern)) {
        let i = 0;
        while (i + 1 < lines.length && starts[i + 1] <= match.index) i++;
        if (seen.has(i)) continue;
        seen.add(i); // one match per data type per line
        const line = lines[i];
        if (COMMENT.some((c) => line.trim().startsWith(c))) continue;
        if (isFalsePositive(line, match[0], match.index - starts[i])) continue;
        const found = { line: i + 1, text: match[0], name: el.name, category: el.category, sensitivity: el.sensitivity };
        byLine.set(i, [...(byLine.get(i) ?? []), found]);
      }
    }
  }

  // Several data types can match the same words: keep the most specific one on each line.
  return [...byLine.entries()]
    .sort(([a], [b]) => a - b)
    .flatMap(([, group]) => {
      const kept: Finding[] = [];
      for (const f of group.sort((a, b) => b.text.length - a.text.length)) {
        if (!kept.some((k) => k.text.toLowerCase().includes(f.text.toLowerCase()))) kept.push(f);
      }
      return kept;
    });
}
