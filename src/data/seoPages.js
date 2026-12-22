/**
 * Static SEO landing pages — one page per buyer intent, written by hand.
 *
 * scripts/generate-pages.mjs turns each entry into dist/<slug>.html (served at
 * /<slug> with Vercel cleanUrls): its own title, description, canonical, H1,
 * an answer-first paragraph (AEO), a key-points box (GEO), the real styles that
 * answer the query, sections, FAQ, and JSON-LD (BreadcrumbList + WebPage +
 * ItemList of Products + FAQPage, all tied to the #business entity).
 *
 * Rules for adding a page:
 *  - One intent per page. If two pages would answer the same search, merge them.
 *  - Only facts we can stand behind: what the photos show, what the client's
 *    captions and signboard say, and the terms in business.js. No invented
 *    years in business, headcounts, ratings or client names.
 *  - Numbers come from the data files (prices, tiers, minimums) so a change to
 *    a price changes every page that quotes it.
 *
 * Keyword research behind these slugs: docs/seo/keywords.md
 */

import { products } from './products.js'
import { MIN_ORDER_VALUE, tiers, terms, contact } from './business.js'
import { sizeRuns } from './categories.js'

const inr = (n) => '₹' + Math.round(n).toLocaleString('en-IN')
const by = (fn) => products.filter(fn)
const from = (list) => inr(Math.min(...list.map((p) => p.price)))
const codes = (list) => list.map((p) => p.code)
const runOf = (p) => sizeRuns[p.run]
const sizes = (p) => `${runOf(p)[0]}–${runOf(p).at(-1)}`

const saudi = by((p) => p.category === 'saudi')
const satin = by((p) => p.category === 'satin')
const kids = by((p) => p.category === 'kids')
const all = products

const minOrder = inr(MIN_ORDER_VALUE)
const topTier = tiers[tiers.length - 1]
const term = (k) => terms.find((t) => t.k === k)?.v ?? ''

