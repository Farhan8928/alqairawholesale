import { Link } from 'react-router-dom'
import { ArrowUpRight, MessageCircle } from 'lucide-react'
import { categories, onRequest } from '../data/categories.js'
import { products, inr } from '../data/products.js'
import { whatsappLink } from '../context/OrderContext.jsx'

const stats = Object.fromEntries(
  categories.map((c) => {
    const list = products.filter((p) => p.category === c.key)
    return [c.key, { count: list.length, from: list.length ? Math.min(...list.map((p) => p.price)) : 0 }]
  })
)

// Grid placement on lg (4 cols): first range 2×2, second 2×1, third 1×1,
// and the WhatsApp tile closes the last cell. On mobile (2 cols) the same
// spans still close the grid with no orphan.
const span = ['col-span-2 row-span-2', 'col-span-2', 'col-span-1']

export default function Categories() {
  return (
    <section className="py-20 sm:py-24">
      <div className="container-x">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="display max-w-[20ch] text-4xl sm:text-5xl">Three ranges. One order.</h2>
          <p className="max-w-md text-[15px] text-navy-900/70">
            Every range counts toward the same minimum and the same volume tier, so a boutique can take two packs of
            Saudi jubbas, one box of satin and three of kids and still hit a discount.
          </p>
        </div>

        <div className="mt-12 grid auto-rows-[220px] grid-cols-2 gap-2 sm:auto-rows-[260px] lg:grid-cols-4">
          {categories.map((c, i) => (
            <Link
              key={c.key}
              to={`/catalogue?category=${c.key}`}
              className={`group relative overflow-hidden bg-ivory-200 ${span[i] ?? ''}`}
            >
              <img
                src={c.image}
                alt=""
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <div className="absolute inset-x-0 bottom-0 h-2/3 bg-[linear-gradient(180deg,transparent,rgba(12,13,34,0.85))]" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 text-ivory-100 sm:p-5">
                <div>
                  <p className={`display ${i === 0 ? 'text-3xl sm:text-4xl' : 'text-xl sm:text-2xl'}`}>{c.name}</p>
                  <p className="num mt-1 whitespace-nowrap text-[12px] text-ivory-100/75">
                    {stats[c.key].count} {stats[c.key].count === 1 ? 'style' : 'styles'} · from {inr(stats[c.key].from)}/pc
                  </p>
                  {i < 2 && <p className="mt-2 hidden max-w-xs text-sm text-ivory-100/80 sm:block">{c.blurb}</p>}
                </div>
                <ArrowUpRight size={20} className="shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </div>
            </Link>
          ))}

          {/* Ranges on the signboard that have not been photographed yet. The
              photo is the real sample rack, not those ranges — the tile asks
              the buyer to request today's photos rather than implying a style. */}
          <a
            href={whatsappLink(`Hi, please send me current stock photos and prices for: ${onRequest.join(', ')}.`)}
            target="_blank"
            rel="noreferrer"
            className="group relative overflow-hidden bg-navy-900 text-ivory-100"
          >
            <img
              src="/site/cat-more.jpg"
              alt=""
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
            {/* Heavier scrim than the other tiles: this one carries more text. */}
            <div className="absolute inset-0 bg-navy-950/55" />
            <div className="absolute inset-x-0 bottom-0 h-2/3 bg-[linear-gradient(180deg,transparent,rgba(12,13,34,0.85))]" />
            <div className="relative flex h-full flex-col justify-between p-4 sm:p-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-ivory-100/75">Also in stock</p>
              <div>
                <p className="display text-xl sm:text-2xl">{onRequest.join(' · ')}</p>
                <p className="mt-2 inline-flex items-center gap-1.5 text-[12px] font-semibold text-ivory-100/85 group-hover:text-ivory-100">
                  <MessageCircle size={14} /> Today’s photos on WhatsApp
                </p>
              </div>
            </div>
          </a>
        </div>
      </div>
    </section>
  )
}
