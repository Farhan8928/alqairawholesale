// Static SEO pages, sitemap and llms.txt — runs after prerender.mjs.
//
// Follows the DuoStack pattern: self-contained HTML (no app bundle) for each
// buyer intent, each with its own title/description/canonical, one H1, an
// answer-first paragraph (AEO), a key-points box (GEO), real product photos,
// an FAQ, cross-links, and JSON-LD tied to the #business entity.
//
//   /<guide-slug>        ← src/data/seoPages.js   (dist/<slug>.html)
//   /jubba/<slug>        ← src/data/products.js   (dist/jubba/<slug>.html)
//   /wholesale-guides    ← hub linking every guide and product
//   /sitemap.xml         ← every URL, with image entries
//   /llms.txt            ← plain-text brief for AI answer engines
//
// Vercel serves dist/<x>.html at /<x> (cleanUrls). Pure file ops — no browser.

import { mkdir, writeFile } from 'node:fs/promises'
import { join, dirname } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const DIST = join(ROOT, 'dist')
const imp = (p) => import(pathToFileURL(join(ROOT, p)).href)

const { SITE_URL, SITE_NAME, GBP, GEO, routeMeta } = await imp('src/data/site.js')
const { products, productPath, marginOf } = await imp('src/data/products.js')
const { categories, sizeRuns, sizeRunLabel, onRequest } = await imp('src/data/categories.js')
const { contact, tiers, terms, MIN_ORDER_VALUE } = await imp('src/data/business.js')
const { seoPages } = await imp('src/data/seoPages.js')
const { headTags, esc } = await imp('src/seo/head.js')
const S = await imp('src/seo/schema.js')

const TODAY = new Date().toISOString().slice(0, 10)
const inr = (n) => '₹' + Math.round(n).toLocaleString('en-IN')
const byCode = Object.fromEntries(products.map((p) => [p.code, p]))
const pageBySlug = Object.fromEntries(seoPages.map((p) => [p.slug, p]))
const wa = (text) => `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(text)}`
const tel = `tel:+${contact.whatsapp}`
const term = (k) => terms.find((t) => t.k === k)?.v ?? ''

// ── Fail the build on broken cross-references, not in Search Console later ──
for (const p of seoPages) {
  for (const c of p.products) if (!byCode[c]) throw new Error(`${p.slug}: unknown product ${c}`)
  for (const r of p.related) if (!pageBySlug[r]) throw new Error(`${p.slug}: unknown related page ${r}`)
  if (seoPages.filter((x) => x.slug === p.slug).length > 1) throw new Error(`duplicate slug ${p.slug}`)
}

