// Turns a path in /public (for example "/media/hero.mp4") into a URL that also
// works when the site is served from a sub-path such as GitHub Pages.
export function asset(path: string) {
  return import.meta.env.BASE_URL + path.replace(/^\//, '')
}

// An image id is either an Unsplash photo id ("photo-...") or a local path.
export function imageUrl(id: string, width = 1200) {
  if (id.startsWith('/')) return asset(id)
  return `https://images.unsplash.com/${id}?auto=format&fit=crop&q=75&w=${width}`
}
