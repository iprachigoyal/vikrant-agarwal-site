import { useEffect, useState } from 'react'
import { site, type Resource, type ResourceKind } from '../data/site'
import { supabase } from './supabase'

// "Other Resources" live in the Supabase `resources` table (supabase/migrations/*_resources.sql).
// Until that table exists, or without Supabase, the list in site.ts is shown.

export type ResourceRow = Resource & {
  id: string
  cover: string
  position: number
  published: boolean
  updatedAt: string
}

export type ResourceDraft = {
  kind: ResourceKind
  title: string
  meta: string
  summary: string
  url: string
  /** Books only: cover picture address, or empty. */
  cover: string
  position: number
  published: boolean
}

type DbRow = Omit<ResourceRow, 'updatedAt' | 'cover'> & { updated_at: string; cover_url: string }

const COLUMNS = 'id, kind, title, meta, summary, url, cover_url, position, published, updated_at'

const fromDb = ({ updated_at, cover_url, ...r }: DbRow): ResourceRow => ({
  ...r,
  cover: cover_url,
  updatedAt: updated_at,
})

const toDb = ({ cover, ...d }: Partial<ResourceDraft>) =>
  cover === undefined ? d : { ...d, cover_url: cover }

// Postgres reports a missing table as 42P01; PostgREST as PGRST205.
const tableMissing = (code?: string) => code === '42P01' || code === 'PGRST205'

// ---- Public site -----------------------------------------------------------

export function useResources(): { data: Resource[]; loading: boolean } {
  const [state, setState] = useState(() =>
    supabase ? { data: [] as Resource[], loading: true } : { data: site.resources as Resource[], loading: false },
  )

  useEffect(() => {
    if (!supabase) return
    let live = true
    supabase
      .from('resources')
      .select(COLUMNS)
      .eq('published', true)
      .order('position')
      .order('created_at')
      .then(({ data, error }) => {
        if (!live) return
        // If the table is not set up yet (or cannot be reached), keep the built-in list.
        if (error) setState({ data: site.resources, loading: false })
        else setState({ data: ((data ?? []) as DbRow[]).map(fromDb), loading: false })
      })
    return () => {
      live = false
    }
  }, [])

  return state
}

// ---- Admin -----------------------------------------------------------------

function db() {
  if (!supabase) throw new Error('Supabase is not connected.')
  return supabase
}

function explain(error: { message: string; code?: string } | null): never | void {
  if (!error) return
  if (tableMissing(error.code)) {
    throw new Error('The resources list is not set up yet. Run the database migrations (see the README).')
  }
  // 42703: a column is missing, i.e. the book covers migration has not run yet.
  if (error.code === '42703') {
    throw new Error('Book covers are not set up yet. Run the database migrations (see the README).')
  }
  if (error.code === '42501') throw new Error('This account is not allowed to make changes.')
  if (error.code === '23514') throw new Error('Check the links: they must start with https://')
  throw new Error(error.message)
}

export async function listResources(): Promise<ResourceRow[]> {
  const { data, error } = await db()
    .from('resources')
    .select(COLUMNS)
    .order('position')
    .order('created_at')
  explain(error)
  return ((data ?? []) as DbRow[]).map(fromDb)
}

export async function getResource(id: string): Promise<ResourceRow | null> {
  const { data, error } = await db().from('resources').select(COLUMNS).eq('id', id).maybeSingle()
  explain(error)
  return data ? fromDb(data as DbRow) : null
}

export async function createResource(draft: ResourceDraft): Promise<ResourceRow> {
  const { data, error } = await db().from('resources').insert(toDb(draft)).select(COLUMNS).single()
  explain(error)
  return fromDb(data as DbRow)
}

export async function updateResource(id: string, draft: Partial<ResourceDraft>): Promise<ResourceRow> {
  const { data, error } = await db()
    .from('resources')
    .update(toDb(draft))
    .eq('id', id)
    .select(COLUMNS)
    .single()
  explain(error)
  return fromDb(data as DbRow)
}

export async function deleteResource(id: string): Promise<void> {
  const { error, count } = await db().from('resources').delete({ count: 'exact' }).eq('id', id)
  explain(error)
  if (count === 0) throw new Error('Nothing was deleted. This account may not be allowed to make changes.')
}

/** True for Amazon pages and amzn.to / amzn.in short links (Associates links). */
export function isAmazon(url: string) {
  try {
    return /(^|\.)(amazon\.[a-z.]+|amzn\.(to|in|eu))$/.test(new URL(url).hostname)
  } catch {
    return false
  }
}

/** An Amazon India search for a book, for when you do not have its exact page yet. */
export const amazonSearch = (title: string, author: string) =>
  `https://www.amazon.in/s?k=${encodeURIComponent(`${title} ${author}`.trim()).replace(/%20/g, '+')}&i=stripbooks`