// ───────────────────────────── Shared chrome ─────────────────────────────
const CSS = `
*{box-sizing:border-box}html{-webkit-text-size-adjust:100%}
body{margin:0;background:#FAF6EE;color:#16183A;font:16px/1.6 'Hanken Grotesk',system-ui,sans-serif;-webkit-font-smoothing:antialiased}
a{color:inherit}img{display:block;max-width:100%;height:auto}
.wrap{max-width:1180px;margin:0 auto;padding:0 20px}
.display,h1,h2{font-family:'Bodoni Moda',Georgia,serif;font-weight:600;letter-spacing:-.01em;line-height:1.08}
.top{background:#0C0D22;color:#FAF6EEcc;font-size:12px}.top .wrap{display:flex;justify-content:space-between;gap:12px;padding-top:8px;padding-bottom:8px}
.top a{text-decoration:none}
header.nav{background:#FAF6EE;border-bottom:1px solid #E3DBC9;position:sticky;top:0;z-index:5}
header.nav .wrap{display:flex;align-items:center;justify-content:space-between;gap:16px;height:64px}
header.nav nav{display:flex;gap:22px;font-size:14px}header.nav nav a{text-decoration:none;color:#16183Acc}header.nav nav a:hover{color:#16183A}
.logo{display:flex;align-items:center;gap:10px;text-decoration:none}.logo img{height:22px;width:auto}
.logo span{border-left:1px solid #16183A33;padding-left:10px;font-size:11px;letter-spacing:.22em;font-weight:600;color:#16183A99}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;height:44px;padding:0 20px;border-radius:2px;font-weight:600;font-size:14px;text-decoration:none;white-space:nowrap}
.btn-primary{background:#16183A;color:#FAF6EE}.btn-primary:hover{background:#2B2F66}
.btn-gold{background:#C9A24B;color:#0C0D22}.btn-gold:hover{background:#E0C77E}
.btn-outline{border:1px solid #16183A40;color:#16183A}.btn-outline:hover{background:#16183A;color:#FAF6EE}
.btn-light{border:1px solid #FAF6EE4d;color:#FAF6EE}.btn-light:hover{background:#FAF6EE;color:#16183A}
.crumbs{font-size:13px;color:#16183A99;padding-top:22px}.crumbs a{text-decoration:none}.crumbs a:hover{text-decoration:underline}
.hero{padding:28px 0 8px}.eyebrow{font-size:11px;font-weight:600;letter-spacing:.2em;text-transform:uppercase;color:#A8842F;margin:0}
h1{font-size:clamp(2.2rem,5vw,3.6rem);margin:14px 0 0;max-width:20ch}
.answer{font-size:18px;line-height:1.65;max-width:68ch;margin:20px 0 0;color:#16183Ae6}
.byline{font-size:13px;color:#16183A8c;margin:14px 0 0}
.tldr{margin:28px 0 0;border:1px solid #E3DBC9;background:#FDFBF6;padding:20px 22px;max-width:820px}
.tldr p{margin:0 0 10px;font-size:11px;font-weight:600;letter-spacing:.2em;text-transform:uppercase;color:#16183A8c}
.tldr ul{margin:0;padding:0;list-style:none}.tldr li{position:relative;padding-left:18px;margin:6px 0;font-size:15px}
.tldr li:before{content:'';position:absolute;left:0;top:.7em;width:6px;height:6px;background:#C9A24B}
.ctas{display:flex;flex-wrap:wrap;gap:10px;margin:26px 0 0}
section.block{padding:56px 0 0}h2{font-size:clamp(1.7rem,3vw,2.3rem);margin:0 0 16px}
.prose p{max-width:70ch;margin:0 0 14px;color:#16183Ad9}
.grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:28px 16px}
@media(min-width:900px){.grid{grid-template-columns:repeat(3,minmax(0,1fr));gap:36px 20px}}
.card{display:flex;flex-direction:column;text-decoration:none}
.card .ph{position:relative;aspect-ratio:4/5;background:#F2ECDF;overflow:hidden}.card .ph img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.card .tag{position:absolute;left:10px;top:10px;background:#FDFBF6f2;font-size:11px;font-weight:600;padding:3px 8px;border-radius:2px}
.card .code{font-size:11px;font-weight:600;letter-spacing:.08em;color:#16183A80;margin:14px 0 0}
.card h3{font-size:15px;margin:2px 0 0;line-height:1.35}.card:hover h3{text-decoration:underline;text-underline-offset:4px}
.card .sub{font-size:13px;color:#16183A99;margin:2px 0 0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.card .price{display:flex;justify-content:space-between;align-items:baseline;gap:8px;border-top:1px solid #E3DBC9;margin-top:auto;padding-top:10px;margin-top:12px}
.card .price b{font-size:18px}.card .price small{font-size:12px;color:#16183A99}
table{width:100%;border-collapse:collapse;font-size:14px;margin:4px 0 0}caption{text-align:left;font-size:12px;color:#16183A8c;padding:0 0 8px}
th{text-align:left;font-size:12px;font-weight:600;color:#16183A8c;border-bottom:1px solid #E3DBC9;padding:10px 12px 10px 0}
td{border-bottom:1px solid #E3DBC9;padding:12px 12px 12px 0;vertical-align:top}.tw{overflow-x:auto}
details{border-top:1px solid #E3DBC9;padding:16px 0}details:last-child{border-bottom:1px solid #E3DBC9}
summary{cursor:pointer;font-weight:600;list-style:none;display:flex;justify-content:space-between;gap:16px}
summary::-webkit-details-marker{display:none}summary:after{content:'+';font-weight:400;font-size:20px;line-height:1}details[open] summary:after{content:'–'}
details p{margin:10px 0 0;color:#16183Acc;max-width:72ch}
.faq{max-width:860px}
.related{display:grid;gap:10px}@media(min-width:760px){.related{grid-template-columns:repeat(3,1fr)}}
.related a{display:block;border:1px solid #E3DBC9;background:#FDFBF6;padding:18px;text-decoration:none}.related a:hover{border-color:#16183A}
.related b{display:block;font-family:'Bodoni Moda',Georgia,serif;font-size:20px;font-weight:600;margin-bottom:6px}.related span{font-size:13px;color:#16183A99;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}
.band{background:#16183A;color:#FAF6EE;margin:72px 0 0;padding:56px 0}.band h2{color:#FAF6EE}
.band .cols{display:grid;gap:28px}@media(min-width:900px){.band .cols{grid-template-columns:1.2fr 1fr;align-items:end}}
.band p{color:#FAF6EEbf;margin:0 0 8px}.band dl{display:grid;grid-template-columns:72px 1fr;gap:6px 12px;font-size:14px;margin:0}.band dt{color:#FAF6EE80}.band dd{margin:0}
footer{background:#0C0D22;color:#FAF6EE99;font-size:13px;padding:28px 0 96px}footer .wrap{display:flex;flex-wrap:wrap;justify-content:space-between;gap:12px}footer a{text-decoration:none}footer a:hover{color:#E0C77E}
.gallery{display:grid;gap:6px;grid-template-columns:repeat(2,1fr)}.gallery img{width:100%;aspect-ratio:4/5;object-fit:cover;background:#F2ECDF}
.gallery img:first-child{grid-column:1/-1}
@media(min-width:900px){.pgrid{display:grid;grid-template-columns:1.05fr 1fr;gap:44px;align-items:start}.pgrid .gallery{position:sticky;top:84px}}
.specs{display:grid;grid-template-columns:120px 1fr;gap:10px 14px;font-size:14px;margin:22px 0 0}.specs dt{color:#16183A8c}.specs dd{margin:0;font-weight:500}
.pricebox{display:flex;justify-content:space-between;align-items:end;gap:16px;border-top:1px solid #E3DBC9;border-bottom:1px solid #E3DBC9;padding:16px 0;margin:22px 0 0}
.pricebox .big{font-size:32px;font-weight:700;line-height:1}.pricebox small{display:block;font-size:12px;color:#16183A8c}
.sticky{position:fixed;left:0;right:0;bottom:0;z-index:6;display:flex;gap:8px;padding:10px 12px calc(10px + env(safe-area-inset-bottom));background:#0C0D22f2}
.sticky a{flex:1}@media(min-width:900px){.sticky{left:auto;right:24px;bottom:24px;padding:0;background:none}.sticky a:first-child{display:none}}
@media(max-width:899px){header.nav nav{display:none}.pgrid>div+div{margin-top:28px}}
@media(max-width:480px){.logo span{display:none}header.nav .btn{height:40px;padding:0 14px;font-size:13px}}
`

