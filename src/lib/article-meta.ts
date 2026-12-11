// Derived article metadata. Shared by the server (authoritative values saved
// on every write) and the dashboard (live preview while editing).

const WORDS_PER_MINUTE = 200

// Strips the editor's markdown so only readable words are counted.
export function countWords(markdown: string): number {
  const plain = markdown
    .replace(/^#{1,6}\s+/gm, '')
    .replace(/^\s*(?:[-*]|\d+\.)\s+/gm, '')
    .replace(/^>\s?/gm, '')
    .replace(/\*\*|==|\*/g, '')
    .replace(/\\(.)/g, '$1')
  const words = plain.trim().split(/\s+/).filter(Boolean)
  return words.length
}

export function computeReadTime(markdown: string): string {
  const minutes = Math.max(1, Math.ceil(countWords(markdown) / WORDS_PER_MINUTE))
  return `${minutes} min read`
}

export function formatDuration(totalSeconds: number): string {
  if (!Number.isFinite(totalSeconds) || totalSeconds <= 0) return ''
  const s = Math.round(totalSeconds)
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`
}
