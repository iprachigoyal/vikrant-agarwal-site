import type { Session } from '@supabase/supabase-js'
import { useEffect, useState } from 'react'
import { supabase } from './supabase'

export type AuthState =
  | { status: 'loading' }
  | { status: 'signed-out' }
  | { status: 'not-admin'; session: Session }
  | { status: 'admin'; session: Session }

// Who is signed in, and whether they are on the admins list in the database.
export function useAuth(): AuthState {
  const [state, setState] = useState<AuthState>({ status: 'loading' })

  useEffect(() => {
    if (!supabase) return
    const client = supabase
    let live = true

    const check = async (session: Session | null) => {
      if (!session) {
        if (live) setState({ status: 'signed-out' })
        return
      }
      const { data } = await client
        .from('admins')
        .select('user_id')
        .eq('user_id', session.user.id)
        .maybeSingle()
      if (live) setState({ status: data ? 'admin' : 'not-admin', session })
    }

    client.auth.getSession().then(({ data }) => check(data.session))
    const { data: sub } = client.auth.onAuthStateChange((event, session) => {
      if (event === 'SIGNED_IN' || event === 'SIGNED_OUT' || event === 'USER_UPDATED') {
        // Defer so the Supabase client is not called from inside its own callback.
        setTimeout(() => check(session), 0)
      }
    })
    return () => {
      live = false
      sub.subscription.unsubscribe()
    }
  }, [])

  return state
}

// True after the visitor follows a "reset password" email link, until they set a new one.
export function usePasswordRecovery(): [boolean, () => void] {
  const [recovering, setRecovering] = useState(
    () => typeof window !== 'undefined' && window.location.hash.includes('type=recovery'),
  )
  useEffect(() => {
    if (!supabase) return
    const { data } = supabase.auth.onAuthStateChange((event) => {
      if (event === 'PASSWORD_RECOVERY') setRecovering(true)
    })
    return () => data.subscription.unsubscribe()
  }, [])
  return [recovering, () => setRecovering(false)]
}

export async function signIn(email: string, password: string) {
  if (!supabase) throw new Error('Supabase is not connected.')
  const { error } = await supabase.auth.signInWithPassword({ email, password })
  if (error) throw new Error(error.message === 'Invalid login credentials' ? 'Wrong email or password.' : error.message)
}

export async function signOut() {
  await supabase?.auth.signOut()
}

export async function sendPasswordReset(email: string) {
  if (!supabase) throw new Error('Supabase is not connected.')
  const redirectTo = `${window.location.origin}${import.meta.env.BASE_URL}admin`
  const { error } = await supabase.auth.resetPasswordForEmail(email, { redirectTo })
  if (error) throw new Error(error.message)
}

export async function updatePassword(password: string) {
  if (!supabase) throw new Error('Supabase is not connected.')
  const { error } = await supabase.auth.updateUser({ password })
  if (error) throw new Error(error.message)
}
