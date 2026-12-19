import { useEffect } from 'react'
import { site } from '../data/site'

export function useTitle(page?: string) {
  useEffect(() => {
    document.title = page ? `${page} | ${site.name}` : `${site.name} | ${site.role}`
  }, [page])
}
