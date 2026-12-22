/**
 * JSON-LD builders shared by scripts/prerender.mjs (app routes) and
 * scripts/generate-pages.mjs (static guide + product pages).
 *
 * Every page ships the same #organization and #business nodes, and every
 * product / FAQ / breadcrumb points back at them by @id, so search engines and
 * AI answer engines see one entity — the same one as the Google Business
 * Profile "Alqaira Official" (linked via hasMap + sameAs).
 *
 * Deliberately left out until the client confirms them: email (placeholder in
 * business.js), ratings/reviews (we have none — never invent them).
 */

import { SITE_URL, SITE_NAME, GBP, GEO } from '../data/site.js'
import { contact, tiers } from '../data/business.js'
import { products, productPath } from '../data/products.js'
import { categories, sizeRuns } from '../data/categories.js'

export const abs = (path) => (path.startsWith('http') ? path : `${SITE_URL}${path}`)
const ORG = `${SITE_URL}/#organization`
const BIZ = `${SITE_URL}/#business`
const SITE = `${SITE_URL}/#website`

const phoneE164 = '+' + contact.whatsapp
const phoneSchema = `+91-${contact.whatsapp.slice(2, 5)}-${contact.whatsapp.slice(5, 8)}-${contact.whatsapp.slice(8)}`

const address = {
  '@type': 'PostalAddress',
  streetAddress: GEO.street,
  addressLocality: GEO.locality,
  addressRegion: GEO.state,
  postalCode: GEO.postalCode,
  addressCountry: 'IN'
}

const gulf = ['United Arab Emirates', 'Saudi Arabia', 'Oman', 'Qatar', 'Kuwait', 'Bahrain']

export const knowsAbout = [
  'Jubba wholesale',
  'Thobe wholesale',
  'Saudi-style jubba',
  'Moroccan satin jubba',
  'Omani satin jubba',
  'Kids embroidered jubba',
  'Private label jubba manufacturing',
  'Kurta pajama',
  'Pathani suit',
  'Islamic wear'
]

export function organizationNode() {
  return {
    '@type': 'Organization',
    '@id': ORG,
    name: contact.brand,
    alternateName: [GBP.name, SITE_NAME, 'Alqaira Premium Kurta & Jubba'],
    url: `${SITE_URL}/`,
    logo: { '@type': 'ImageObject', url: abs('/icon-512.png'), width: 512, height: 512 },
    image: abs('/og.jpg'),
    description:
      'ALQAIRA makes and wholesales jubbas, thobes, kurtas and pathani suits from its stitching floor and stockroom in Bhiwandi, Maharashtra.',
    telephone: phoneSchema,
    taxID: contact.gstin,
    address,
    sameAs: [GBP.searchUrl, GBP.shareUrl],
    contactPoint: [
      {
        '@type': 'ContactPoint',
        telephone: phoneSchema,
        contactType: 'sales',
        areaServed: ['IN', 'AE', 'SA', 'OM', 'QA', 'KW', 'BH'],
        availableLanguage: ['en', 'hi', 'ur', 'mr']
      }
    ]
  }
}

export function businessNode() {
  return {
    '@type': ['WholesaleStore', 'ClothingStore'],
    '@id': BIZ,
    name: contact.brand,
    alternateName: GBP.name,
    parentOrganization: { '@id': ORG },
    url: `${SITE_URL}/`,
    image: [abs('/og.jpg'), abs('/site/factory-floor.jpg'), abs('/site/shop-signboard.jpg'), abs('/site/warehouse-bundles.jpg')],
    logo: abs('/icon-512.png'),
    description:
      'Jubba and thobe wholesaler in Karivali, Bhiwandi. Saudi-style, Moroccan and Omani satin and kids embroidered jubbas sold to shops and resellers by the size-set pack, with GST invoice.',
    telephone: phoneSchema,
    taxID: contact.gstin,
    priceRange: '₹₹',
    currenciesAccepted: 'INR',
    paymentAccepted: 'UPI, NEFT, RTGS',
    address,
    geo: { '@type': 'GeoCoordinates', latitude: GEO.lat, longitude: GEO.lng },
    hasMap: GBP.shareUrl,
    sameAs: [GBP.searchUrl],
    // ⚠️ Hours come from business.js — confirm against the Google Business Profile.
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        opens: '10:00',
        closes: '19:00'
      }
    ],
    areaServed: [
      { '@type': 'City', name: 'Bhiwandi' },
      { '@type': 'City', name: 'Mumbai' },
      { '@type': 'City', name: 'Thane' },
      { '@type': 'AdministrativeArea', name: 'Maharashtra' },
      { '@type': 'Country', name: 'India' },
      ...gulf.map((name) => ({ '@type': 'Country', name }))
    ],
    knowsAbout,
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Wholesale jubba line sheet',
      itemListElement: categories.map((c) => ({
        '@type': 'OfferCatalog',
        name: c.name,
        itemListElement: products
          .filter((p) => p.category === c.key)
          .map((p) => ({ '@type': 'Offer', itemOffered: { '@id': `${abs(productPath(p))}#product` } }))
      }))
    }
  }
}

