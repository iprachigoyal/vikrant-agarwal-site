import { useEffect, useRef } from 'react'
import { asset } from '../lib/asset'

type Props = {
  /** Path of a video in /public, for example "/media/hero.mp4". */
  src: string
  /** Image shown until the video loads. Defaults to a .jpg with the same name as the video. */
  poster?: string
  /** Describes the clip for screen readers. Leave out for pure decoration. */
  label?: string
  className?: string
}

// A silent, looping clip that only plays while it is on screen. Visitors who
// have "reduce motion" switched on see the first frame (or poster) instead.
export default function Clip({ src, poster, label, className = 'clip' }: Props) {
  const ref = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const video = ref.current
    if (!video) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) video.play().catch(() => {})
        else video.pause()
      },
      { threshold: 0.2 },
    )
    observer.observe(video)
    return () => observer.disconnect()
  }, [])

  return (
    <video
      ref={ref}
      className={className}
      src={asset(src)}
      poster={poster ?? asset(src.replace(/\.\w+$/, '.jpg'))}
      muted
      loop
      playsInline
      preload="metadata"
      aria-label={label}
      aria-hidden={label ? undefined : true}
    />
  )
}
