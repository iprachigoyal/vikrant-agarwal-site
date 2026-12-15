import { site } from '../data/site'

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

export default function SocialLinks() {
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
