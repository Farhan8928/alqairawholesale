/**
 * `key` is what products reference; `image` is the category tile photo
 * (real stock, from public/site/). Order here is the order on the home rail.
 */
export const categories = [
  {
    key: 'saudi',
    name: 'Saudi-style Jubbas',
    image: '/site/cat-saudi.jpg',
    blurb: 'TR, Lexus Japan and Armani fabrics, plus designer piped and embroidered cuts.'
  },
  {
    key: 'satin',
    name: 'Moroccan & Omani Satin',
    image: '/site/cat-satin.jpg',
    blurb: 'Plain satin jubbas in mixed-colour boxes.'
  },
  {
    key: 'kids',
    name: 'Kids Embroidered',
    image: '/site/cat-kids.jpg',
    blurb: 'Moroccan and Unasha embroidered jubbas, packed 1×12.'
  }
]

/**
 * Ranges the client sells (they are on the shop signboard) but has not
 * photographed yet. Shown as a WhatsApp tile, never with a stand-in photo.
 * Move a range into `categories` once real photos of it exist.
 */
export const onRequest = ['Kurta pajama', 'Pathani suits', 'Islamic wear']

export const audiences = ['Men', 'Kids']

export const occasions = ['Eid', 'Wedding & Nikah', 'Friday', 'Everyday', 'Umrah & Travel']

/**
 * Size runs. One pack = one piece of every size in the run.
 * Adult runs follow the client's captions: "tr 52-58", "50*58", "50*56".
 * ⚠️ Kids: the client packs kids styles "1*12". Confirm what the 12 sizes
 *    (or 12 pieces) are; until then the run below is a placeholder.
 */
export const sizeRuns = {
  thobe: ['50', '52', '54', '56', '58'],
  thobeTR: ['52', '54', '56', '58'],
  thobeShort: ['50', '52', '54', '56'],
  kids: ['2Y', '4Y', '6Y', '8Y', '10Y', '12Y']
}

export const sizeRunLabel = {
  thobe: 'Length in inches',
  thobeTR: 'Length in inches',
  thobeShort: 'Length in inches',
  kids: 'Age'
}
