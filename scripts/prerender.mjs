// Prerender the four app routes (+ 404) into static HTML after `vite build`.
//
// Same goal as DuoStack's prerender — crawlers that never run JS (Bing, social
// previews, ChatGPT/Perplexity/Claude retrieval bots) must get the real page,
// not an empty <div id="root"> — but without a headless browser: the app is
// rendered with react-dom/server from an SSR build (dist-server/), so the step
// runs anywhere Node runs, including Vercel's build image.
//
// Assert the output, not the exit code: a prerender that "succeeds" and writes
// a shell is the exact failure this script exists to prevent.

import { readFile, writeFile, rm } from 'node:fs/promises'
import { join, dirname } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const DIST = join(ROOT, 'dist')
const SSR = join(ROOT, 'dist-server')
const imp = (p) => import(pathToFileURL(join(ROOT, p)).href)

const { render } = await import(pathToFileURL(join(SSR, 'entry-server.js')).href)
const { routeMeta, SITE_URL } = await imp('src/data/site.js')
const { headTags } = await imp('src/seo/head.js')
const S = await imp('src/seo/schema.js')
const { products } = await imp('src/data/products.js')
const { faq } = await imp('src/data/faq.js')

const template = await readFile(join(DIST, 'index.html'), 'utf8')
if (!template.includes('<!--SEO-->') || !template.includes('<!--/SEO-->')) {
  throw new Error('index.html lost its <!--SEO--> markers — head cannot be swapped per route')
}

const graphFor = (path, m) => {
  const url = `${SITE_URL}${path === '/' ? '/' : path}`
  const crumbs = path === '/' ? [['Home', '/']] : [['Home', '/'], [m.title.split(' — ')[0].split(' | ')[0], path]]
  const g = [
    ...S.baseGraph(),
    S.webPageNode({ url, title: m.title, description: m.description, image: '/og.jpg', type: path === '/catalogue' ? 'CollectionPage' : 'WebPage' }),
    S.breadcrumbNode(url, crumbs)
  ]
  if (path === '/') g.push(S.faqNode(url, faq.map((f) => ({ q: f.q, a: f.a }))), S.itemListNode(url, products, 'Wholesale jubba line sheet'))
  if (path === '/catalogue') g.push(S.itemListNode(url, products, 'Wholesale jubba catalogue'))
  return g
}

// Framer Motion server-renders `initial` (opacity:0, translate) inline. Pin
// those to their end state so a crawler that reads CSS but runs no JS does not
// see invisible blocks. React re-renders over it on load, animations included.
const settle = (html) =>
  html.replace(/style="([^"]*)"/g, (all, css) => {
    if (!/opacity:\s*0(?![.\d])/.test(css)) return all
    const kept = css
      .split(';')
      .filter((d) => d.trim() && !/^\s*(opacity|transform)\s*:/.test(d))
      .join(';')
    return kept ? `style="${kept}"` : ''
  })

const assertRendered = (html, path) => {
  const text = html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim()
  const words = text.split(' ').length
  const h1 = (html.match(/<h1[\s>]/g) || []).length
  const fail = (m) => { throw new Error(`prerender of ${path} unusable: ${m}`) }
  if (h1 !== 1) fail(`${h1} <h1> elements (want exactly 1)`)
  if (!text.includes('ALQAIRA')) fail('brand name missing')
  if (path !== '/404' && words < 250) fail(`only ${words} words`)
  return words
}

const pages = [...Object.keys(routeMeta), '/404']
for (const path of pages) {
  const is404 = path === '/404'
  const m = is404
    ? { title: 'Page not found | ALQAIRA Wholesale', description: 'That page is not on the ALQAIRA wholesale line sheet.' }
    : routeMeta[path]
  const body = settle(render(is404 ? '/__not-found__' : path))
  const words = assertRendered(body, path)
  const head = headTags({ path: is404 ? '/404' : path, title: m.title, description: m.description, noindex: is404, graph: is404 ? [] : graphFor(path, m) })
  const html = template
    .replace(/<!--SEO-->[\s\S]*?<!--\/SEO-->/, head)
    .replace('<div id="root"></div>', `<div id="root">${body}</div>`)
  // The shell's <noscript> fallback is part of the document too: the whole page needs exactly one <h1>.
  const docH1 = (html.match(/<h1[\s>]/g) || []).length
  if (docH1 !== 1) throw new Error(`prerender of ${path}: final document has ${docH1} <h1> elements (want 1)`)
  const out = path === '/' ? 'index.html' : `${path.slice(1)}.html`
  await writeFile(join(DIST, out), html, 'utf8')
  console.log(`✓ prerendered ${path.padEnd(13)} → dist/${out} (${words} words)`)
}

await rm(SSR, { recursive: true, force: true })
