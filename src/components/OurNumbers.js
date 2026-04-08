import { useEffect, useRef, useState } from 'react'

const stats = [
  { value: 500,  suffix: '',  label: 'Clients Served'      },
  { value: 80,   suffix: '+', label: 'Projects Completed'  },
  { value: 12,   suffix: '',  label: 'Years of Experience' },
  { value: 95,   suffix: '%', label: 'Satisfaction Rate'   },
]

/* Count-up hook */
const useCountUp = (target, duration = 1800, start = false) => {
  const [count, setCount] = useState(0)
  useEffect(() => {
    if (!start) return
    let startTime = null
    const step = (timestamp) => {
      if (!startTime) startTime = timestamp
      const progress = Math.min((timestamp - startTime) / duration, 1)
      setCount(Math.floor(progress * target))
      if (progress < 1) requestAnimationFrame(step)
    }
    requestAnimationFrame(step)
  }, [start, target, duration])
  return count
}

/* Single stat card */
const StatCard = ({ value, suffix, label, delay }) => {
  const ref = useRef(null)
  const [go, setGo] = useState(false)
  const count = useCountUp(value, 1600, go)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            el.classList.add('on-visible')
            setGo(true)
          }, delay)
          observer.unobserve(el)
        }
      },
      { threshold: 0.2 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [delay])

  return (
    <div ref={ref} className="on-card on-fade-up">
      <span className="on-number">{count}{suffix}</span>
      <span className="on-label">{label}</span>
    </div>
  )
}

const OurNumbers = () => {
  const headingRef = useRef(null)
  const descRef    = useRef(null)

  useEffect(() => {
    const els = [
      { el: headingRef.current, delay: 0   },
      { el: descRef.current,    delay: 150 },
    ]
    els.forEach(({ el, delay }) => {
      if (!el) return
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setTimeout(() => el.classList.add('on-visible'), delay)
            observer.unobserve(el)
          }
        },
        { threshold: 0.2 }
      )
      observer.observe(el)
    })
  }, [])

  return (
    <section className="on-section" id="numbers">
      <div className="on-inner">

        {/* Left: heading */}
        <div className="on-left">
          <h2 ref={headingRef} className="on-heading on-fade-left">
            Our Numbers
          </h2>
        </div>

        {/* Right: description + grid */}
        <div className="on-right">
          <p ref={descRef} className="on-desc on-fade-up">
            At Leadsult Consulting, we believe that transparency is essential for both growth
            and visitor loyalty. Below you&apos;ll find our latest stats and numbers. If you have
            any questions, please don&apos;t hesitate to contact us today.
          </p>

          {/* Stats grid — below the text */}
          <div className="on-grid">
            {stats.map((s, i) => (
              <StatCard key={s.label} {...s} delay={i * 150} />
            ))}
          </div>
        </div>

      </div>
    </section>
  )
}

export default OurNumbers
