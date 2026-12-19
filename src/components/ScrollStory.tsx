import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import Arrow from './Arrow'
import CandleChart from './CandleChart'
import { site } from '../data/site'
import { asset } from '../lib/asset'

// The opening of the Home page. The section is several screens tall, but its
// stage stays pinned under the header while you scroll through it. Scroll
// position does two things:
//   1. picks which frame of the chart clip is painted on the canvas. The chart
//      eases toward that frame, so it glides as you scroll and settles when you stop;
//   2. picks which text panel is showing: the intro first, then one principle at a time.
// It is only pinned when the video is on (site.home.scrollVideo), on wider
// screens with motion allowed. Otherwise it is a plain section ("story--static"
// in index.css): the intro with the principles listed under it, over a still
// frame when the video is on, and with no chart when it is off or on phones.

const { dir, count, crop } = site.home.frames
const [sx, sy, sw, sh] = crop
const frameUrl = (i: number) => asset(`${dir}/f-${String(i + 1).padStart(3, '0')}.jpg`)
const clamp = (n: number) => Math.min(1, Math.max(0, n))

const PHONE = '(max-width: 760px)'
const REDUCE = '(prefers-reduced-motion: reduce)'

// Tracks a media query, updating when it changes (for example a phone rotating).
function useMedia(query: string) {
  const [matches, setMatches] = useState(() => window.matchMedia(query).matches)
  useEffect(() => {
    const mq = window.matchMedia(query)
    const update = () => setMatches(mq.matches)
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [query])
  return matches
}

// Warms the navy-and-green footage toward the site's paper and terracotta palette.
const GRADE = 'sepia(0.55) saturate(0.85) hue-rotate(-12deg) brightness(0.95)'

export default function ScrollStory() {
  const sectionRef = useRef<HTMLElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [active, setActive] = useState(0)
  const phone = useMedia(PHONE)
  const reduceMotion = useMedia(REDUCE)
  // The video is switched off in site.home.scrollVideo, and always left out on phones.
  const showChart = site.home.scrollVideo && !phone
  const pinned = showChart && !reduceMotion

  const rules = site.about.principles
  const steps = rules.length + 1
  const { home } = site
  const [line1, line2] = home.headline

  useEffect(() => {
    const section = sectionRef.current
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!section || !canvas || !ctx) return

    const images: (HTMLImageElement | undefined)[] = []
    let target = 0 // frame the scroll position asks for (can be fractional)
    let shown = 0 // frame currently on screen; eases toward target
    let raf = 0
    let cancelled = false

    // Draw the cropped part of a frame. On a wide screen it covers the canvas.
    // On a tall (phone) screen, covering would blow the chart up several times,
    // so it keeps its widescreen shape across the full width, anchored to the
    // bottom, and the text sits in the dark space above it.
    const cover = (img: HTMLImageElement) => {
      const portrait = canvas.height > canvas.width
      const scale = portrait
        ? (canvas.width / sw) * 1.4
        : Math.max(canvas.width / sw, canvas.height / sh)
      const w = sw * scale
      const h = sh * scale
      const x = (canvas.width - w) / 2
      const y = portrait ? canvas.height - h : (canvas.height - h) / 2
      ctx.drawImage(img, sx, sy, sw, sh, x, y, w, h)
    }

    // Paint position `shown`. Between two frames, the next one is blended over
    // the current one, so the chart glides instead of stepping.
    const render = () => {
      let base = Math.floor(shown)
      const blend = shown - base
      while (base > 0 && !images[base]) base--
      const img = images[base]
      if (!img) return
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      ctx.filter = GRADE
      ctx.globalAlpha = 1
      cover(img)
      const next = images[base + 1]
      if (next && blend > 0.01) {
        ctx.globalAlpha = blend
        cover(next)
        ctx.globalAlpha = 1
      }
      ctx.filter = 'none'
    }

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
      const distance = rect.height - canvas.clientHeight
      const headerH = section.offsetTop
      const progress = distance > 0 ? clamp((headerH - rect.top) / distance) : 0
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
      if (!pinned) return
      for (let i = 1; i < count && !cancelled; i += 6) {
        await Promise.all(Array.from({ length: Math.min(6, count - i) }, (_, k) => load(i + k)))
      }
    }

    resize()
    loadAll()
    // Follow the canvas's own size: it changes with the window, and (with
    // reduce motion on) with the height of the text laid over it.
    const sizeObserver = new ResizeObserver(resize)
    sizeObserver.observe(canvas)
    if (pinned) {
      onScroll()
      window.addEventListener('scroll', onScroll, { passive: true })
    }

    return () => {
      cancelled = true
      cancelAnimationFrame(raf)
      sizeObserver.disconnect()
      window.removeEventListener('scroll', onScroll)
    }
  }, [steps, showChart, pinned])

  const panelClass = (i: number, extra = '') =>
    ['story__panel', extra, pinned && i === active ? 'is-active' : '', pinned && i < active ? 'is-past' : '']
      .filter(Boolean)
      .join(' ')

  return (
    <section
      ref={sectionRef}
      className={pinned ? 'story' : showChart ? 'story story--static' : 'story story--static story--light'}
      style={pinned ? { height: `calc(100svh + ${steps * 70}vh)` } : undefined}
      aria-label="Introduction"
    >
      <div className="story__stage">
        {showChart && (
          <>
            <canvas ref={canvasRef} className="story__canvas" aria-hidden="true" />
            <div className="story__shade" aria-hidden="true" />
          </>
        )}

        <div className="container story__panels">
          {/* If a link in the intro gets keyboard focus later, bring the intro back. */}
          <div
            className={panelClass(0, 'story__panel--intro')}
            onFocus={pinned ? () => sectionRef.current?.scrollIntoView() : undefined}
          >
            <p className="eyebrow">{home.eyebrow}</p>
            <h1 className="display display--xl">
              {line1}
              <br />
              <em className="accent">{line2}</em>
            </h1>
            <p className="lead">{home.intro}</p>
            <div className="btn-row">
              <Link to="/insights" className="btn btn--primary">
                Explore trading insights <Arrow />
              </Link>
              <Link to="/about" className="btn btn--ghost">
                About me
              </Link>
            </div>
          </div>

          {/* With no video behind the intro, a candlestick sketch fills the space beside it. */}
          {!showChart && (
            <figure className="story__art" aria-hidden="true">
              <CandleChart />
              <figcaption className="micro">Illustration · not market data</figcaption>
            </figure>
          )}

          {rules.map((rule, i) => (
            <div key={rule.title} className={panelClass(i + 1)}>
              <p className="story__count">
                {String(i + 1).padStart(2, '0')} / {String(rules.length).padStart(2, '0')}
                <span> · {home.principlesLabel}</span>
              </p>
              <h2 className="display">{rule.title}.</h2>
              <p className="lead">{rule.body}</p>
            </div>
          ))}
        </div>

        {pinned && (
          <>
            <ol className="story__dots" aria-hidden="true">
              {Array.from({ length: steps }, (_, i) => (
                <li key={i} className={i === active ? 'is-active' : undefined} />
              ))}
            </ol>
            <p
              className={active === 0 ? 'story__hint' : 'story__hint is-hidden'}
              aria-hidden="true"
            >
              Scroll
            </p>
          </>
        )}

        {showChart && (
          <p className="story__note micro" aria-hidden="true">
            Illustration · not market data
          </p>
        )}
      </div>
    </section>
  )
}
