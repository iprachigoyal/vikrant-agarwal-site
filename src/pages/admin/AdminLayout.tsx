import { useEffect, useState, type FormEvent, type MouseEvent } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import {
  sendPasswordReset,
  signIn,
  signOut,
  updatePassword,
  useAuth,
  usePasswordRecovery,
} from '../../lib/auth'
import { supabase } from '../../lib/supabase'
import { useTitle } from '../../lib/useTitle'

// Keep the admin pages out of search engines.
function useNoIndex() {
  useEffect(() => {
    const meta = document.createElement('meta')
    meta.name = 'robots'
    meta.content = 'noindex, nofollow'
    document.head.appendChild(meta)
    return () => meta.remove()
  }, [])
}

export default function AdminLayout() {
  useTitle('Admin')
  useNoIndex()
  const auth = useAuth()
  const [recovering, doneRecovering] = usePasswordRecovery()

  if (!supabase) return <NotConnected />
  if (auth.status === 'loading') return <p className="container admin-shell admin-muted">Loading…</p>
  if (auth.status === 'signed-out') return <Login />
  if (recovering) return <NewPassword onDone={doneRecovering} />

  return (
    <div className="container admin-shell">
      <div className="admin-bar">
        <div>
          <p className="eyebrow">Admin</p>
          <p className="admin-muted">Signed in as {auth.session.user.email}</p>
        </div>
        <div className="admin-bar__actions">
          <Link to="/insights" className="text-link">
            View site
          </Link>
          <button type="button" className="btn btn--ghost btn--sm" onClick={() => signOut()}>
            Sign out
          </button>
        </div>
      </div>
      {auth.status === 'admin' ? (
        <>
          <AdminTabs />
          <Outlet />
        </>
      ) : (
        <div className="admin-card">
          <h1 className="title">No admin access</h1>
          <p className="admin-muted">
            This account is signed in but is not on the admin list. Ask the site owner to add it
            (see the README, "Make someone an admin").
          </p>
        </div>
      )}
    </div>
  )
}

// Switch between the two things the admin manages.
function AdminTabs() {
  const { pathname } = useLocation()
  const onResources = pathname.startsWith('/admin/resources')
  return (
    <nav className="admin-tabs" aria-label="Admin sections">
      <NavLink to="/admin" className={onResources ? 'admin-tabs__link' : 'admin-tabs__link is-active'} end>
        Articles
      </NavLink>
      <NavLink to="/admin/resources" className={onResources ? 'admin-tabs__link is-active' : 'admin-tabs__link'}>
        Books &amp; resources
      </NavLink>
    </nav>
  )
}

function Login() {
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const [busy, setBusy] = useState(false)

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = new FormData(e.currentTarget)
    setBusy(true)
    setError('')
    try {
      await signIn(String(form.get('email')), String(form.get('password')))
    } catch (err) {
      setError((err as Error).message)
    } finally {
      setBusy(false)
    }
  }

  async function onReset(e: MouseEvent<HTMLButtonElement>) {
    const field = e.currentTarget.form?.elements.namedItem('email') as HTMLInputElement | null
    const email = field?.value ?? ''
    if (!email) {
      setError('Enter your email first, then choose "Forgot password".')
      return
    }
    setError('')
    try {
      await sendPasswordReset(email)
      setNotice('If that email has an account, a reset link is on its way.')
    } catch (err) {
      setError((err as Error).message)
    }
  }

  return (
    <div className="container admin-shell admin-shell--narrow">
      <form className="form" onSubmit={onSubmit}>
        <p className="eyebrow">Admin</p>
        <h1 className="form__title">Sign in</h1>
        <div className="field">
          <label htmlFor="login-email">Email</label>
          <input id="login-email" name="email" type="email" autoComplete="username" required />
        </div>
        <div className="field">
          <label htmlFor="login-password">Password</label>
          <input
            id="login-password"
            name="password"
            type="password"
            autoComplete="current-password"
            required
          />
        </div>
        <button type="submit" className="btn btn--primary" disabled={busy}>
          {busy ? 'Signing in…' : 'Sign in'}
        </button>
        <button type="button" className="link-button" onClick={onReset}>
          Forgot password
        </button>
        <p role="alert" className="form__error">
          {error}
        </p>
        <p role="status" className="form__status">
          {notice}
        </p>
      </form>
    </div>
  )
}

function NewPassword({ onDone }: { onDone: () => void }) {
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const password = String(new FormData(e.currentTarget).get('password'))
    if (password.length < 10) {
      setError('Use at least 10 characters.')
      return
    }
    setBusy(true)
    try {
      await updatePassword(password)
      window.history.replaceState(null, '', window.location.pathname)
      onDone()
    } catch (err) {
      setError((err as Error).message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="container admin-shell admin-shell--narrow">
      <form className="form" onSubmit={onSubmit}>
        <p className="eyebrow">Admin</p>
        <h1 className="form__title">Choose a new password</h1>
        <div className="field">
          <label htmlFor="new-password">New password</label>
          <input
            id="new-password"
            name="password"
            type="password"
            autoComplete="new-password"
            minLength={10}
            required
          />
        </div>
        <button type="submit" className="btn btn--primary" disabled={busy}>
          {busy ? 'Saving…' : 'Save password'}
        </button>
        <p role="alert" className="form__error">
          {error}
        </p>
      </form>
    </div>
  )
}

function NotConnected() {
  return (
    <div className="container admin-shell admin-shell--narrow">
      <div className="admin-card">
        <p className="eyebrow">Admin</p>
        <h1 className="title">Supabase is not connected yet</h1>
        <p className="admin-muted">
          Add <code>VITE_SUPABASE_URL</code> and <code>VITE_SUPABASE_ANON_KEY</code> to the build
          (see the README, "Blog admin"), then reload this page. Until then the site shows the
          sample articles.
        </p>
      </div>
    </div>
  )
}