const chrome = (path, title, inner) => `
  <div class="top"><div class="wrap"><span>Trade buyers only · GST invoice on every order · Bhiwandi, Maharashtra</span><a href="${tel}">${esc(contact.phone)}</a></div></div>
  <header class="nav"><div class="wrap">
    <a class="logo" href="/" aria-label="ALQAIRA Wholesale home"><img src="/alqaira-wordmark.png" alt="ALQAIRA" width="634" height="113" /><span>WHOLESALE</span></a>
    <nav aria-label="Main"><a href="/catalogue">Catalogue</a><a href="/quick-order">Quick order</a><a href="/wholesale-guides">Guides</a><a href="/jubba-wholesale-price-list">Price list</a><a href="/#floor">Our floor</a></nav>
    <a class="btn btn-primary" href="/apply" style="height:38px;font-size:13px">Open trade account</a>
  </div></header>
  <main>${inner}</main>
  <section class="band"><div class="wrap cols">
    <div>
      <h2>Order on WhatsApp, or visit the stockroom</h2>
      <p>Send styles and packs in one message; we reply with a proforma invoice the same working day.</p>
      <div class="ctas">
        <a class="btn btn-gold" href="${wa(`Hi ALQAIRA, I found you via ${title}. Please send the wholesale price list.`)}">WhatsApp the wholesale desk</a>
        <a class="btn btn-light" href="/catalogue">Browse the catalogue</a>
      </div>
    </div>
    <dl>
      <dt>Address</dt><dd>${esc(contact.address)}</dd>
      <dt>Phone</dt><dd><a href="${tel}">${esc(contact.phone)}</a></dd>
      <dt>GSTIN</dt><dd>${esc(contact.gstin)}</dd>
      <dt>Hours</dt><dd>${esc(contact.hours)}</dd>
      <dt>Maps</dt><dd><a href="${GBP.shareUrl}" rel="noopener">${esc(GBP.name)} on Google</a></dd>
    </dl>
  </div></section>
  <footer><div class="wrap"><span>© ${new Date().getFullYear()} ${contact.brand}. Trade and wholesale supply only. Prices exclude GST and freight.</span><span><a href="/wholesale-guides">All wholesale guides</a> · <a href="/catalogue">Catalogue</a> · <a href="/apply">Trade account</a></span></div></footer>
  <div class="sticky"><a class="btn btn-light" href="${tel}">Call</a><a class="btn btn-gold" href="${wa(`Hi ALQAIRA, I'm on ${SITE_URL}${path}. `)}">WhatsApp</a></div>`

