import DOMPurify from 'dompurify'
import { marked } from 'marked'
import { useMemo } from 'react'

// Renders article text written in Markdown. The HTML is sanitized, so a
// pasted script or iframe can never run on the site.
export default function Markdown({ source, className = 'prose' }: { source: string; className?: string }) {
  const html = useMemo(() => {
    const raw = marked.parse(source, { async: false, gfm: true, breaks: false })
    const clean = DOMPurify.sanitize(raw)
    // Open links to other sites in a new tab.
    const doc = new DOMParser().parseFromString(clean, 'text/html')
    doc.querySelectorAll('a[href^="http"]').forEach((a) => {
      a.setAttribute('target', '_blank')
      a.setAttribute('rel', 'noopener noreferrer')
    })
    return doc.body.innerHTML
  }, [source])

  return <div className={className} dangerouslySetInnerHTML={{ __html: html }} />
}
