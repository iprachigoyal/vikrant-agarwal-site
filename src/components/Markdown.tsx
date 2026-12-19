import DOMPurify from 'dompurify'
import { marked } from 'marked'
import { useMemo } from 'react'

// YouTube players are the only embeds allowed in articles. Any other iframe
// is removed when the article is cleaned.
const VIDEO = /^https:\/\/(www\.)?(youtube-nocookie\.com|youtube\.com)\/embed\//
DOMPurify.addHook('uponSanitizeElement', (node, data) => {
  if (data.tagName === 'iframe' && !VIDEO.test((node as Element).getAttribute('src') ?? '')) {
    node.parentNode?.removeChild(node)
  }
})

// Renders an article. Articles saved from the editor are HTML; older ones are
// Markdown. Either way the HTML is sanitized, so a pasted script can never run.
export default function Markdown({ source, className = 'prose' }: { source: string; className?: string }) {
  const html = useMemo(() => {
    const raw = /^\s*</.test(source) ? source : marked.parse(source, { async: false, gfm: true, breaks: false })
    const clean = DOMPurify.sanitize(raw, {
      ADD_TAGS: ['iframe'],
      ADD_ATTR: ['allow', 'allowfullscreen', 'frameborder', 'target'],
    })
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
