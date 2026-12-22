import { MessageCircle } from 'lucide-react'
import { whatsappLink } from '../context/OrderContext.jsx'

const spec = [
  ['Minimum', '100 pieces per design, across any sizes'],
  ['Branding', 'Your woven neck label, care label and swing tag'],
  ['Fabric', 'Any colour on our mill’s shade card; your own fabric on request'],
  ['Sample', 'One sealed sample for approval before we cut'],
  ['Lead time', '25–30 days after sample approval']
]

export default function PrivateLabel() {
  return (
    <section id="private-label" className="scroll-mt-20 py-20 sm:py-24">
      <div className="container-x">
        <div className="grid overflow-hidden bg-ivory-200 lg:grid-cols-2">
          <div className="relative aspect-[4/3] bg-ivory-300 sm:aspect-[16/10] lg:aspect-auto lg:min-h-[600px]">
            <img
              src="/site/factory-floor.jpg"
              alt="ALQAIRA stitching floor in Karivali, Bhiwandi, with sewing machines and cut fabric"
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <figure className="absolute bottom-3 right-3 w-[34%] max-w-[200px] border-4 border-ivory-200 bg-ivory-200 sm:bottom-5 sm:right-5">
              <img
                src="/site/label-detail.jpg"
                alt="Woven neck label with size 56 / XL inside a jubba collar"
                loading="lazy"
                className="block aspect-square w-full object-cover"
              />
              <figcaption className="px-1 pt-1.5 text-[11px] font-semibold leading-snug text-navy-900">
                Woven size label — yours instead of ours
              </figcaption>
            </figure>
          </div>

          <div className="px-5 py-12 sm:px-10 sm:py-14 lg:px-14 lg:py-16">
            <h2 className="display max-w-[16ch] text-4xl sm:text-5xl">Your label, our stitching.</h2>
            <p className="mt-5 max-w-lg text-[15px] leading-relaxed text-navy-900/75">
              Selling under your own brand? Any style in the line sheet can be made with your label, in your colour.
              Tell us the style, quantity and colour and we send a costed sample.
            </p>

            <dl className="mt-9 max-w-lg divide-y divide-line border-y border-line">
              {spec.map(([k, v]) => (
                <div key={k} className="grid grid-cols-[110px_1fr] gap-4 py-3.5 text-[14px]">
                  <dt className="font-semibold">{k}</dt>
                  <dd className="text-navy-900/75">{v}</dd>
                </div>
              ))}
            </dl>

            <a
              href={whatsappLink('Hi, I want to discuss private label manufacturing. Style / quantity / colour: ')}
              target="_blank"
              rel="noreferrer"
              className="btn btn-primary mt-9"
            >
              <MessageCircle size={16} /> Discuss private label
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
