import type { CSSProperties } from 'react'
import { site } from '../data/site'
import SocialIcon, { brandColor } from './SocialIcon'

const Arrow = () => (
  <svg
    className="social__arrow"
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.75"
    aria-hidden="true"
  >
    <path d="M7 17L17 7M9 7h8v8" />
  </svg>
)

export default function SocialLinks() {
  // Accounts without a link yet stay hidden, so no placeholder shows on the site.
  const linked = site.socials.filter((s) => s.url)
  return (
    <ul className="social-list stagger">
      {linked.map((s) => (
        <li key={s.name} data-reveal>
          <a
            className="social"
            href={s.url}
            target="_blank"
            rel="noopener noreferrer"
            style={{ '--brand': brandColor[s.icon] } as CSSProperties}
          >
            <span className="social__icon">
              <SocialIcon name={s.icon} />
            </span>
            <span className="social__name">{s.name}</span>
            <span className="social__handle">{s.handle}</span>
            <Arrow />
          </a>
        </li>
      ))}
    </ul>
  )
}
