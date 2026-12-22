/**
 * The wholesale line sheet.
 *
 * Every style here is one the client photographed in stock (Dec 2026 shoot,
 * sent on WhatsApp). Fabric names and size runs are taken from the client's
 * own captions on those photos — "tr 52-58", "Lexus Japan fabric",
 * "50*58 Saudi armani", "50*56 Morocco satin", "1*12 Unasha satin".
 *
 * `price` is the per-piece wholesale price before tier discount and GST.
 * `mrp` is the suggested retail price we print on the tag — the gap is the
 * reseller's margin, shown on every card because it is the number a boutique
 * owner actually decides on.
 *
 * ⚠️ Prices and MRPs are still PLACEHOLDERS. Confirm with the client, along
 *    with each `details` line — they describe what the photos show, nothing more.
 * ⚠️ `gsm`, `opacity` and `lining` are left out until the client confirms
 *    them; the product drawer hides any spec that is missing rather than
 *    printing a guess.
 *
 * Photos: public/products/<key>-<n>.jpg, 4:5, cropped from the client's
 * originals to remove phone timestamps, captions and marker numbers.
 */

const gallery = (key, n) => Array.from({ length: n }, (_, i) => `/products/${key}-${i + 1}.jpg`)

const READY = 'Ready stock'

export const products = [
  // ─────────────── Men · Saudi-style jubbas ───────────────
  {
    code: 'AQ-SJ-101',
    slug: 'saudi-jubba-tr-fabric',
    name: 'Saudi-style Jubba · TR',
    category: 'saudi',
    audience: 'Men',
    run: 'thobeTR',
    colour: 'White, black, navy',
    fabric: 'TR suiting',
    details:
      'Stand collar with contrast band, square metal buttons on the placket, chest pocket with metal badge, buttoned cuffs.',
    occasions: ['Friday', 'Everyday', 'Eid'],
    price: 690,
    mrp: 1499,
    dispatch: READY,
    images: gallery('saudi-tr', 4)
  },
  {
    code: 'AQ-SJ-102',
    slug: 'saudi-jubba-lexus-japan-fabric',
    name: 'Saudi-style Jubba · Lexus Japan',
    category: 'saudi',
    audience: 'Men',
    run: 'thobe',
    colour: 'Beige, cream, olive, navy, grey, black + more',
    fabric: 'Lexus Japan fabric',
    details:
      'Stand collar, diamond metal buttons, chest pocket with metal badge, buttoned cuffs. Woven size label in every piece.',
    occasions: ['Eid', 'Friday', 'Wedding & Nikah'],
    price: 740,
    mrp: 1599,
    dispatch: READY,
    images: gallery('saudi-lexus', 4)
  },
  {
    code: 'AQ-SJ-103',
    slug: 'saudi-jubba-armani-fabric',
    name: 'Saudi-style Jubba · Armani',
    category: 'saudi',
    audience: 'Men',
    run: 'thobe',
    colour: 'Beige',
    fabric: 'Armani fabric',
    details: 'Stand collar, metal buttons, chest pocket, buttoned cuffs. Packed one piece per poly bag.',
    occasions: ['Eid', 'Friday', 'Everyday'],
    price: 790,
    mrp: 1699,
    dispatch: READY,
    images: gallery('saudi-armani', 2)
  },
  {
    code: 'AQ-SJ-104',
    slug: 'designer-jubba-contrast-piping',
    name: 'Designer Jubba · Contrast Piping',
    category: 'saudi',
    audience: 'Men',
    run: 'thobeTR',
    colour: 'Navy, black, beige',
    fabric: 'TR suiting',
    details: 'Contrast collar band, piped placket and cuffs, square metal buttons, piped chest pocket.',
    occasions: ['Eid', 'Wedding & Nikah', 'Friday'],
    price: 890,
    mrp: 1999,
    dispatch: READY,
    images: gallery('designer-piped', 4)
  },
  {
    code: 'AQ-SJ-105',
    slug: 'panel-embroidered-jubba',
    name: 'Panel-embroidered Jubba',
    category: 'saudi',
    audience: 'Men',
    run: 'thobe',
    colour: 'White, beige, navy',
    fabric: 'Fabric on request',
    details: 'Contrast embroidered panels down the placket and sides, band collar.',
    occasions: ['Eid', 'Wedding & Nikah'],
    price: 990,
    mrp: 2199,
    dispatch: READY,
    images: gallery('panel-embroidered', 2)
  },

  // ─────────────── Men · Satin jubbas ───────────────
  {
    code: 'AQ-ST-201',
    slug: 'moroccan-satin-jubba',
    name: 'Moroccan Satin Jubba',
    category: 'satin',
    audience: 'Men',
    run: 'thobeShort',
    colour: 'Mixed box · 10+ colours',
    fabric: 'Satin',
    details: 'Plain satin with fine tonal stitching at the neck. Sold in mixed-colour boxes.',
    occasions: ['Eid', 'Friday', 'Wedding & Nikah'],
    price: 850,
    mrp: 1899,
    dispatch: READY,
    images: gallery('moroccan-satin', 3)
  },
  {
    code: 'AQ-ST-202',
    slug: 'omani-satin-jubba',
    name: 'Omani Satin Jubba',
    category: 'satin',
    audience: 'Men',
    run: 'thobe',
    colour: 'White, or mixed colour box',
    fabric: 'Satin',
    details: 'Omani cut in plain satin. Sold in all-white or mixed-colour boxes.',
    occasions: ['Eid', 'Friday', 'Umrah & Travel'],
    price: 820,
    mrp: 1799,
    dispatch: READY,
    images: gallery('omani-satin', 4)
  },

  // ─────────────── Kids ───────────────
  {
    code: 'AQ-KD-601',
    slug: 'kids-moroccan-embroidered-jubba',
    name: 'Kids Moroccan Embroidered Jubba',
    category: 'kids',
    audience: 'Kids',
    run: 'kids',
    colour: 'Mixed box · gold, silver & tonal embroidery',
    fabric: 'Satin',
    details: 'Embroidered V-neck yoke and placket. Packed as a 1×12 size set.',
    occasions: ['Eid', 'Friday'],
    price: 450,
    mrp: 999,
    dispatch: READY,
    images: gallery('kids-moroccan', 4)
  },
  {
    code: 'AQ-KD-602',
    slug: 'kids-unasha-embroidered-jubba',
    name: 'Kids Unasha Embroidered Jubba',
    category: 'kids',
    audience: 'Kids',
    run: 'kids',
    colour: 'Mixed box · 10 colours',
    fabric: 'Unasha satin',
    details: 'Bold embroidered yoke in gold, silver or tonal thread. Packed as a 1×12 size set.',
    occasions: ['Eid', 'Friday'],
    price: 430,
    mrp: 949,
    dispatch: READY,
    images: gallery('kids-unasha', 4)
  }
]

export const productByCode = Object.fromEntries(products.map((p) => [p.code, p]))

/** Static product page, generated at build time by scripts/generate-pages.mjs. */
export const productPath = (p) => `/jubba/${p.slug}`

/** Reseller margin on MRP, as a whole percent. */
export const marginOf = (p) => Math.round(((p.mrp - p.price) / p.mrp) * 100)

export const inr = (n) => '₹' + Math.round(n).toLocaleString('en-IN')