const doc = ({ path, title, description, image, imageAlt, type, graph, body }) => `<!doctype html>
<html lang="en-IN">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
    ${headTags({ path, title, description, image, imageAlt, type, graph })}
    <meta name="theme-color" content="#16183A" />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
    <link rel="manifest" href="/site.webmanifest" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=Bodoni+Moda:opsz,wght@6..96,600&family=Hanken+Grotesk:wght@400;500;600;700&display=swap" rel="stylesheet" />
    <style>${CSS.replace(/\n/g, '')}</style>
  </head>
  <body>${body}</body>
</html>
`

const crumbsHtml = (items) =>
  `<nav class="crumbs wrap" aria-label="Breadcrumb">${items
    .map(([n, h], i) => (i === items.length - 1 ? `<span aria-current="page">${esc(n)}</span>` : `<a href="${h}">${esc(n)}</a>`))
    .join(' / ')}</nav>`

const card = (p) => `<a class="card" href="${productPath(p)}">
  <div class="ph"><img src="${p.images[0]}" alt="${esc(`${p.name}, ${p.colour} — ALQAIRA wholesale stock`)}" loading="lazy" width="1000" height="1250" /><span class="tag">${esc(p.dispatch)}</span></div>
  <p class="code">${p.code}</p><h3>${esc(p.name)}</h3><p class="sub">${esc(p.colour)} · ${esc(p.fabric)}</p>
  <div class="price"><span><b>${inr(p.price)}</b><small> /pc</small></span><small>MRP ${inr(p.mrp)} · ${marginOf(p)}% margin</small></div>
</a>`

const faqHtml = (faqs) => `<div class="faq">${faqs
  .map((f, i) => `<details${i === 0 ? ' open' : ''}><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`)
  .join('')}</div>`

const tableHtml = (t) => `<div class="tw"><table><caption>${esc(t.caption)}</caption><thead><tr>${t.head
  .map((h) => `<th scope="col">${esc(h)}</th>`)
  .join('')}</tr></thead><tbody>${t.rows
  .map((r) => `<tr>${r.map((c, i) => (i === 0 ? `<th scope="row" style="font-size:14px;color:#16183A">${esc(c)}</th>` : `<td>${esc(c)}</td>`)).join('')}</tr>`)
  .join('')}</tbody></table></div>`

