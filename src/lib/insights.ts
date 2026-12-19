import { useEffect, useState } from 'react'
import { site, type Insight, type InsightCategory } from '../data/site'
import { supabase } from './supabase'

export type InsightRow = Insight & {
  id: string
  published: boolean
  updatedAt: string
}

export type InsightDraft = {
  slug: string
  title: string
  category: InsightCategory
  summary: string
  body: string
  published: boolean
}

type DbRow = {
  id: string
  slug: string
  title: string
  category: InsightCategory
  summary: string
  body: string
  published: boolean
  published_at: string | null
  updated_at: string
}

const COLUMNS = 'id, slug, title, category, summary, body, published, published_at, updated_at'

const fromDb = (r: DbRow): InsightRow => ({
  id: r.id,
  slug: r.slug,
  title: r.title,
  category: r.category,
  summary: r.summary,
  body: r.body,
  published: r.published,
  publishedAt: r.published_at,
  updatedAt: r.updated_at,
})

export const slugify = (text: string) =>
  text
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80)

// ---- Public site -----------------------------------------------------------

type State<T> = { data: T; loading: boolean; error: string | null }

// Published articles, newest first. Without Supabase, the samples in site.ts.
export function useInsights(): State<Insight[]> {
  const [state, setState] = useState<State<Insight[]>>(() =>
    supabase
      ? { data: [], loading: true, error: null }
      : { data: site.insights, loading: false, error: null },
  )

  useEffect(() => {
    if (!supabase) return
    let live = true
    supabase
      .from('insights')
      .select(COLUMNS)
      .eq('published', true)
      .order('published_at', { ascending: false, nullsFirst: false })
      .order('created_at', { ascending: false })
      .then(({ data, error }) => {
        if (!live) return
        setState({
          data: ((data ?? []) as DbRow[]).map(fromDb),
          loading: false,
          error: error ? 'The articles could not be loaded. Please try again later.' : null,
        })
      })
    return () => {
      live = false
    }
  }, [])

  return state
}

export function useInsight(slug: string | undefined): State<Insight | null> {
  const [state, setState] = useState<State<Insight | null>>(() =>
    supabase
      ? { data: null, loading: true, error: null }
      : { data: site.insights.find((i) => i.slug === slug) ?? null, loading: false, error: null },
  )

  useEffect(() => {
    if (!supabase || !slug) return
    let live = true
    supabase
      .from('insights')
      .select(COLUMNS)
      .eq('slug', slug)
      .eq('published', true)
      .maybeSingle()
      .then(({ data, error }) => {
        if (!live) return
        setState({
          data: data ? fromDb(data as DbRow) : null,
          loading: false,
          error: error ? 'This article could not be loaded. Please try again later.' : null,
        })
      })
    return () => {
      live = false
    }
  }, [slug])

  return state
}

// ---- Admin -----------------------------------------------------------------

function db() {
  if (!supabase) throw new Error('Supabase is not connected.')
  return supabase
}

function explain(error: { message: string; code?: string } | null): never | void {
  if (!error) return
  if (error.code === '23505') throw new Error('Another article already uses this web address (slug).')
  if (error.code === '42501') throw new Error('This account is not allowed to make changes.')
  throw new Error(error.message)
}

// All articles, drafts included (the database only returns drafts to admins).
export async function listAll(): Promise<InsightRow[]> {
  const { data, error } = await db()
    .from('insights')
    .select(COLUMNS)
    .order('updated_at', { ascending: false })
  explain(error)
  return ((data ?? []) as DbRow[]).map(fromDb)
}

export async function getById(id: string): Promise<InsightRow | null> {
  const { data, error } = await db().from('insights').select(COLUMNS).eq('id', id).maybeSingle()
  explain(error)
  return data ? fromDb(data as DbRow) : null
}

export async function createInsight(draft: InsightDraft): Promise<InsightRow> {
  const { data, error } = await db().from('insights').insert(draft).select(COLUMNS).single()
  explain(error)
  return fromDb(data as DbRow)
}

export async function updateInsight(id: string, draft: InsightDraft): Promise<InsightRow> {
  const { data, error } = await db()
    .from('insights')
    .update(draft)
    .eq('id', id)
    .select(COLUMNS)
    .single()
  explain(error)
  return fromDb(data as DbRow)
}

export async function deleteInsight(id: string): Promise<void> {
  const { error, count } = await db().from('insights').delete({ count: 'exact' }).eq('id', id)
  explain(error)
  if (count === 0) throw new Error('Nothing was deleted. This account may not be allowed to make changes.')
}
