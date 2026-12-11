import React from 'react'

// Inline formatting: **bold**, *italic*, ==highlight== (nesting allowed).
export function formatInline(text: string): React.ReactNode[] {
  return text.split(/(\*\*[^*]+\*\*|==[^=]+==|\*[^*]+\*)/).map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4)
      return <strong key={i}>{formatInline(part.slice(2, -2))}</strong>
    if (part.startsWith('==') && part.endsWith('==') && part.length > 4)
      return (
        <mark key={i} className="rounded bg-yellow-200 px-0.5 text-inherit">
          {formatInline(part.slice(2, -2))}
        </mark>
      )
    if (part.startsWith('*') && part.endsWith('*') && part.length > 2)
      return <em key={i}>{formatInline(part.slice(1, -1))}</em>
    return part
  })
}

// Renders the article markdown subset used across the site and the dashboard
// preview: ## / ### headings, > quotes, - bullets, 1. numbered items, paragraphs, ![alt](url) images.
export function renderContent(content: string): React.ReactElement[] {
  const elements: React.ReactElement[] = []

  content.split('\n').forEach((line, index) => {
    const image = line.trim().match(/^!\[([^\]]*)\]\(([^)\s]+)\)$/)
    if (image) {
      elements.push(
        <figure key={index} className="my-8">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={image[2]} alt={image[1]} className="w-full h-auto rounded-xl border border-gray-200" />
        </figure>,
      )
    } else if (line.startsWith('### ')) {
      elements.push(
        <h3 key={index} className="text-xl sm:text-2xl font-bold tracking-tight mt-8 mb-3">
          {formatInline(line.slice(4))}
        </h3>,
      )
    } else if (line.startsWith('## ')) {
      elements.push(
        <h2 key={index} className="text-2xl sm:text-3xl font-bold tracking-tight mt-12 mb-4">
          {formatInline(line.slice(3))}
        </h2>,
      )
    } else if (line.startsWith('> ')) {
      elements.push(
        <blockquote key={index} className="border-l-4 border-[#F82B65] pl-6 py-4 my-6 bg-gray-50 rounded-r-lg">
          <p className="text-lg italic text-gray-800">{formatInline(line.slice(2).replace(/^"|"$/g, ''))}</p>
        </blockquote>,
      )
    } else if (line.trim() === '') {
      // blank line between elements
    } else if (line.startsWith('- ')) {
      elements.push(
        <p key={index} className="text-lg text-gray-800 leading-relaxed mb-3 flex gap-3">
          <span className="text-[#F82B65] mt-1 flex-shrink-0">·</span>
          <span>{formatInline(line.slice(2))}</span>
        </p>,
      )
    } else if (/^\d+\.\s/.test(line)) {
      const [, num, rest] = line.match(/^(\d+)\.\s+(.*)$/) ?? []
      elements.push(
        <p key={index} className="text-lg text-gray-800 leading-relaxed mb-3 flex gap-3">
          <span className="text-[#F82B65] font-semibold flex-shrink-0 min-w-[1.25rem]">{num}.</span>
          <span>{formatInline(rest ?? '')}</span>
        </p>,
      )
    } else {
      elements.push(
        <p key={index} className="text-lg text-gray-800 leading-relaxed mb-6">
          {formatInline(line)}
        </p>,
      )
    }
  })

  return elements
}
