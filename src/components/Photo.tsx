type Props = {
  /** An Unsplash photo id ("photo-...") or a local path such as "/images/desk.jpg". */
  id: string
  alt: string
  /** How wide the image is shown, for the browser to pick the right file size. */
  sizes: string
  className?: string
  /** Load straight away. Use for the image at the top of a page only. */
  eager?: boolean
}

const WIDTHS = [480, 800, 1200, 1600]

function unsplash(id: string, width: number) {
  return `https://images.unsplash.com/${id}?auto=format&fit=crop&q=75&w=${width}`
}

export default function Photo({ id, alt, sizes, className = 'photo', eager = false }: Props) {
  const isLocal = id.startsWith('/')

  return (
    <img
      className={className}
      src={isLocal ? id : unsplash(id, 1200)}
      srcSet={isLocal ? undefined : WIDTHS.map((w) => `${unsplash(id, w)} ${w}w`).join(', ')}
      sizes={isLocal ? undefined : sizes}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
    />
  )
}
