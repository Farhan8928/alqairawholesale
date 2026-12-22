import { MapPin, MessageCircle } from 'lucide-react'
import StockVideo from '../components/StockVideo.jsx'
import { contact } from '../data/business.js'
import { whatsappLink } from '../context/OrderContext.jsx'

/**
 * Proof, not adjectives. A bulk buyer's first question is "is this stock
 * real, and are these people real?" — so this section shows the floor, the
 * packed stock and the shop, all from the client's own phone.
 */
const tiles = [
  {
    src: '/site/warehouse-bundles.jpg',
    alt: 'Saudi-style jubbas poly-bagged one per bag and bundled by colour',
    cap: 'Saudi jubbas, one per poly bag, bundled by colour',
    cls: 'col-span-2 row-span-2 lg:col-span-5'
  },
  {
    src: '/site/warehouse-stacks.jpg',
    alt: 'Stacks of embroidered jubbas bundled by size set',
    cap: 'Embroidered jubbas, bundled by size set',
    cls: 'col-span-1 lg:col-span-4'
  },
  {
    src: '/site/showroom-rack.jpg',
    alt: 'Sample rack of jubbas with adult and kids mannequins',
    cap: 'Sample rack — come and see the range',
    cls: 'col-span-1 lg:col-span-4',
    pos: 'object-[50%_35%]'
  }
]

const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`ALQAIRA, ${contact.address}`)}`

function Cap({ children }) {
  return (
    <span className="absolute bottom-2.5 left-2.5 rounded-sm bg-ivory-50/95 px-2 py-1 text-[11px] font-semibold text-navy-900">
      {children}
    </span>
  )
}

export default function FromTheFloor() {
  return (
    <section id="floor" className="scroll-mt-20 border-t border-line py-20 sm:py-24">
      <div className="container-x">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">From our floor</p>
            <h2 className="display mt-3 max-w-[18ch] text-4xl sm:text-5xl">Real stock, packed in Bhiwandi.</h2>
          </div>
          <p className="max-w-md text-[15px] text-navy-900/70">
            No studio, no stand-ins. Every photo and clip here was shot on our own floor, so what you see on the line
            sheet is what gets packed into your carton.
          </p>
        </div>

        <div className="mt-12 grid grid-flow-row-dense auto-rows-[200px] grid-cols-2 gap-2 sm:auto-rows-[260px] lg:grid-cols-12">
          <figure className="relative col-span-1 row-span-2 overflow-hidden bg-navy-950 lg:col-span-3">
            <StockVideo className="absolute inset-0 h-full w-full object-cover" />
            <Cap>Walkthrough of packed stock</Cap>
          </figure>

          {tiles.map((t) => (
            <figure key={t.src} className={`relative overflow-hidden bg-ivory-200 ${t.cls}`}>
              <img src={t.src} alt={t.alt} loading="lazy" className={`absolute inset-0 h-full w-full object-cover ${t.pos ?? ''}`} />
              <Cap>{t.cap}</Cap>
            </figure>
          ))}
        </div>

        {/* Shop + visit details: own row with natural height, so the address
            panel is never stretched or squashed by the photo grid's row size. */}
        <div className="mt-2 grid gap-2 lg:grid-cols-12">
          <figure className="relative aspect-[16/9] overflow-hidden bg-ivory-200 lg:col-span-7 lg:aspect-auto lg:min-h-[280px]">
            <img
              src="/site/shop-signboard.jpg"
              alt="ALQAIRA shop signboard showing GST number, address and phone"
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <Cap>Our shop, Nomani Compound</Cap>
          </figure>

          <div className="flex flex-col justify-center gap-6 border border-line bg-ivory-50 p-5 sm:p-7 lg:col-span-5">
            <p className="display text-2xl">Visit the stockroom</p>
            <dl className="grid grid-cols-[72px_1fr] gap-x-3 gap-y-2.5 text-[14px] leading-snug">
              <dt className="text-navy-900/55">Address</dt>
              <dd>{contact.address}</dd>
              <dt className="text-navy-900/55">GSTIN</dt>
              <dd className="num font-semibold tracking-wide">{contact.gstin}</dd>
              <dt className="text-navy-900/55">Hours</dt>
              <dd>{contact.hours}</dd>
            </dl>
            <div className="flex flex-wrap gap-2">
              <a href={mapUrl} target="_blank" rel="noreferrer" className="btn btn-sm btn-primary">
                <MapPin size={15} /> Directions
              </a>
              <a
                href={whatsappLink('Hi, I would like to visit your Bhiwandi stockroom. Preferred day and time: ')}
                target="_blank"
                rel="noreferrer"
                className="btn btn-sm btn-outline"
              >
                <MessageCircle size={15} /> Book a visit or video call
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