const urls = [] // for the sitemap: { loc, priority, changefreq, images: [{loc, title}] }
const write = async (rel, html) => {
  const f = join(DIST, rel)
  await mkdir(dirname(f), { recursive: true })
  await writeFile(f, html, 'utf8')
}

// ───────────────────────────── Guide pages ─────────────────────────────
for (const pg of seoPages) {
  const path = `/${pg.slug}`
  const url = `${SITE_URL}${path}`
  const list = pg.products.map((c) => byCode[c])
  const hero = list[0]?.images[0] ?? '/og.jpg'
  const crumbs = [['Home', '/'], ['Wholesale guides', '/wholesale-guides'], [pg.h1, path]]
  const graph = [
    ...S.baseGraph(),
    { ...S.webPageNode({ url, title: pg.metaTitle, description: pg.metaDescription, image: hero, dateModified: TODAY }), abstract: pg.aeoAnswer, keywords: pg.keyword, speakable: { '@type': 'SpeakableSpecification', cssSelector: ['h1', '.answer', '.tldr'] } },
    S.breadcrumbNode(url, crumbs),
    S.faqNode(url, pg.faqs),
    // Summary-page pattern: an ItemList of product URLs; full Product markup
    // lives only on each product's own page.
    ...(list.length ? [S.itemListNode(url, list, pg.h1)] : [])
  ]
  const body = chrome(path, pg.h1, `
    ${crumbsHtml(crumbs)}
    <div class="wrap">
      <div class="hero">
        <p class="eyebrow">${esc(pg.eyebrow)}</p>
        <h1>${esc(pg.h1)}</h1>
        <p class="answer">${esc(pg.aeoAnswer)}</p>
        <p class="byline">ALQAIRA wholesale desk, Bhiwandi · Updated <time datetime="${TODAY}">${new Date(TODAY).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</time></p>
        <aside class="tldr" aria-label="Key points"><p>Key points</p><ul>${pg.tldr.map((t) => `<li>${esc(t)}</li>`).join('')}</ul></aside>
        <div class="ctas">
          <a class="btn btn-primary" href="/catalogue">See every style and price</a>
          <a class="btn btn-outline" href="${wa(`Hi ALQAIRA, I'm interested in ${pg.keyword}. Please send prices and today's stock photos.`)}">Ask on WhatsApp</a>
        </div>
      </div>
      ${list.length ? `<section class="block"><h2>In stock now</h2><div class="grid">${list.map(card).join('')}</div></section>` : ''}
      ${pg.table ? `<section class="block"><h2>${esc(pg.table.caption)}</h2>${tableHtml(pg.table)}</section>` : ''}
      ${pg.sections.map((s) => `<section class="block prose"><h2>${esc(s.h2)}</h2>${s.body.map((b) => `<p>${esc(b)}</p>`).join('')}</section>`).join('')}
      <section class="block"><h2>Questions buyers ask</h2>${faqHtml(pg.faqs)}</section>
      <section class="block"><h2>Related guides</h2><div class="related">${pg.related
        .map((r) => `<a href="/${r}"><b>${esc(pageBySlug[r].h1)}</b><span>${esc(pageBySlug[r].metaDescription)}</span></a>`)
        .join('')}</div></section>
    </div>`)
  await write(`${pg.slug}.html`, doc({ path, title: pg.metaTitle, description: pg.metaDescription, image: hero, imageAlt: pg.h1, type: 'article', graph, body }))
  urls.push({ loc: url, priority: '0.8', changefreq: 'weekly', images: list.slice(0, 6).map((p) => ({ loc: p.images[0], title: p.name })) })
}

