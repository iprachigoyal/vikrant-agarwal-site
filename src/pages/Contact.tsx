import { useEffect, useState, type FormEvent } from 'react'
import Photo from '../components/Photo'
import SocialLinks from '../components/SocialLinks'
import { site } from '../data/site'

type Status = 'idle' | 'sending' | 'sent' | 'error'

export default function Contact() {
  const [status, setStatus] = useState<Status>('idle')
  const { contact } = site

  useEffect(() => {
    document.title = `${site.name} | Contact`
  }, [])

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>

    // No backend configured: hand the message to the visitor's mail app.
    if (!contact.formEndpoint) {
      const subject = encodeURIComponent(`${data.topic} (from ${data.name})`)
      const body = encodeURIComponent(`${data.message}\n\n${data.name}\n${data.email}`)
      window.location.href = `mailto:${contact.email}?subject=${subject}&body=${body}`
      return
    }

    setStatus('sending')
    try {
      const res = await fetch(contact.formEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(data),
      })
      if (!res.ok) throw new Error(`Request failed: ${res.status}`)
      form.reset()
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  return (
    <>
      <section className="page-hero">
        <Photo id={site.images.skyline.id} alt="" sizes="100vw" className="cover-bg" eager />
        <div className="container page-hero__inner">
          <p className="eyebrow eyebrow--light">Contact</p>
          <h1 className="display display--sm">Let's talk markets.</h1>
          <p className="page-hero__text">
            For workshops, speaking requests and partnerships, send a note. I read every message.
          </p>
        </div>
      </section>

      <section className="container section contact">
      <div className="contact__info">
        <h2 className="form__title">Reach me directly</h2>

        <dl className="details">
          <div className="details__row">
            <dt>Email</dt>
            <dd>
              {contact.email ? (
                <a className="accent" href={`mailto:${contact.email}`}>
                  {contact.email}
                </a>
              ) : (
                <span className="accent">[EMAIL ADDRESS]</span>
              )}
            </dd>
          </div>
          <div className="details__row">
            <dt>Phone / WhatsApp</dt>
            <dd>{contact.phone}</dd>
          </div>
          <div className="details__row">
            <dt>Based in</dt>
            <dd>{contact.city}</dd>
          </div>
          <div className="details__row">
            <dt>Reply time</dt>
            <dd>{contact.replyTime}</dd>
          </div>
        </dl>

        <div id="connect" className="stack-sm">
          <h2 className="eyebrow eyebrow--muted">Or find me on</h2>
          <SocialLinks variant="compact" />
        </div>
      </div>

      <form className="form" onSubmit={handleSubmit}>
        <h2 className="form__title">Send a message</h2>
        <div className="field">
          <label htmlFor="cf-name">Name</label>
          <input id="cf-name" name="name" type="text" placeholder="Your name" autoComplete="name" required />
        </div>
        <div className="field">
          <label htmlFor="cf-email">Email</label>
          <input
            id="cf-email"
            name="email"
            type="email"
            placeholder="you@example.com"
            autoComplete="email"
            required
          />
        </div>
        <div className="field">
          <label htmlFor="cf-topic">What is this about?</label>
          <select id="cf-topic" name="topic" defaultValue={contact.topics[0]}>
            {contact.topics.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </div>
        <div className="field">
          <label htmlFor="cf-msg">Message</label>
          <textarea
            id="cf-msg"
            name="message"
            rows={5}
            placeholder="What would you like to talk about?"
            required
          />
        </div>
        <button type="submit" className="btn btn--primary" disabled={status === 'sending'}>
          {status === 'sending' ? 'Sending...' : 'Send message'}
        </button>
        <p role="status" className="form__status">
          {status === 'sent' && 'Thanks. Your message is on its way.'}
          {status === 'error' && 'Something went wrong. Please email me directly instead.'}
        </p>
        <p className="form__note">I can't give personal buy or sell advice over messages.</p>
      </form>
      </section>
    </>
  )
}
