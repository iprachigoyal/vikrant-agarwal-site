// Turns a path in /public (for example "/media/hero.mp4") into a URL that also
// works when the site is served from a sub-path such as GitHub Pages.
export function asset(path: string) {
  return import.meta.env.BASE_URL + path.replace(/^\//, '')
}
