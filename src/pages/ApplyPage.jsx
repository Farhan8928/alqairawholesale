import useSeo from '../seo/useSeo.js'
import Apply from '../sections/Apply.jsx'

export default function ApplyPage() {
  useSeo('/apply')
  return <Apply standalone />
}