export function websiteNode() {
  return {
    '@type': 'WebSite',
    '@id': SITE,
    url: `${SITE_URL}/`,
    name: SITE_NAME,
    inLanguage: 'en-IN',
    publisher: { '@id': ORG },
    potentialAction: {
      '@type': 'SearchAction',
      target: { '@type': 'EntryPoint', urlTemplate: `${SITE_URL}/catalogue?q={search_term_string}` },
      'query-input': 'required name=search_term_string'
    }
  }
}

export function webPageNode({ url, title, description, image, type = 'WebPage', dateModified }) {
  return {
    '@type': type,
    '@id': `${url}#webpage`,
    url,
    name: title,
    description,
    inLanguage: 'en-IN',
    isPartOf: { '@id': SITE },
    about: { '@id': BIZ },
    publisher: { '@id': ORG },
    ...(image ? { primaryImageOfPage: { '@type': 'ImageObject', url: abs(image) } } : {}),
    ...(dateModified ? { dateModified } : {})
  }
}

export function breadcrumbNode(url, items) {
  return {
    '@type': 'BreadcrumbList',
    '@id': `${url}#breadcrumb`,
    itemListElement: items.map(([name, path], i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name,
      item: abs(path)
    }))
  }
}

export function faqNode(url, faqs) {
  return {
    '@type': 'FAQPage',
    '@id': `${url}#faq`,
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a }
    }))
  }
}

export function productNode(p) {
  const url = abs(productPath(p))
  const run = sizeRuns[p.run]
  return {
    '@type': 'Product',
    '@id': `${url}#product`,
    url,
    name: p.name,
    sku: p.code,
    brand: { '@type': 'Brand', name: contact.brand },
    manufacturer: { '@id': ORG },
    image: p.images.map(abs),
    description: `${p.name} — ${p.details} Fabric: ${p.fabric}. Colours: ${p.colour}. Sold wholesale by the size-set pack (${run.join(', ')}).`,
    material: p.fabric,
    color: p.colour,
    size: run.join(', '),
    category: 'Apparel & Accessories > Clothing > Traditional & Ceremonial Clothing',
    audience: {
      '@type': 'PeopleAudience',
      suggestedGender: 'male',
      ...(p.audience === 'Kids' ? { suggestedMaxAge: 12 } : { suggestedMinAge: 13 })
    },
    countryOfOrigin: { '@type': 'Country', name: 'India' },
    offers: {
      '@type': 'Offer',
      url,
      price: p.price,
      priceCurrency: 'INR',
      availability: p.dispatch === 'Ready stock' ? 'https://schema.org/InStock' : 'https://schema.org/PreOrder',
      itemCondition: 'https://schema.org/NewCondition',
      businessFunction: 'http://purl.org/goodrelations/v1#Sell',
      eligibleCustomerType: 'http://purl.org/goodrelations/v1#Reseller',
      eligibleQuantity: { '@type': 'QuantitativeValue', minValue: run.length, unitText: 'pieces' },
      priceSpecification: tiers.map((t) => ({
        '@type': 'UnitPriceSpecification',
        price: Math.round(p.price * (1 - t.off)),
        priceCurrency: 'INR',
        valueAddedTaxIncluded: false,
        eligibleQuantity: {
          '@type': 'QuantitativeValue',
          minValue: Math.max(1, t.min),
          ...(t.max === Infinity ? {} : { maxValue: t.max }),
          unitText: 'pieces per order'
        }
      })),
      seller: { '@id': BIZ }
    }
  }
}

export function itemListNode(url, list, name) {
  return {
    '@type': 'ItemList',
    '@id': `${url}#items`,
    name,
    numberOfItems: list.length,
    itemListElement: list.map((p, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      url: abs(productPath(p)),
      name: p.name
    }))
  }
}

/** The nodes every page carries. */
export const baseGraph = () => [organizationNode(), businessNode(), websiteNode()]

export const ldScript = (graph) =>
  `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c')}</script>`

export { phoneE164 }
