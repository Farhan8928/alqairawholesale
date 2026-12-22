import { useEffect, useRef, useState } from 'react'

/**
 * The client's own phone walkthrough of packed stock (16 s, silent, 478×850).
 *
 * Background-video rules: muted + playsInline so iOS plays it inline, a poster
 * so the frame is never blank, no autoplay for visitors who ask for reduced
 * motion (they get controls instead), and paused whenever it is off-screen so
 * it does not burn a buyer's mobile data and battery.
 */
export default function StockVideo({ className = '', label = 'Walkthrough of packed jubba stock in our warehouse' }) {
  const ref = useRef(null)
  const [reduced, setReduced] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReduced(mq.matches)
    const on = (e) => setReduced(e.matches)
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [])

  useEffect(() => {
    const v = ref.current
    if (!v || reduced) return
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) v.play().catch(() => {})
        else v.pause()
      },
      { threshold: 0.25 }
    )
    io.observe(v)
    return () => io.disconnect()
  }, [reduced])

  return (
    <video
      ref={ref}
      className={className}
      src="/site/stock-walkthrough.mp4"
      poster="/site/stock-walkthrough-poster.jpg"
      muted
      loop
      playsInline
      preload="metadata"
      controls={reduced}
      aria-label={label}
    />
  )
}
