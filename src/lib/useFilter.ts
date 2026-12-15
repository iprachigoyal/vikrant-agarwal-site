import { useSearchParams } from 'react-router-dom'

// Pill filters kept in the URL (?filter=Books), so a filtered view can be linked.
export function useFilter<T extends string>(options: readonly T[]) {
  const [params, setParams] = useSearchParams()
  const raw = params.get('filter')
  const active = options.find((o) => o === raw) ?? null
  const set = (value: T | null) =>
    setParams(value ? { filter: value } : {}, { replace: true, preventScrollReset: true })
  return [active, set] as const
}
