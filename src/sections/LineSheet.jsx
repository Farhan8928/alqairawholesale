import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, MessageCircle } from 'lucide-react'
import { whatsappLink } from '../context/OrderContext.jsx'
import ProductCard from '../components/ProductCard.jsx'
import { products } from '../data/products.js'
import { audiences } from '../data/categories.js'

export default function LineSheet() {
  const [aud, setAud] = useState('Men')
  const list = products.filter((p) => p.audience === aud).slice(0, 8)

  return (
    <section className="border-t border-line bg-ivory-50 py-20 sm:py-24">
      <div className="container-x">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <h2 className="display text-4xl sm:text-5xl">The line sheet</h2>
            <p className="mt-3 max-w-lg text-[15px] text-navy-900/70">
              Wholesale price, printed MRP and your margin on every style. Add a pack straight from the grid.
            </p>
          </div>
          <div className="inline-flex rounded-sm border border-line bg-ivory-100 p-0.5 text-sm font-semibold" role="tablist">
            {audiences.map((a) => (
              <button
                key={a}
                type="button"
                role="tab"
                aria-selected={aud === a}
                onClick={() => setAud(a)}
                className={`rounded-sm px-4 py-2 ${aud === a ? 'bg-navy-900 text-ivory-100' : 'text-navy-900/70 hover:text-navy-900'}`}
              >
                {a}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-5 lg:grid-cols-4">
          {list.map((p) => (
            <ProductCard key={p.code} product={p} />
          ))}
          <MoreTile count={list.length} audience={aud} />
        </div>

        <div className="mt-12 flex flex-wrap items-center gap-3">
          <Link to="/catalogue" className="btn btn-primary">
            Full catalogue <ArrowRight size={16} />
          </Link>
          <Link to="/quick-order" className="btn btn-outline">
            Order every style on one screen
          </Link>
        </div>
      </div>
    </section>
  )
}

// Tailwind needs the class names spelled out in full.
const lgSpan = { 1: 'lg:col-span-1', 2: 'lg:col-span-2', 3: 'lg:col-span-3', 4: 'lg:col-span-4' }

/** Fills the empty cells after the last card (4 columns on lg, 2 below). */
function MoreTile({ count, audience }) {
  const lgRest = (4 - (count % 4)) % 4
  const smRest = count % 2
  if (!lgRest && !smRest) return null
  return (
    <a
      href={whatsappLink(`Hi, please send me today's ${audience.toLowerCase()} stock photos and the full price list.`)}
      target="_blank"
      rel="noreferrer"
      className={`group flex min-h-[260px] flex-col justify-between bg-navy-900 p-5 text-ivory-100 ${
        smRest ? 'col-span-1' : 'col-span-2'
      } ${lgRest ? lgSpan[lgRest] : 'lg:hidden'}`}
    >
      <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-ivory-100/60">New stock every week</p>
      <div>
        <p className="display text-2xl leading-tight sm:text-3xl">Not seeing a colour or cut?</p>
        <p className="mt-3 max-w-xs text-[13px] leading-relaxed text-ivory-100/70">
          We photograph fresh stock as it is packed. Ask and we send today’s photos within the working day.
        </p>
        <p className="mt-5 inline-flex items-center gap-1.5 text-[13px] font-semibold group-hover:text-gold-light">
          <MessageCircle size={15} /> Ask on WhatsApp
        </p>
      </div>
    </a>
  )
}
