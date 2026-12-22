import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, MessageCircle } from 'lucide-react'
import StockVideo from '../components/StockVideo.jsx'
import { contact, MIN_ORDER_VALUE, tiers } from '../data/business.js'

const facts = [
  { v: `₹${MIN_ORDER_VALUE.toLocaleString('en-IN')}`, k: 'Minimum order, mixed across any styles' },
  { v: '1 pack', k: 'Minimum per style — one of every size' },
  { v: `${Math.round(tiers[tiers.length - 1].off * 100)}%`, k: 'Top volume discount, on the whole order' },
  { v: '3–5 days', k: 'Dispatch on ready-stock styles' }
]

const fade = (d = 0) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay: d, ease: [0.2, 0.8, 0.2, 1] }
})

export default function Hero() {
  return (
    <section className="grain relative overflow-hidden bg-navy-950 text-ivory-100">
      <div className="container-x grid items-center gap-12 pt-16 pb-6 sm:pt-24 lg:grid-cols-[1.1fr_1fr] lg:gap-16 lg:pt-24">
        <div>
          <motion.p {...fade(0.05)} className="text-[12px] font-semibold uppercase tracking-[0.22em] text-gold-light">
            Wholesale · Trade buyers only · {contact.city.split(',')[0]}
          </motion.p>

          <motion.h1 {...fade(0.12)} className="display mt-5 max-w-[15ch] text-[clamp(2.4rem,5.4vw,4.4rem)]">
            Jubbas and thobes, sold by the size-set pack.
          </motion.h1>

          <motion.p {...fade(0.2)} className="mt-6 max-w-[52ch] text-[16px] leading-relaxed text-ivory-100/80 sm:text-[17px]">
            Every photo on this site is our own stock, shot in our stockroom. One pack is one piece in every length, 50
            to 58. Mix as many styles as you like — the volume discount counts your whole order, and every order ships
            with a GST invoice.
          </motion.p>

          <motion.div {...fade(0.28)} className="mt-9 flex flex-wrap gap-3">
            <Link to="/catalogue" className="btn btn-gold">
              Browse the line sheet <ArrowRight size={16} />
            </Link>
            <a
              href={`https://wa.me/${contact.whatsapp}?text=${encodeURIComponent('Hi, please send me the wholesale price list PDF.')}`}
              target="_blank"
              rel="noreferrer"
              className="btn btn-outline-light"
            >
              <MessageCircle size={16} /> Price list on WhatsApp
            </a>
          </motion.div>
        </div>

        {/* Real photograph + the client's stock walkthrough, inset like a phone. */}
        <motion.figure {...fade(0.18)} className="relative mx-auto w-full max-w-[460px] lg:mr-0">
          <div className="relative aspect-[4/5] overflow-hidden bg-navy-900">
            <img
              src="/site/hero-mannequins.jpg"
              alt="Adult and kids satin jubbas on mannequins in the ALQAIRA stockroom"
              fetchpriority="high"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>
          <div className="absolute -bottom-6 -left-4 w-[34%] border-4 border-navy-950 bg-navy-950 sm:-left-10">
            <StockVideo className="block aspect-[9/16] w-full object-cover" />
          </div>
          <figcaption className="mt-3 pl-[30%] text-right text-[12px] text-ivory-100/55 sm:pl-0">
            Our stockroom, Bhiwandi — filmed on the floor
          </figcaption>
        </motion.figure>
      </div>

      <div className="container-x pb-10">
        <motion.dl {...fade(0.4)} className="mt-10 grid grid-cols-2 border-t border-ivory-100/15 sm:mt-14 lg:grid-cols-4">
          {facts.map((f, i) => (
            <div
              key={f.k}
              className={[
                'border-ivory-100/15 py-6 pr-4',
                i % 2 ? 'border-l pl-5' : '',
                i === 2 ? 'lg:border-l lg:pl-5' : '',
                i > 1 ? 'border-t lg:border-t-0' : ''
              ].join(' ')}
            >
              <dt className="sr-only">{f.k}</dt>
              <dd>
                <span className="display num block text-3xl sm:text-4xl">{f.v}</span>
                <span className="mt-2 block text-[13px] leading-snug text-ivory-100/65">{f.k}</span>
              </dd>
            </div>
          ))}
        </motion.dl>
      </div>
    </section>
  )
}
