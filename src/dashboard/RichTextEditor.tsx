'use client'

import { useEffect } from 'react'
import { EditorContent, useEditor, type Editor } from '@tiptap/react'
import { BubbleMenu } from '@tiptap/react/menus'
import StarterKit from '@tiptap/starter-kit'
import Highlight from '@tiptap/extension-highlight'
import { Markdown } from '@tiptap/markdown'

// Existing articles store one paragraph per line; make that explicit so the
// editor loads them as separate paragraphs and lists, exactly as the site shows them.
function normalizeForEditor(markdown: string): string {
  const lines = markdown
    .replace(/\r\n/g, '\n')
    .split('\n')
    .map((l) => l.trimEnd())
    .filter((l) => l.trim())
  let out = ''
  lines.forEach((line, i) => {
    if (i > 0) {
      const prev = lines[i - 1]
      const sameList = (/^- /.test(line) && /^- /.test(prev)) || (/^\d+\.\s/.test(line) && /^\d+\.\s/.test(prev))
      out += sameList ? '\n' : '\n\n'
    }
    out += line
  })
  return out
}

// Back to the site's markdown subset (one paragraph per line block).
function cleanMarkdown(markdown: string): string {
  return markdown
    .replace(/\\([_~#\[\]|>+\-!`()])/g, '$1')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/[ \t]+\n/g, '\n')
    .trim()
}

type BtnProps = {
  label: string
  active?: boolean
  onClick: () => void
  children: React.ReactNode
  disabled?: boolean
}

function Btn({ label, active, onClick, children, disabled }: BtnProps) {
  return (
    <button
      type="button"
      title={label}
      aria-label={label}
      aria-pressed={active}
      disabled={disabled}
      // mouseDown keeps the text selection while pressing toolbar buttons
      onMouseDown={(e) => e.preventDefault()}
      onClick={onClick}
      className={`flex h-9 min-w-9 items-center justify-center rounded-md px-2 text-sm font-semibold transition-colors disabled:opacity-40 ${
        active ? 'bg-[#F82B65] text-white' : 'text-gray-700 hover:bg-gray-100'
      }`}
    >
      {children}
    </button>
  )
}

function Buttons({ editor, full }: { editor: Editor; full?: boolean }) {
  const chain = () => editor.chain().focus()
  return (
    <>
      <Btn label="Bold (Ctrl+B)" active={editor.isActive('bold')} onClick={() => chain().toggleBold().run()}>B</Btn>
      <Btn label="Italic (Ctrl+I)" active={editor.isActive('italic')} onClick={() => chain().toggleItalic().run()}>
        <span className="italic">I</span>
      </Btn>
      <Btn label="Highlight" active={editor.isActive('highlight')} onClick={() => chain().toggleHighlight().run()}>
        <span className="rounded bg-yellow-200 px-1 text-gray-900">H</span>
      </Btn>
      <span className="mx-1 h-5 w-px bg-gray-200" aria-hidden />
      <Btn
        label="Normal text"
        active={editor.isActive('paragraph') && !editor.isActive('bulletList') && !editor.isActive('orderedList')}
        onClick={() => chain().setParagraph().run()}
      >
        Text
      </Btn>
      <Btn label="Heading" active={editor.isActive('heading', { level: 2 })} onClick={() => chain().toggleHeading({ level: 2 }).run()}>H2</Btn>
      <Btn label="Subheading" active={editor.isActive('heading', { level: 3 })} onClick={() => chain().toggleHeading({ level: 3 }).run()}>H3</Btn>
      <span className="mx-1 h-5 w-px bg-gray-200" aria-hidden />
      <Btn label="Bulleted list" active={editor.isActive('bulletList')} onClick={() => chain().toggleBulletList().run()}>
        &bull; List
      </Btn>
      {full && (
        <>
          <Btn label="Numbered list" active={editor.isActive('orderedList')} onClick={() => chain().toggleOrderedList().run()}>1. List</Btn>
          <span className="mx-1 h-5 w-px bg-gray-200" aria-hidden />
          <Btn label="Undo" disabled={!editor.can().undo()} onClick={() => chain().undo().run()}>Undo</Btn>
          <Btn label="Redo" disabled={!editor.can().redo()} onClick={() => chain().redo().run()}>Redo</Btn>
        </>
      )}
    </>
  )
}

export function RichTextEditor({
  value,
  onChange,
}: {
  value: string
  onChange: (markdown: string) => void
}) {
  const editor = useEditor({
    immediatelyRender: false,
    extensions: [
      StarterKit.configure({
        heading: { levels: [2, 3] },
        hardBreak: false,
        code: false,
        codeBlock: false,
        horizontalRule: false,
        strike: false,
        underline: false,
        link: false,
      }),
      Highlight,
      Markdown,
    ],
    content: normalizeForEditor(value),
    contentType: 'markdown',
    editorProps: {
      attributes: {
        class: 'article-editor min-h-[22rem] px-4 py-4 sm:px-6 focus:outline-none',
        'aria-label': 'Article content',
      },
    },
    onUpdate: ({ editor }) => onChange(cleanMarkdown(editor.getMarkdown())),
  })

  // Report the normalized markdown once so untouched content saves consistently.
  useEffect(() => {
    if (editor) onChange(cleanMarkdown(editor.getMarkdown()))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [editor])

  if (!editor) {
    return <div className="min-h-[24rem] rounded-lg border border-gray-300 bg-white p-4 text-sm text-gray-500">Loading editor...</div>
  }

  return (
    <div className="rounded-lg border border-gray-300 bg-white">
      <div className="sticky top-0 z-10 flex flex-wrap items-center gap-0.5 rounded-t-lg border-b border-gray-200 bg-white/95 px-2 py-1.5 backdrop-blur">
        <Buttons editor={editor} full />
      </div>
      <BubbleMenu
        editor={editor}
        options={{ placement: 'top' }}
        className="flex max-w-[calc(100vw-1rem)] flex-wrap items-center gap-0.5 rounded-lg border border-gray-200 bg-white p-1 shadow-lg"
      >
        <Buttons editor={editor} />
      </BubbleMenu>
      <EditorContent editor={editor} />
    </div>
  )
}
