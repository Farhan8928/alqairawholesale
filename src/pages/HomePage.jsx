import useSeo from '../seo/useSeo.js'
import Hero from '../sections/Hero.jsx'
import BuyerStrip from '../sections/BuyerStrip.jsx'
import Categories from '../sections/Categories.jsx'
import LineSheet from '../sections/LineSheet.jsx'
import FromTheFloor from '../sections/FromTheFloor.jsx'
import Process from '../sections/Process.jsx'
import Pricing from '../sections/Pricing.jsx'
import PrivateLabel from '../sections/PrivateLabel.jsx'
import Faq from '../sections/Faq.jsx'
import Apply from '../sections/Apply.jsx'

export default function HomePage() {
  useSeo('/')

  return (
    <>
      <Hero />
      <BuyerStrip />
      <Categories />
      <LineSheet />
      <FromTheFloor />
      <Process />
      <Pricing />
      <PrivateLabel />
      <Faq />
      <Apply />
    </>
  )
}
