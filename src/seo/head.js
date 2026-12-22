/**
 * The <head> block every page ships — app routes (scripts/prerender.mjs) and
 * static pages (scripts/generate-pages.mjs) alike. index.html carries the home
 * version between <!--SEO--> markers; the prerender swaps it per route.
 */
import { SITE_URL, SITE_NAME, GEO } from '../data/site.js'
import { ldScript } from './schema.js'

export const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

export const KEYWORDS = [
  'jubba wholesale',
  'jubba wholesaler Bhiwandi',
  'jubba wholesale Mumbai',
  'thobe wholesale India',
  'Saudi jubba wholesale',
  'Moroccan jubba wholesale',
  'Omani jubba wholesale',
  'kids jubba wholesale',
  'Eid jubba wholesale',
  'jhubba wholesale',
  'Arabic jubba manufacturer',
  'private label jubba manufacturer',
  'kurta pathani wholesale Bhiwandi',
  'Islamic clothing wholesale Bhiwandi',
  'ALQAIRA'
]

export function headTags({
  path,
  title,
  description,
  image = '/og.jpg',
  imageAlt = 'ALQAIRA jubba stock in the Bhiwandi stockroom',
  type = 'website',
  noindex = false,
  keywords = KEYWORDS,
  graph = []
}) {
  const url = `${SITE_URL}${path === '/' ? '/' : path}`
  const img = image.startsWith('http') ? image : `${SITE_URL}${image}`
  const robots = noindex
    ? 'noindex, follow'
    : 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1'
  return `<title>${esc(title)}</title>
    <meta name="description" content="${esc(description)}" />
    <meta name="keywords" content="${esc(keywords.join(', '))}" />
    <meta name="author" content="ALQAIRA" />
    <meta name="robots" content="${robots}" />
    <meta name="googlebot" content="${robots}" />
    <meta name="bingbot" content="${noindex ? 'noindex, follow' : 'index, follow'}" />
    <link rel="canonical" href="${url}" />
    <link rel="alternate" hreflang="en-IN" href="${url}" />
    <link rel="alternate" hreflang="x-default" href="${url}" />
    <meta name="geo.region" content="${GEO.region}" />
    <meta name="geo.placename" content="${GEO.locality}, ${GEO.district}, ${GEO.state}" />
    <meta name="geo.position" content="${GEO.lat};${GEO.lng}" />
    <meta name="ICBM" content="${GEO.lat}, ${GEO.lng}" />
    <meta property="og:locale" content="en_IN" />
    <meta property="og:site_name" content="${SITE_NAME}" />
    <meta property="og:type" content="${type}" />
    <meta property="og:url" content="${url}" />
    <meta property="og:title" content="${esc(title)}" />
    <meta property="og:description" content="${esc(description)}" />
    <meta property="og:image" content="${img}" />
    <meta property="og:image:secure_url" content="${img}" />
    <meta property="og:image:alt" content="${esc(imageAlt)}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${esc(title)}" />
    <meta name="twitter:description" content="${esc(description)}" />
    <meta name="twitter:image" content="${img}" />
    <meta name="twitter:image:alt" content="${esc(imageAlt)}" />
    ${graph.length ? ldScript(graph) : ''}`
}
