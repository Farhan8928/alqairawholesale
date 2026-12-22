/**
 * Site-wide SEO constants. Imported by the React app (per-route <head>) and by
 * the Node build scripts (prerender, static pages, sitemap, llms.txt), so the
 * two can never disagree about a URL, a title or the business's NAP.
 *
 * SITE_URL is the canonical origin: the apex domain alqaira.com. www.alqaira.com
 * 301-redirects here (vercel.json). If it ever changes, change it here and in
 * public/robots.txt, index.html and scripts/generate-icons.py (og.jpg text).
 */

export const SITE_URL = 'https://alqaira.com'
export const SITE_NAME = 'ALQAIRA Wholesale'

/**
 * Google Business Profile "Alqaira Official" (knowledge-graph id from the
 * client's share link). Used as `hasMap` / `sameAs` so search engines tie this
 * site to the same entity as the Maps listing.
 */
export const GBP = {
  name: 'Alqaira Official',
  shareUrl: 'https://share.google/hZkJ1CBVQhcaxv0DM',
  kgmid: '/g/11_15x2jls',
  searchUrl: 'https://www.google.com/search?kgmid=/g/11_15x2jls'
}

/**
 * Geo position of the stitching floor, from the GPS stamp on the client's own
 * photo of it (Karivali, Bhiwandi 421302).
 */
export const GEO = {
  lat: 19.292006,
  lng: 73.040106,
  region: 'IN-MH',
  locality: 'Bhiwandi',
  district: 'Thane',
  state: 'Maharashtra',
  postalCode: '421302',
  street: 'H.No. 796/1, Nomani Compound, Karivali Nalapar, near Patra Hotel, behind Basera Hotel'
}

/** Per-route head tags for the four app routes. */
export const routeMeta = {
  '/': {
    title: 'Jubba Wholesaler in Bhiwandi — Saudi, Moroccan, Omani & Kids Jubbas | ALQAIRA',
    description:
      'Jubba and thobe wholesaler in Bhiwandi: Saudi-style, Moroccan and Omani satin and kids embroidered jubbas by the size-set pack. Ready stock, GST invoice.'
  },
  '/catalogue': {
    title: 'Wholesale Jubba Catalogue — Prices, Sizes & Packs | ALQAIRA Bhiwandi',
    description:
      'Every jubba style ALQAIRA has in stock, photographed in our Bhiwandi stockroom: wholesale price, printed MRP, reseller margin, size run and pack size for each.'
  },
  '/quick-order': {
    title: 'Quick Order — Every Jubba Style on One Screen | ALQAIRA Wholesale',
    description:
      'Key in packs for every ALQAIRA jubba style on one screen and send the order on WhatsApp. Built for repeat boutique and reseller orders.'
  },
  '/apply': {
    title: 'Open a Trade Account — Jubba Wholesale | ALQAIRA Bhiwandi',
    description:
      'Apply for an ALQAIRA wholesale trade account: PDF price list, first look at new jubba stock and GST details on file. No fee, reply within one working day.'
  }
}