// ───────────────────────────── Product pages ─────────────────────────────
// Main photo spans the row; the thumbnails below fill whole rows (3 → one row of 3, 1 → full width).
const thumbCols = (n) => (n % 3 === 0 ? 3 : n % 2 === 0 ? 2 : Math.min(n, 3))
for (const p of products) {
  const path = productPath(p)
  const url = `${SITE_URL}${path}`
  const cat = categories.find((c) => c.key === p.category)
  const run = sizeRuns[p.run]
  const crumbs = [['Home', '/'], ['Catalogue', '/catalogue'], [cat.name, `/catalogue?category=${cat.key}`], [p.name, path]]
  const faqs = [
    { q: `What sizes does the ${p.name} come in?`, a: `${run.join(', ')} (${sizeRunLabel[p.run].toLowerCase()}). One pack is one piece of each — ${run.length} pieces.` },
    { q: `What is the minimum order for ${p.code}?`, a: `One size-set pack (${run.length} pieces) of this style, inside an order of at least ${inr(MIN_ORDER_VALUE)} across any styles.` },
    { q: 'Can I buy a sample first?', a: term('Samples') },
    { q: 'How fast is dispatch?', a: term('Dispatch') }
  ]
  const siblings = products.filter((x) => x.category === p.category && x.code !== p.code).slice(0, 3)
  const title = `${p.name} — Wholesale ${inr(p.price)}/pc | ${p.code} | ALQAIRA Bhiwandi`
  const description = `${p.name} wholesale from Bhiwandi at ${inr(p.price)}/pc (MRP ${inr(p.mrp)}, ${marginOf(p)}% margin). ${p.fabric}, sizes ${run[0]}–${run.at(-1)}, pack of ${run.length}. ${p.dispatch}.`
  const graph = [
    ...S.baseGraph(),
    S.webPageNode({ url, title, description, image: p.images[0], type: 'ItemPage', dateModified: TODAY }),
    S.breadcrumbNode(url, crumbs),
    S.productNode(p),
    S.faqNode(url, faqs)
  ]
  const body = chrome(path, p.name, `
    ${crumbsHtml(crumbs)}
    <div class="wrap" style="padding-top:24px">
      <div class="pgrid">
        <div class="gallery" style="grid-template-columns:repeat(${thumbCols(p.images.length - 1)},1fr)">${p.images.map((src, i) => `<img src="${src}" alt="${esc(`${p.name} — photo ${i + 1} of ${p.images.length}, real stock`)}" ${i ? 'loading="lazy"' : 'fetchpriority="high"'} width="1000" height="1250" />`).join('')}</div>
        <div>
          <p class="eyebrow">${esc(cat.name)} · ${p.code}</p>
          <h1 style="font-size:clamp(2rem,4vw,3rem)">${esc(p.name)}</h1>
          <p class="answer" style="font-size:16px">${esc(`${p.details} Colours: ${p.colour}. Fabric: ${p.fabric.replace(/^Fabric on request$/, 'on request')}.`)}</p>
          <div class="pricebox">
            <div><small>Wholesale, per piece</small><span class="big">${inr(p.price)}</span></div>
            <div style="text-align:right"><small>Printed MRP</small><b>${inr(p.mrp)}</b><small style="color:#16183A">${marginOf(p)}% reseller margin</small></div>
          </div>
          ${tableHtml({ caption: 'Per-piece price by total pieces on your order (all styles combined)', head: ['Tier', 'Pieces', 'Per piece'], rows: tiers.map((t) => [t.label, t.max === Infinity ? `${t.min}+` : `${t.min || 1}–${t.max}`, inr(p.price * (1 - t.off))]) })}
          <div class="ctas">
            <a class="btn btn-primary" href="/catalogue?style=${p.code}">Add to order sheet</a>
            <a class="btn btn-outline" href="${wa(`Hi, I'd like a sample of ${p.code} ${p.name} (${p.colour}). Size: `)}">Buy one sample first</a>
          </div>
          <dl class="specs">
            <dt>Fabric</dt><dd>${esc(p.fabric)}</dd>
            <dt>Colours</dt><dd>${esc(p.colour)}</dd>
            <dt>Sizes</dt><dd>${esc(run.join(', '))} (${esc(sizeRunLabel[p.run].toLowerCase())})</dd>
            <dt>Pack</dt><dd>${run.length} pieces — one of each size</dd>
            <dt>Construction</dt><dd>${esc(p.details)}</dd>
            <dt>Suits</dt><dd>${esc(p.occasions.join(', '))}</dd>
            <dt>Dispatch</dt><dd>${esc(p.dispatch)}</dd>
            <dt>Photos</dt><dd>Real stock, shot in our Bhiwandi stockroom</dd>
          </dl>
        </div>
      </div>
      <section class="block"><h2>Questions about this style</h2>${faqHtml(faqs)}</section>
      ${siblings.length ? `<section class="block"><h2>More in ${esc(cat.name)}</h2><div class="grid">${siblings.map(card).join('')}</div></section>` : ''}
    </div>`)
  await write(`${path.slice(1)}.html`, doc({ path, title, description, image: p.images[0], imageAlt: `${p.name}, ${p.colour}`, type: 'product', graph, body }))
  urls.push({ loc: url, priority: '0.7', changefreq: 'weekly', images: p.images.map((src, i) => ({ loc: src, title: `${p.name} — photo ${i + 1}` })) })
}

// ───────────────────────────── Guides hub ─────────────────────────────
{
  const path = '/wholesale-guides'
  const url = `${SITE_URL}${path}`
  const title = 'Jubba Wholesale Guides — Prices, Styles, Eid & Private Label | ALQAIRA'
  const description = 'Every ALQAIRA wholesale guide in one place: jubba prices, Saudi, Moroccan, Omani and kids styles, Eid ordering timeline, private label and buying from Bhiwandi.'
  const crumbs = [['Home', '/'], ['Wholesale guides', path]]
  const graph = [
    ...S.baseGraph(),
    S.webPageNode({ url, title, description, type: 'CollectionPage', dateModified: TODAY }),
    S.breadcrumbNode(url, crumbs),
    { '@type': 'ItemList', '@id': `${url}#guides`, itemListElement: seoPages.map((g, i) => ({ '@type': 'ListItem', position: i + 1, url: `${SITE_URL}/${g.slug}`, name: g.h1 })) }
  ]
  const body = chrome(path, 'Wholesale guides', `
    ${crumbsHtml(crumbs)}
    <div class="wrap">
      <div class="hero"><p class="eyebrow">ALQAIRA · Bhiwandi</p><h1>Jubba wholesale guides</h1>
      <p class="answer">Straight answers for shops and resellers buying jubbas wholesale: what each style costs, how packs and minimums work, what to stock for Eid, and how to buy from our Bhiwandi stockroom.</p></div>
      <section class="block"><div class="related">${seoPages.map((g) => `<a href="/${g.slug}"><b>${esc(g.h1)}</b><span>${esc(g.metaDescription.slice(0, 120))}…</span></a>`).join('')}</div></section>
      <section class="block"><h2>Every style</h2><div class="grid">${products.map(card).join('')}</div></section>
      <section class="block prose"><h2>Also in stock</h2><p>${esc(onRequest.join(', '))} — ask on WhatsApp for today’s photos and prices.</p></section>
    </div>`)
  await write('wholesale-guides.html', doc({ path, title, description, image: '/og.jpg', graph, body }))
  urls.push({ loc: url, priority: '0.8', changefreq: 'weekly', images: [] })
}

