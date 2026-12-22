import { useEffect } from 'react'
import { SITE_URL, routeMeta } from '../data/site.js'

function setMeta(attr, key, content) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

/**
 * Keeps <title>, description, canonical and the OG/Twitter mirrors in step
 * with client-side navigation. The prerendered HTML already ships the right
 * tags for each route (scripts/prerender.mjs); this only matters once React
 * has taken over and the visitor moves between routes without a reload.
 */
export default function useSeo(path, { noindex = false } = {}) {
  useEffect(() => {
    const m = routeMeta[path]
    const robots = noindex ? 'noindex, follow' : 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1'
    setMeta('name', 'robots', robots)
    if (!m) return
    const url = `${SITE_URL}${path === '/' ? '/' : path}`
    document.title = m.title
    setMeta('name', 'description', m.description)
    setMeta('property', 'og:title', m.title)
    setMeta('property', 'og:description', m.description)
    setMeta('property', 'og:url', url)
    setMeta('name', 'twitter:title', m.title)
    setMeta('name', 'twitter:description', m.description)
    document.head.querySelector('link[rel="canonical"]')?.setAttribute('href', url)
  }, [path, noindex])
}
