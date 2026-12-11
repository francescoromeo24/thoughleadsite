import type React from 'react'

// Props for an <a> that is a real, crawlable link but navigates inside the
// running app on a plain click, so the audio player keeps playing between
// pages. Modified clicks (new tab, new window) fall through to the browser.
export function linkProps(href: string, onNavigate: () => void) {
  return {
    href,
    onClick: (e: React.MouseEvent<HTMLAnchorElement>) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
      e.preventDefault()
      onNavigate()
    },
  }
}