// ───────────────────────────── Sitemap ─────────────────────────────
const appUrls = [
  { loc: `${SITE_URL}/`, priority: '1.0', changefreq: 'weekly', images: [{ loc: '/site/hero-mannequins.jpg', title: 'ALQAIRA jubbas in the Bhiwandi stockroom' }, { loc: '/site/factory-floor.jpg', title: 'ALQAIRA stitching floor, Karivali, Bhiwandi' }, { loc: '/site/shop-signboard.jpg', title: 'ALQAIRA shop signboard, Nomani Compound, Bhiwandi' }] },
  { loc: `${SITE_URL}/catalogue`, priority: '0.9', changefreq: 'weekly', images: products.map((p) => ({ loc: p.images[0], title: p.name })) },
  { loc: `${SITE_URL}/quick-order`, priority: '0.5', changefreq: 'monthly', images: [] },
  { loc: `${SITE_URL}/apply`, priority: '0.6', changefreq: 'monthly', images: [] }
]
const xmlEsc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;')
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${[...appUrls, ...urls]
  .map(
    (u) => `  <url>
    <loc>${xmlEsc(u.loc)}</loc>
    <lastmod>${TODAY}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
    <xhtml:link rel="alternate" hreflang="en-IN" href="${xmlEsc(u.loc)}" />
${u.images.map((im) => `    <image:image><image:loc>${xmlEsc(SITE_URL + im.loc)}</image:loc><image:title>${xmlEsc(im.title)}</image:title></image:image>`).join('\n')}
  </url>`
  )
  .join('\n')}
