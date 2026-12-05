import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import SocialLinks from './SocialLinks'
import { site } from '../data/site'
import { asset } from '../lib/asset'

// The opening of the About page. The section is several screens tall, but its
// stage stays pinned while you scroll through it. Scroll position does two things:
//   1. picks which frame of the chart clip is painted on the canvas. The chart
//      eases toward that frame, so it glides as you scroll and settles when you stop;
//   2. picks which text panel is showing: the intro first, then one rule at a time.
// With "reduce motion" on, nothing is pinned: the first frame is shown and all
// the panels are laid out one after another (see "Scroll story" in index.css).

const { dir, count } = site.story.frames
const frameUrl = (i: number) => asset(`${dir}/f-${String(i + 1).padStart(3, '0')}.jpg`)
const clamp = (n: number) => Math.min(1, Math.max(0, n))

export default function ScrollStory() {
  const sectionRef = useRef<HTMLElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [active, setActive] = useState(0)

  const rules = site.principles
  const steps = rules.length + 1
  const [before, highlight, after] = site.headline

  useEffect(() => {
    const section = sectionRef.current
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!section || !canvas || !ctx) return

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const images: (HTMLImageElement | undefined)[] = []
    let target = 0 // frame the scroll position asks for (can be fractional)
    let shown = 0 // frame currently on screen; eases toward target
    let raf = 0
    let cancelled = false

    const cover = (img: HTMLImageElement) => {
      const scale = Math.max(canvas.width / img.naturalWidth, canvas.height / img.naturalHeight)
      const w = img.naturalWidth * scale
      const h = img.naturalHeight * scale
      ctx.drawImage(img, (canvas.width - w) / 2, (canvas.height - h) / 2, w, h)
    }

    // Paint position `shown`. Between two frames, the next one is blended over
    // the current one, so the chart glides instead of stepping.
    const render = () => {
      let base = Math.floor(shown)
      const blend = shown - base
      while (base > 0 && !images[base]) base--
      const img = images[base]
      if (!img) return
      ctx.globalAlpha = 1
      cover(img)
      const next = images[base + 1]
      if (next && blend > 0.01) {
        ctx.globalAlpha = blend
        cover(next)
        ctx.globalAlpha = 1
      }
    }

    // Ease `shown` toward `target` a little every frame until it gets there.
    const tick = () => {
      raf = 0
      const gap = target - shown
      shown = Math.abs(gap) < 0.01 ? target : shown + gap * 0.14
      render()
      if (shown !== target) raf = requestAnimationFrame(tick)
    }

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.round(canvas.clientWidth * dpr)
      canvas.height = Math.round(canvas.clientHeight * dpr)
      render()
    }

    const onScroll = () => {
      const rect = section.getBoundingClientRect()
      const distance = rect.height - window.innerHeight
      const progress = distance > 0 ? clamp(-rect.top / distance) : 0
      target = progress * (count - 1)
      setActive(Math.min(steps - 1, Math.floor(progress * steps)))
      if (!raf) raf = requestAnimationFrame(tick)
    }

    const load = (i: number) =>
      new Promise<void>((resolve) => {
        const img = new Image()
        img.decoding = 'async'
        img.onload = () => {
          images[i] = img
          if (!cancelled && !raf) render()
          resolve()
        }
        img.onerror = () => resolve()
        img.src = frameUrl(i)
      })

    // First frame straight away, then the rest a few at a time.
    const loadAll = async () => {
      await load(0)
      if (reduceMotion) return
      for (let i = 1; i < count && !cancelled; i += 6) {
        await Promise.all(Array.from({ length: Math.min(6, count - i) }, (_, k) => load(i + k)))
      }
    }

    resize()
    loadAll()
    window.addEventListener('resize', resize)
    if (!reduceMotion) {
      onScroll()
      window.addEventListener('scroll', onScroll, { passive: true })
    }

    return () => {
      cancelled = true
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      window.removeEventListener('scroll', onScroll)
    }
  }, [steps])

  const panelClass = (i: number, extra = '') =>
    ['story__panel', extra, i === active ? 'is-active' : '', i < active ? 'is-past' : '']
      .filter(Boolean)
      .join(' ')

  return (
    <section
      ref={sectionRef}
      className="story"
      style={{ height: `calc(100svh + ${steps * 70}vh)` }}
      aria-label="Introduction"
    >
      <div className="story__stage">
        <canvas ref={canvasRef} className="story__canvas" aria-hidden="true" />
        <div className="story__shade" aria-hidden="true" />

        <div className="container story__panels">
          {/* If a link in the intro gets keyboard focus later, bring the intro back. */}
          <div
            className={panelClass(0, 'story__panel--intro')}
            onFocus={() => sectionRef.current?.scrollIntoView()}
          >
            <p className="eyebrow">
              {site.name} · {site.role}
            </p>
            <h1 className="display">
              {before}
              <em className="accent">{highlight}</em>
              {after}
            </h1>
            <p className="lead">{site.intro}</p>
            <div className="btn-row">
              <Link to="/contact" className="btn btn--primary">
                Get in touch
              </Link>
              <a href="#about" className="btn btn--ghost">
                About me
              </a>
            </div>
            <SocialLinks variant="inline" />
          </div>

          {rules.map((rule, i) => (
            <div key={rule.title} className={panelClass(i + 1)}>
              <p className="story__count">
                {String(i + 1).padStart(2, '0')} / {String(rules.length).padStart(2, '0')}
                <span> · {site.story.rulesLabel}</span>
              </p>
              <h2 className="display">{rule.title}</h2>
              <p className="lead">{rule.body}</p>
            </div>
          ))}
        </div>

        <ol className="story__dots" aria-hidden="true">
          {Array.from({ length: steps }, (_, i) => (
            <li key={i} className={i === active ? 'is-active' : undefined} />
          ))}
        </ol>

        <p className={active === 0 ? 'story__hint' : 'story__hint is-hidden'} aria-hidden="true">
          Scroll
        </p>
      </div>
    </section>
  )
}
