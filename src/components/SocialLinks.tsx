import { site } from '../data/site'

type Props = { variant?: 'tiles' | 'compact' | 'inline' }

const Arrow = () => (
  <svg
    className="social__arrow"
    width="22"
    height="22"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.75"
    aria-hidden="true"
  >
    <path d="M7 17L17 7M9 7h8v8" />
  </svg>
)

export default function SocialLinks({ variant = 'tiles' }: Props) {
  if (variant === 'inline') {
    return (
      <ul className="social-inline" aria-label="Social profiles">
        {site.socials.map((s) => (
          <li key={s.name}>
            <a href={s.url || '#connect'} {...external(s.url)}>
              {s.name}
            </a>
          </li>
        ))}
      </ul>
    )
  }

  return (
    <ul className={`social-grid social-grid--${variant}`}>
      {site.socials.map((s) => (
        <li key={s.name}>
          <a className="social" href={s.url || undefined} {...external(s.url)}>
            <span className="social__text">
              <span className="social__name">{s.name}</span>
              <span className="social__handle">{s.handle}</span>
            </span>
            {variant === 'tiles' && <Arrow />}
          </a>
        </li>
      ))}
    </ul>
  )
}

function external(url: string) {
  return url ? { target: '_blank', rel: 'noopener noreferrer' } : {}
}