</urlset>
`
await writeFile(join(DIST, 'sitemap.xml'), sitemap.replace(/\n\n/g, '\n'), 'utf8')

// ───────────────────────────── llms.txt ─────────────────────────────
const llms = `# ALQAIRA Wholesale

> ALQAIRA ("${GBP.name}" on Google) is a jubba and thobe wholesaler with its own stitching floor and stockroom in Karivali, Bhiwandi, Maharashtra, India. It sells Saudi-style, Moroccan satin, Omani satin and kids embroidered jubbas to shops, boutiques and resellers by the size-set pack, with a GST tax invoice on every order. Orders are placed on WhatsApp.

## Business

- Name: ALQAIRA (signboard: "ALQAIRA — Premium Kurta & Jubba, Wholesale and Retail")
- Address: ${contact.address}, ${GEO.state}, India
- GSTIN: ${contact.gstin}
- Phone / WhatsApp: ${contact.phone}
- Hours: ${contact.hours}
- Google Business Profile: ${GBP.shareUrl}
- Website: ${SITE_URL}/
- Ranges also stocked (ask for photos): ${onRequest.join(', ')}

## Wholesale terms

- Order minimum: ${inr(MIN_ORDER_VALUE)} per order, mixed across any styles.
- Per style: one size-set pack (one piece of every size in the run).
- Volume tiers on total pieces per order: ${tiers.map((t) => `${t.label} ${t.max === Infinity ? `${t.min}+` : `${t.min || 1}–${t.max}`} pcs${t.off ? ` −${Math.round(t.off * 100)}%` : ' list price'}`).join('; ')}.
${terms.filter((t) => !['Minimum order', 'Per style'].includes(t.k)).map((t) => `- ${t.k}: ${t.v}`).join('\n')}

## Styles in stock (wholesale price per piece, before GST)

${products.map((p) => `- [${p.name}](${SITE_URL}${productPath(p)}) — ${p.code}. ${p.fabric}; ${p.colour}. ${inr(p.price)}/pc, MRP ${inr(p.mrp)} (${marginOf(p)}% margin). Sizes ${sizeRuns[p.run].join(', ')}; pack of ${sizeRuns[p.run].length}. ${p.dispatch}.`).join('\n')}

## Guides

${seoPages.map((g) => `- [${g.h1}](${SITE_URL}/${g.slug}): ${g.aeoAnswer}`).join('\n')}

## App pages

${Object.entries(routeMeta).map(([p, m]) => `- [${m.title}](${SITE_URL}${p === '/' ? '/' : p}): ${m.description}`).join('\n')}

Every product photo on the site is of ALQAIRA's own stock, photographed in the Bhiwandi stockroom.
Last updated: ${TODAY}
`
await writeFile(join(DIST, 'llms.txt'), llms, 'utf8')

console.log(`✓ ${seoPages.length} guide pages, ${products.length} product pages, hub, sitemap (${appUrls.length + urls.length} URLs), llms.txt`)
