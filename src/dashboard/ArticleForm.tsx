'use client'

import Link from 'next/link'
import { useEffect, useMemo, useState } from 'react'
import { useRouter } from 'next/navigation'
import { ARTICLE_CATEGORIES } from '@/lib/categories'
import { computeReadTime, formatDuration } from '@/lib/article-meta'
import { renderContent } from '@/site/renderContent'
import { RichTextEditor } from '@/dashboard/RichTextEditor'

type Initial = {
  id: string
  title: string
  excerpt: string
  content: string
  publishAt: string
  author: string
  category: string
  audioDuration: string
  status: 'published' | 'draft'
  imageName: string | null
  imageUrl: string | null
  audioName: string | null
}

const toLocalInput = (iso: string) => {
  const d = new Date(iso)
  const p = (n: number) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}T${p(d.getHours())}:${p(d.getMinutes())}`
}

// Large photos can exceed upload limits; resize them in the browser first.
async function shrinkImage(file: File): Promise<File> {
  if (!file.type.startsWith('image/') || file.size < 1_500_000) return file
  try {
    const bitmap = await createImageBitmap(file)
    const scale = Math.min(1, 1920 / bitmap.width)
    const canvas = document.createElement('canvas')
    canvas.width = Math.round(bitmap.width * scale)
    canvas.height = Math.round(bitmap.height * scale)
    canvas.getContext('2d')!.drawImage(bitmap, 0, 0, canvas.width, canvas.height)
    const blob = await new Promise<Blob | null>((r) => canvas.toBlob(r, 'image/jpeg', 0.85))
    if (!blob || blob.size >= file.size) return file
    return new File([blob], file.name.replace(/\.[^.]+$/, '') + '.jpg', { type: 'image/jpeg' })
  } catch {
    return file
  }
}

const field = 'mt-1 w-full rounded-lg border border-gray-300 bg-white px-3 py-2'

export function ArticleForm({ initial }: { initial?: Initial }) {
  const router = useRouter()
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const [tab, setTab] = useState<'edit' | 'preview'>('edit')
  const [publishAt, setPublishAt] = useState('')
  const [title, setTitle] = useState(initial?.title ?? '')
  const [excerpt, setExcerpt] = useState(initial?.excerpt ?? '')
  const [author, setAuthor] = useState(initial?.author || 'Alan Gulino')
  const [content, setContent] = useState(initial?.content ?? '')
  const [coverUrl, setCoverUrl] = useState<string | null>(initial?.imageUrl ?? null)
  const [audioSeconds, setAudioSeconds] = useState<number | null>(null)
  const [removeAudio, setRemoveAudio] = useState(false)

  useEffect(() => {
    setPublishAt(toLocalInput(initial?.publishAt ?? new Date().toISOString()))
  }, [initial?.publishAt])

  // Category: older articles may carry a retired value; show "None" for those.
  const initialCategory = (ARTICLE_CATEGORIES as string[]).includes(initial?.category ?? '') ? initial!.category : ''

  const readTime = useMemo(() => computeReadTime(content), [content])
  const audioLabel = removeAudio
    ? ''
    : audioSeconds !== null
      ? formatDuration(audioSeconds)
      : initial?.audioName
        ? initial.audioDuration
        : ''

  function onPickImage(file: File | undefined) {
    setCoverUrl(file ? URL.createObjectURL(file) : (initial?.imageUrl ?? null))
  }

  // Measures the chosen MP3 in the browser for an instant preview; the server
  // recalculates the saved value from the stored file.
  function onPickAudio(file: File | undefined) {
    setAudioSeconds(null)
    if (!file) return
    const url = URL.createObjectURL(file)
    const el = new Audio()
    el.preload = 'metadata'
    el.onloadedmetadata = () => {
      setAudioSeconds(el.duration)
      URL.revokeObjectURL(url)
    }
    el.onerror = () => URL.revokeObjectURL(url)
    el.src = url
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (!content.trim()) {
      setError('Write some content before saving.')
      setTab('edit')
      return
    }
    setBusy(true)
    setError('')
    const fd = new FormData(e.currentTarget)
    fd.set('content', content)
    const when = new Date(publishAt)
    if (Number.isNaN(when.getTime())) {
      setError('Choose a valid publish date and time.')
      setBusy(false)
      return
    }
    // The browser knows the editor's timezone; send an unambiguous instant.
    fd.set('publishAt', when.toISOString())
    try {
      const picked = fd.get('image')
      if (picked instanceof File && picked.size > 0) fd.set('image', await shrinkImage(picked))
      const res = await fetch(initial ? `/dashboard-api/articles/${initial.id}` : '/dashboard-api/articles', {
        method: initial ? 'PATCH' : 'POST',
        body: fd,
      })
      const json = await res.json().catch(() => ({}))
      if (res.status === 401) throw new Error('Your session expired. Please sign in again, then save once more.')
      if (!res.ok) {
        throw new Error(
          json.error ||
            (res.status === 413
              ? 'The files are too large to upload. Try a smaller image or MP3.'
              : `Saving failed (error ${res.status}). Please try again.`),
        )
      }
      router.push('/dashboard')
      router.refresh()
    } catch (err) {
      setError(err instanceof Error && err.message ? err.message : 'Could not reach the server. Check your connection and try again.')
      setBusy(false)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  const tabBtn = (t: 'edit' | 'preview', label: string) => (
    <button
      type="button"
      onClick={() => setTab(t)}
      className={`rounded-md px-4 py-1.5 text-sm font-medium ${tab === t ? 'bg-white shadow-sm ring-1 ring-gray-200' : 'text-gray-600 hover:text-gray-900'}`}
    >
      {label}
    </button>
  )

  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <Link href="/dashboard" className="text-sm font-medium text-[#F82B65] hover:underline">&larr; Back to articles</Link>
      <h1 className="mt-3 mb-6 text-2xl font-bold tracking-tight">{initial ? 'Edit article' : 'New article'}</h1>

      <form onSubmit={onSubmit} className="space-y-5 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-gray-200 sm:p-6">
        {error && <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}

        <div className="inline-flex rounded-lg bg-gray-100 p-1" role="tablist">
          {tabBtn('edit', 'Edit')}
          {tabBtn('preview', 'Preview')}
        </div>

        {/* Both panes stay mounted so nothing is lost when switching tabs. */}
        <div className={tab === 'edit' ? 'space-y-5' : 'hidden'}>
          <label className="block text-sm font-medium">Title
            <input name="title" required value={title} onChange={(e) => setTitle(e.target.value)} className={field} />
          </label>
          <label className="block text-sm font-medium">Excerpt
            <textarea name="excerpt" required rows={2} value={excerpt} onChange={(e) => setExcerpt(e.target.value)} className={field} />
          </label>

          <div>
            <p className="text-sm font-medium">Content</p>
            <p className="mb-1 text-xs text-gray-500">Select text to format it: bold, italic, highlight, headings and lists.</p>
            <RichTextEditor value={initial?.content ?? ''} onChange={setContent} />
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <label className="block text-sm font-medium">Publish date and time
              <input type="datetime-local" required value={publishAt} onChange={(e) => setPublishAt(e.target.value)} className={field} />
              <span className="mt-1 block text-xs font-normal text-gray-500">In your local time. A published article goes live at this moment.</span>
            </label>
            <label className="block text-sm font-medium">Status
              <select name="status" defaultValue={initial?.status ?? 'published'} className={field}>
                <option value="published">Published (live at the date above)</option>
                <option value="draft">Draft (never shown)</option>
              </select>
            </label>
            <label className="block text-sm font-medium">Author
              <input name="author" value={author} onChange={(e) => setAuthor(e.target.value)} className={field} />
            </label>
            <label className="block text-sm font-medium">Category
              <select name="category" defaultValue={initialCategory} className={field}>
                <option value="">None</option>
                {ARTICLE_CATEGORIES.map((c) => <option key={c}>{c}</option>)}
              </select>
            </label>
          </div>

          <div className="grid gap-3 rounded-lg bg-gray-50 p-3 text-sm sm:grid-cols-2">
            <p><span className="font-medium">Reading time:</span> {readTime} <span className="text-gray-500">(automatic)</span></p>
            <p>
              <span className="font-medium">Audio length:</span> {audioLabel || 'No audio yet'} <span className="text-gray-500">(automatic)</span>
            </p>
          </div>

          <label className="block text-sm font-medium">Cover image{initial ? '' : ' *'}
            {initial?.imageName && <span className="ml-2 font-normal text-gray-500">current: {initial.imageName}</span>}
            <input name="image" type="file" accept="image/*" required={!initial} onChange={(e) => onPickImage(e.target.files?.[0])} className={field} />
          </label>
          <label className="block text-sm font-medium">Audio (MP3)
            {initial?.audioName && <span className="ml-2 font-normal text-gray-500">current: {initial.audioName}</span>}
            <input name="audio" type="file" accept="audio/mpeg,.mp3" onChange={(e) => onPickAudio(e.target.files?.[0])} className={field} />
          </label>
          {initial?.audioName && (
            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" name="removeAudio" checked={removeAudio} onChange={(e) => setRemoveAudio(e.target.checked)} /> Remove the current audio
            </label>
          )}
        </div>

        {tab === 'preview' && (
          <article className="rounded-xl border border-gray-200 px-4 py-6 sm:px-8">
            <p className="mb-4 text-xs font-medium uppercase tracking-wide text-gray-500">Preview, as visitors will see it</p>
            {coverUrl && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={coverUrl} alt="" className="mb-6 aspect-[16/9] w-full rounded-xl object-cover" />
            )}
            <h2 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl">{title || 'Untitled article'}</h2>
            <p className="mt-3 text-xl text-gray-600">{excerpt}</p>
            <p className="mt-4 mb-8 text-sm text-gray-500">
              {author} · {readTime}
              {audioLabel && <> · 🎧 {audioLabel} listen</>}
            </p>
            <div>{renderContent(content)}</div>
          </article>
        )}

        <div className="flex gap-3 pt-2">
          <button disabled={busy} className="rounded-lg bg-[#F82B65] px-5 py-2.5 font-medium text-white hover:bg-[#E01E55] disabled:opacity-60">
            {busy ? 'Saving...' : 'Save article'}
          </button>
          <Link href="/dashboard" className="rounded-lg border border-gray-300 px-5 py-2.5 font-medium hover:bg-gray-50">Cancel</Link>
        </div>
      </form>
    </main>
  )
}
