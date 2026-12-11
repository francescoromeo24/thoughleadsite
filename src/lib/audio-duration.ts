import { formatDuration } from '@/lib/article-meta'

// Reads the real duration of an uploaded MP3 from the stored file itself.
// The server fetches its own media route, which works in dev and in production.
export async function getAudioDuration(mediaUrl: string): Promise<string> {
  try {
    const origin = `http://127.0.0.1:${process.env.PORT || 3000}`
    const res = await fetch(new URL(mediaUrl, origin), { cache: 'no-store' })
    if (!res.ok) return ''
    const buffer = new Uint8Array(await res.arrayBuffer())
    const { parseBuffer } = await import('music-metadata')
    const meta = await parseBuffer(buffer, { mimeType: 'audio/mpeg' }, { duration: true })
    return formatDuration(meta.format.duration ?? 0)
  } catch (e) {
    console.error('Could not read audio duration', e)
    return ''
  }
}
