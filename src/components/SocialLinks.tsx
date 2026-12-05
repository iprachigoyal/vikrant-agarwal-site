import { site } from '../data/site'

type Props = { variant?: 'list' | 'inline' }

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

function external(url: string) {
  return url ? { target: '_blank', rel: 'noopener noreferrer' } : {}
}

export default function SocialLinks({ variant = 'list' }: Props) {
  if (variant === 'inline') {
    return (
      <div className="follow">
        <span className="follow__label">Follow</span>
        <ul className="follow__links" aria-label="Social profiles">
          {site.socials.map((s) => (
            <li key={s.name}>
              <a href={s.url || '#connect'} {...external(s.url)}>
                {s.name}
              </a>
            </li>
          ))}
        </ul>
      </div>
    )
  }

  return (
    <ul className="social-list stagger">
      {site.socials.map((s) => (
        <li key={s.name} data-reveal>
          <a className="social" href={s.url || undefined} {...external(s.url)}>
            <span className="social__name">{s.name}</span>
            <span className="social__handle">{s.handle}</span>
            <Arrow />
          </a>
        </li>
      ))}
    </ul>
  )
}