export const seoPages = [
  // ───────────────────────────── Local head term ─────────────────────────────
  {
    slug: 'jubba-wholesale-bhiwandi',
    keyword: 'jubba wholesale Bhiwandi',
    metaTitle: 'Jubba Wholesaler in Bhiwandi — Ready Stock, GST Invoice | ALQAIRA',
    metaDescription: `Jubba and thobe wholesaler in Karivali, Bhiwandi: Saudi-style, Moroccan, Omani and kids jubbas by the size-set pack, from ${from(all)}/pc. Visit or order on WhatsApp.`,
    eyebrow: 'Wholesale · Bhiwandi, Thane district',
    h1: 'Jubba wholesaler in Bhiwandi',
    aeoAnswer: `ALQAIRA is a jubba and thobe wholesaler in Nomani Compound, Karivali, Bhiwandi (Maharashtra 421302). It sells Saudi-style, Moroccan satin, Omani satin and kids embroidered jubbas to shops and resellers by the size-set pack, from ${from(all)} per piece, with a GST tax invoice (GSTIN ${contact.gstin}) on every order.`,
    tldr: [
      `${all.length} styles in ready stock, every one photographed in the Bhiwandi stockroom.`,
      `Order minimum ${minOrder}, mixed across any styles; one size-set pack per style.`,
      `Volume discount up to ${Math.round(topTier.off * 100)}% counted on the whole order, not per style.`,
      'Visit the stockroom in Karivali, or order on WhatsApp and get a proforma the same working day.'
    ],
    products: codes(all).slice(0, 6),
    sections: [
      {
        h2: 'What we stock in Bhiwandi',
        body: [
          `Saudi-style jubbas in TR, Lexus Japan and Armani fabrics, a contrast-piped designer jubba and a panel-embroidered jubba; plain satin jubbas in Moroccan and Omani cuts sold in mixed-colour boxes; and kids embroidered jubbas in Moroccan and Unasha satin, packed as size sets. Every photo on this site is of our own stock, shot on our floor — no studio shots and no stand-ins.`,
          'Kurta pajama, pathani suits and other Islamic wear move through the same stockroom; ask on WhatsApp for today’s photos of those.'
        ]
      },
      {
        h2: 'How buying wholesale from us works',
        body: [
          `A pack is one piece of every size in a style’s run — for most adult styles lengths 50, 52, 54, 56 and 58. The order minimum is ${minOrder} across all styles, so a shop can take one pack each of several styles instead of a large quantity of one.`,
          `${term('Payment')} ${term('Dispatch')}`
        ]
      },
      {
        h2: 'Visiting the stockroom',
        body: [
          `We are at ${contact.address}. Hours: ${contact.hours}. Message us on WhatsApp before you come so the styles you want are laid out, or ask for a video call to see stock live if you are outside Bhiwandi.`
        ]
      }
    ],
    faqs: [
      {
        q: 'Where is ALQAIRA’s wholesale shop in Bhiwandi?',
        a: `${contact.address}. It is in Karivali, Bhiwandi, in Thane district of Maharashtra.`
      },
      {
        q: 'Do you sell jubbas wholesale and retail?',
        a: 'Our shop signboard reads “Wholesale and Retail”. This site is the wholesale side: size-set packs, an order minimum, volume tiers and a GST invoice.'
      },
      {
        q: 'Do I need a GST number to buy wholesale?',
        a: 'No. Registered buyers get a GST invoice with their GSTIN and can claim input credit; unregistered buyers are billed at the same prices.'
      },
      {
        q: 'Can I see the quality before I order in bulk?',
        a: `${term('Samples')}`
      }
    ],
    related: ['jubba-wholesaler-mumbai', 'jubba-wholesale-price-list', 'thobe-jubba-wholesale-india']
  },

  // ─────────────────────────── Mumbai-region buyers ───────────────────────────
  {
    slug: 'jubba-wholesaler-mumbai',
    keyword: 'jubba wholesale Mumbai',
    metaTitle: 'Jubba Wholesale Supplier for Mumbai, Thane & Navi Mumbai Shops | ALQAIRA',
    metaDescription: `Jubba and thobe wholesale for shops in Mumbai, Thane, Mumbra, Kalyan and Navi Mumbai, supplied from our Bhiwandi stockroom. Size-set packs from ${from(all)}/pc with GST invoice.`,
    eyebrow: 'Wholesale · Mumbai Metropolitan Region',
    h1: 'Jubba wholesale supplier for Mumbai shops',
    aeoAnswer: `Shops in Mumbai, Thane, Mumbra, Kalyan and Navi Mumbai can buy jubbas wholesale from ALQAIRA’s stockroom in Bhiwandi, Thane district. Styles are sold by the size-set pack from ${from(all)} per piece, the order minimum is ${minOrder} across any styles, and every order ships with a GST invoice.`,
    tldr: [
      'Supplied from Bhiwandi, inside the Mumbai Metropolitan Region — collect, or dispatch by your transporter.',
      `Saudi-style, Moroccan and Omani satin and kids jubbas — ${all.length} styles in ready stock.`,
      `Mix styles to reach the ${minOrder} minimum; the volume discount counts the whole order.`,
      'Order on WhatsApp in one message; proforma invoice the same working day.'
    ],
    products: codes([...saudi.slice(0, 2), ...satin, ...kids]),
    sections: [
      {
        h2: 'Why Mumbai retailers buy from Bhiwandi',
        body: [
          'Bhiwandi is one of India’s largest textile and garment centres, and our stitching floor and stockroom sit in Karivali. Buying here means you are buying from the people who pack the stock, with the photos on this site taken on that floor.',
          'For a Mumbai shop that usually means fresher colour ranges before the Eid rush, mixed packs across several styles, and a straight answer on what is in stock today.'
        ]
      },
      {
        h2: 'Getting stock to your shop',
        body: [
          `${term('Shipping')} Buyers in Mumbai, Thane and Mumbra often collect directly or send their own tempo. Message us on WhatsApp with your area and we will tell you the dispatch day.`
        ]
      }
    ],
    faqs: [
      {
        q: 'Do you deliver jubbas to shops in Mumbai?',
        a: `${term('Shipping')} Many buyers in Mumbai and Thane collect from the Bhiwandi stockroom instead.`
      },
      {
        q: 'What is the minimum order?',
        a: `${minOrder} per order, mixed across any styles, with at least one size-set pack per style.`
      },
      {
        q: 'Can I come and see the jubbas before buying?',
        a: `Yes. The stockroom is at ${contact.address}. Message us on WhatsApp first so the styles you want are ready.`
      }
    ],
    related: ['jubba-wholesale-bhiwandi', 'eid-jubba-wholesale', 'kids-jubba-wholesale']
  },

  // ─────────────────────────────── Saudi-style ───────────────────────────────
  {
    slug: 'saudi-jubba-wholesale',
    keyword: 'Saudi jubba wholesale',
    metaTitle: 'Saudi Jubba Wholesale — TR, Lexus Japan & Armani Fabric | ALQAIRA',
    metaDescription: `Saudi-style jubba and thobe wholesale from Bhiwandi: TR, Lexus Japan and Armani fabrics plus designer cuts, lengths 50–58, from ${from(saudi)}/pc by the size-set pack.`,
    eyebrow: 'Saudi-style jubbas · Wholesale',
    h1: 'Saudi-style jubba wholesale',
    aeoAnswer: `A Saudi-style jubba (Saudi thobe) has a stand collar, a buttoned placket, a chest pocket and buttoned cuffs. ALQAIRA sells ${saudi.length} Saudi-style jubbas wholesale — in TR, Lexus Japan and Armani fabrics plus piped and embroidered designer cuts — from ${from(saudi)} per piece, by the size-set pack in lengths 50–58.`,
    tldr: [
      'Three fabrics: TR suiting, Lexus Japan and Armani — plus contrast-piped and panel-embroidered designs.',
      'Lengths 50–58 inches (TR styles 52–58); one pack is one piece of every length.',
      'Each piece is poly-bagged with a woven size label.',
      `From ${from(saudi)} per piece before tier discount and GST.`
    ],
    table: {
      caption: 'Saudi-style jubbas in stock',
      head: ['Style', 'Fabric', 'Colours', 'Sizes', 'Per piece'],
      rows: saudi.map((p) => [p.name, p.fabric, p.colour, sizes(p), inr(p.price)])
    },
    products: codes(saudi),
    sections: [
      {
        h2: 'Choosing between TR, Lexus Japan and Armani',
        body: [
          'All three are sold in the same Saudi cut, so the choice is about price point and the customer you sell to. TR is the everyday workhorse and the lowest price in the range. Lexus Japan is the broadest colour box — beige, cream, olive, navy, grey, black and more — and the one most boutiques take in several colours. Armani sits at the top of the plain range for buyers who want a heavier, dressier finish.',
          'The two designer styles — contrast piping and panel embroidery — sit above the plain range and sell well for Eid and weddings.'
        ]
      }
    ],
    faqs: [
      {
        q: 'What sizes do Saudi jubbas come in?',
        a: 'Lengths 50, 52, 54, 56 and 58 inches for most styles; TR styles run 52–58. A woven label in each piece shows the length and the matching letter size (for example 56 / XL).'
      },
      {
        q: 'Can I buy different colours of the same Saudi jubba?',
        a: 'Yes. Each colour is its own pack, and all of them count toward the same order minimum and volume tier.'
      },
      {
        q: 'What is the difference between a Saudi jubba and an Emirati kandura?',
        a: 'A Saudi-style jubba has a stand collar and a buttoned placket. An Emirati kandura is collarless, with a tassel at the neck instead of a collar.'
      }
    ],
    related: ['jubba-wholesale-price-list', 'moroccan-omani-jubba-wholesale', 'thobe-jubba-wholesale-india']
  },

  // ─────────────────────────────── Satin ───────────────────────────────
  {
    slug: 'moroccan-omani-jubba-wholesale',
    keyword: 'Moroccan jubba wholesale',
    metaTitle: 'Moroccan & Omani Satin Jubba Wholesale — Mixed Colour Boxes | ALQAIRA',
    metaDescription: `Moroccan and Omani satin jubbas wholesale from Bhiwandi, sold in mixed-colour and all-white boxes. From ${from(satin)}/pc by the size-set pack, GST invoice.`,
    eyebrow: 'Satin jubbas · Wholesale',
    h1: 'Moroccan and Omani satin jubba wholesale',
    aeoAnswer: `ALQAIRA sells Moroccan and Omani jubbas in plain satin wholesale from Bhiwandi, packed in mixed-colour boxes (the Omani also in all-white). Prices start at ${from(satin)} per piece; Moroccan satin runs in lengths 50–56 and Omani satin in 50–58, sold by the size-set pack.`,
    tldr: [
      'Mixed-colour boxes — maroon, sky, navy, olive, brown, green, white and more in one order.',
      'Moroccan satin: lengths 50–56. Omani satin: lengths 50–58, white or mixed colours.',
      'Satin photographs and displays well — a strong Eid window piece.',
      `From ${from(satin)} per piece before tier discount and GST.`
    ],
    products: codes(satin),
    sections: [
      {
        h2: 'Why satin sells in mixed boxes',
        body: [
          'Satin jubbas sell on colour. A mixed box puts a full colour range on your shelf from one order, so a customer can pick a colour rather than settle for the one you happened to buy. Boutiques usually take one mixed box per cut and reorder the colours that move.'
        ]
      }
    ],
    faqs: [
      {
        q: 'Can I choose the colours in a satin box?',
        a: 'Boxes are packed mixed. If you need specific colours, list them in your WhatsApp order and we confirm what is in stock that day.'
      },
      {
        q: 'Do you have Moroccan jubbas for kids too?',
        a: 'Yes — the kids Moroccan and Unasha embroidered jubbas are listed on the kids page.'
      }
    ],
    related: ['kids-jubba-wholesale', 'saudi-jubba-wholesale', 'eid-jubba-wholesale']
  },

  // ─────────────────────────────── Kids ───────────────────────────────
  {
    slug: 'kids-jubba-wholesale',
    keyword: 'kids jubba wholesale',
    metaTitle: 'Kids Jubba Wholesale — Embroidered Moroccan & Unasha Satin | ALQAIRA',
    metaDescription: `Kids embroidered jubbas wholesale from Bhiwandi: Moroccan and Unasha satin with gold, silver and tonal embroidery, packed as size sets. From ${from(kids)}/pc with GST invoice.`,
    eyebrow: 'Kids jubbas · Wholesale',
    h1: 'Kids jubba wholesale',
    aeoAnswer: `ALQAIRA sells kids embroidered jubbas wholesale from Bhiwandi in two styles — Moroccan and Unasha satin — with gold, silver or tonal embroidery on the neck and placket. They are packed as size sets in mixed-colour boxes, from ${from(kids)} per piece, and count toward the same order minimum as adult styles.`,
    tldr: [
      'Two kids styles: Moroccan embroidered and Unasha embroidered satin.',
      'Packed as size sets in mixed-colour boxes.',
      'Pairs with the adult Moroccan and Saudi ranges for father-and-son Eid sets.',
      `From ${from(kids)} per piece before tier discount and GST.`
    ],
    products: codes(kids),
    sections: [
      {
        h2: 'Selling kids jubbas alongside adult stock',
        body: [
          'Kids jubbas lift the size of an Eid basket: a parent buying for themselves usually buys for their children in the same visit. Stocking the kids embroidered range next to the adult satin and Saudi styles lets you offer matching sets without a second supplier.'
        ]
      }
    ],
    faqs: [
      {
        q: 'What ages do the kids jubbas fit?',
        a: 'Kids styles are packed as size sets (“1×12”). Ask on WhatsApp for the exact size chart of the box you are ordering.'
      },
      {
        q: 'Can I mix kids and adult jubbas in one order?',
        a: `Yes. Kids and adult styles count toward the same ${minOrder} minimum and the same volume tier.`
      }
    ],
    related: ['moroccan-omani-jubba-wholesale', 'eid-jubba-wholesale', 'jubba-wholesale-bhiwandi']
  },

  // ─────────────────────────────── Seasonal ───────────────────────────────
  {
    slug: 'eid-jubba-wholesale',
    keyword: 'Eid jubba wholesale',
    metaTitle: 'Eid Jubba Wholesale 2027 — Order Timeline for Shops | ALQAIRA Bhiwandi',
    metaDescription: `Stocking jubbas for Eid ul-Fitr 2027? Saudi, satin and kids embroidered jubbas wholesale from Bhiwandi, ready stock from ${from(all)}/pc. When to order and what to stock.`,
    eyebrow: 'Eid season · Wholesale',
    h1: 'Eid jubba wholesale: what to stock and when to order',
    aeoAnswer: `For Eid ul-Fitr 2027 — expected around 9–10 March 2027, subject to moon sighting — shops should have jubba stock on the shelf by the start of Ramadan, around early February. ALQAIRA supplies Saudi-style, satin and kids embroidered jubbas wholesale from ready stock in Bhiwandi, from ${from(all)} per piece.`,
    tldr: [
      'Eid ul-Fitr 2027 is expected around 9–10 March; Ramadan starts around early February.',
      'Order by mid-January to have stock on the shelf before Ramadan footfall starts.',
      'Eid al-Adha 2027 is expected around 16–17 May — a second buying window.',
      `Ready-stock styles dispatch fast: ${term('Dispatch').toLowerCase()}`
    ],
    products: codes([saudi[1], saudi[3], satin[0], kids[0], kids[1], saudi[4]].filter(Boolean)),
    sections: [
      {
        h2: 'What sells for Eid',
        body: [
          'Three things move fastest in the Eid weeks: white and cream Saudi-style jubbas for prayer, colourful satin jubbas for the Eid day itself, and embroidered kids jubbas. A balanced first order covers all three, then you reorder whichever sells through first.',
          'Designer cuts — contrast piping and panel embroidery — carry the best margin and suit customers buying one statement piece for Eid.'
        ]
      },
      {
        h2: 'Ordering timeline',
        body: [
          'Lunar dates move about eleven days earlier each year, so the season comes sooner than it feels. Order your main stock six to eight weeks before Eid, then reorder in the first two weeks of Ramadan once you see which colours and sizes sell.'
        ]
      }
    ],
    faqs: [
      {
        q: 'When is Eid ul-Fitr 2027?',
        a: 'Expected around 9–10 March 2027 in India, depending on moon sighting.'
      },
      {
        q: 'When should a shop order jubbas for Eid?',
        a: 'Six to eight weeks before Eid — by mid-January for Eid ul-Fitr 2027 — with a smaller reorder in the first two weeks of Ramadan.'
      },
      {
        q: 'Can I reorder during Ramadan?',
        a: 'Yes, from ready stock. Message us on WhatsApp; we confirm what is available that day before you pay.'
      }
    ],
    related: ['kids-jubba-wholesale', 'saudi-jubba-wholesale', 'jubba-wholesale-price-list']
  },

  // ─────────────────────────────── Price intent ───────────────────────────────
  {
    slug: 'jubba-wholesale-price-list',
    keyword: 'jubba wholesale price',
    metaTitle: 'Jubba Wholesale Price List — Per Piece, MRP & Margin | ALQAIRA',
    metaDescription: `Wholesale jubba prices from ${from(all)} per piece: every ALQAIRA style with wholesale price, printed MRP, reseller margin and pack size, plus volume discounts up to ${Math.round(topTier.off * 100)}%.`,
    eyebrow: 'Price list · Wholesale',
    h1: 'Jubba wholesale price list',
    aeoAnswer: `ALQAIRA’s wholesale jubba prices run from ${from(all)} to ${inr(Math.max(...all.map((p) => p.price)))} per piece before GST, depending on style and fabric. Prices drop by up to ${Math.round(topTier.off * 100)}% on larger orders, counted on total pieces across all styles. The order minimum is ${minOrder}.`,
    tldr: [
      `From ${from(all)} per piece (kids) to ${inr(Math.max(...all.map((p) => p.price)))} (designer).`,
      'Every style shows its printed MRP and your margin.',
      `Volume tiers: ${tiers.filter((t) => t.off).map((t) => `${t.min}+ pcs ${Math.round(t.off * 100)}% off`).join(', ')}.`,
      'Prices exclude GST and freight.'
    ],
    table: {
      caption: 'Wholesale price per piece, before tier discount and GST',
      head: ['Style', 'Per piece', 'Printed MRP', 'Your margin', 'Pack'],
      rows: all.map((p) => [
        p.name,
        inr(p.price),
        inr(p.mrp),
        `${Math.round(((p.mrp - p.price) / p.mrp) * 100)}%`,
        `${runOf(p).length} pcs (${sizes(p)})`
      ])
    },
    products: [],
    sections: [
      {
        h2: 'How volume pricing works',
        body: [
          `Tiers are counted on the total pieces in one order across every style and size: ${tiers.map((t) => `${t.label} ${t.max === Infinity ? `${t.min}+` : `${t.min || 1}–${t.max}`} pcs${t.off ? ` (${Math.round(t.off * 100)}% off)` : ''}`).join(', ')}. A boutique mixing ten styles still reaches a tier.`
        ]
      }
    ],
    faqs: [
      {
        q: 'How much does a jubba cost wholesale?',
        a: `At ALQAIRA, ${from(all)} to ${inr(Math.max(...all.map((p) => p.price)))} per piece before GST, depending on style and fabric, with up to ${Math.round(topTier.off * 100)}% off on larger orders.`
      },
      {
        q: 'Is GST included in the price?',
        a: 'No. Prices exclude GST and freight. Every order gets a GST tax invoice.'
      },
      {
        q: 'Can I get the price list as a PDF?',
        a: 'Yes — ask on WhatsApp and we send the current PDF price list.'
      }
    ],
    related: ['saudi-jubba-wholesale', 'jubba-wholesale-bhiwandi', 'private-label-jubba-manufacturer']
  },

  // ─────────────────────────────── Private label ───────────────────────────────
  {
    slug: 'private-label-jubba-manufacturer',
    keyword: 'private label jubba manufacturer',
    metaTitle: 'Private Label Jubba Manufacturer in Bhiwandi — Your Label | ALQAIRA',
    metaDescription:
      'Jubbas made under your brand at our Bhiwandi stitching floor: your woven label, care label and swing tag, from 100 pieces per design, sealed sample first.',
    eyebrow: 'Private label · Manufacturing',
    h1: 'Private label jubba manufacturer in Bhiwandi',
    aeoAnswer:
      'ALQAIRA makes jubbas under the buyer’s own brand at its stitching floor in Karivali, Bhiwandi. Any style in the line sheet can carry your woven neck label, care label and swing tag, from 100 pieces per design, with one sealed sample approved before cutting and delivery 25–30 days after approval.',
    tldr: [
      'From 100 pieces per design, across any sizes.',
      'Your woven neck label, care label and swing tag.',
      'One sealed sample for approval before we cut.',
      '25–30 days from sample approval to dispatch.'
    ],
    products: codes([saudi[1], saudi[3], satin[0]].filter(Boolean)),
    sections: [
      {
        h2: 'How a private label order runs',
        body: [
          'Send the style, quantity per size and colour on WhatsApp. We cost it and send a sealed sample with your label. Once you approve the sample, production starts; you pay the balance against photos of packed cartons, and stock ships with a GST invoice.'
        ]
      }
    ],
    faqs: [
      {
        q: 'What is the minimum for private label jubbas?',
        a: '100 pieces per design, across any sizes.'
      },
      {
        q: 'Can you use my own fabric?',
        a: 'Any colour on our mill’s shade card; your own fabric on request.'
      }
    ],
    related: ['saudi-jubba-wholesale', 'jubba-wholesale-price-list', 'jubba-wholesale-bhiwandi']
  },

  // ─────────────────────── Terminology / variants (AEO) ───────────────────────
  {
    slug: 'thobe-jubba-wholesale-india',
    keyword: 'thobe wholesale India',
    metaTitle: 'Thobe, Jubba, Jhubba, Kandura — Wholesale in India | ALQAIRA',
    metaDescription: `Thobe, jubba, jhubba, thawb, qamis, kandura, dishdasha: what each name means and where to buy them wholesale in India. ALQAIRA, Bhiwandi — from ${from(all)}/pc.`,
    eyebrow: 'Thobe & jubba wholesale · India',
    h1: 'Thobe and jubba wholesale in India',
    aeoAnswer:
      'Thobe, jubba (also spelled jhubba or jubbah), thawb, qamis, kandura and dishdasha are regional names for the same family of ankle-length men’s robes. In India “jubba” is the common trade word. ALQAIRA wholesales them from Bhiwandi, Maharashtra in Saudi, Moroccan, Omani and kids styles.',
    tldr: [
      'Thobe / thawb — Gulf and Saudi name. Jubba / jhubba / jubbah — the usual Indian trade name.',
      'Kandura — UAE name, collarless. Dishdasha — Omani and Kuwaiti name.',
      'Qamis — the North African and Arabic word for the same long shirt.',
      'ALQAIRA stocks Saudi, Moroccan, Omani and kids styles wholesale in Bhiwandi.'
    ],
    table: {
      caption: 'Names for the same garment, and how buyers search for them',
      head: ['Name', 'Where it is used', 'What sets it apart'],
      rows: [
        ['Thobe / thawb', 'Saudi Arabia, the Gulf', 'Usually a stand or shirt collar with a buttoned placket'],
        ['Jubba / jhubba / jubbah', 'India and South Asia', 'The general trade word for any thobe-style robe'],
        ['Kandura', 'UAE', 'Collarless neck, often with a tassel'],
        ['Dishdasha', 'Oman, Kuwait', 'Omani cut is collarless with a tassel at the neck'],
        ['Qamis', 'North Africa, Arabic generally', 'The word for a long shirt or robe']
      ]
    },
    products: codes([saudi[0], saudi[1], satin[0], satin[1], kids[0], kids[1]].filter(Boolean)),
    sections: [
      {
        h2: 'Which names to use on your shop listings',
        body: [
          'Customers search with all of these spellings. If you sell online, use “jubba” in the title and mention thobe, jhubba and the regional style (Saudi, Moroccan, Omani) in the description — it is the same garment, and each spelling brings different searches.'
        ]
      }
    ],
    faqs: [
      {
        q: 'Is a thobe the same as a jubba?',
        a: 'Yes, broadly. Both are ankle-length men’s robes; “thobe” is the Gulf word and “jubba” the common word in India. Regional cuts differ in the collar, placket and embroidery.'
      },
      {
        q: 'Where can I buy thobes wholesale in India?',
        a: 'Bhiwandi and Mumbai in Maharashtra are major centres. ALQAIRA wholesales jubbas and thobes from Karivali, Bhiwandi, with a GST invoice and ready stock.'
      },
      {
        q: 'What is the spelling “jhubba”?',
        a: 'A common Indian spelling of jubba — it is the spelling on our own shop signboard.'
      }
    ],
    related: ['saudi-jubba-wholesale', 'moroccan-omani-jubba-wholesale', 'jubba-wholesale-bhiwandi']
  }
]

/** Light list for in-app links (footer), so the SPA bundle skips the copy. */
export const guideLinks = seoPages.map((p) => ({ slug: p.slug, label: p.h1 }))
