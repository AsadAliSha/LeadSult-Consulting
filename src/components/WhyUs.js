import { useEffect, useRef } from 'react'

/* Exact SVG from Wix HTML */
const CrossIcon = () => (
  <svg
    width="48" height="48"
    viewBox="20 20 160 160"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <path
      d="M180 97.5h-37.503c-22.09 0-39.997-17.907-39.997-39.997V20h-5v37.503
         c0 22.09-17.907 39.997-39.997 39.997H20v5h37.503
         c22.09 0 39.997 17.907 39.997 39.997V180h5v-37.503
         c0-22.09 17.907-39.997 39.997-39.997H180v-5z"
      fill="#03144F"
    />
  </svg>
)

const items = [
  { label: 'Strategy',       value: 'Tailored Business Strategies' },
  { label: 'Analysis',       value: 'Data-Driven Insights'         },
  { label: 'Development',    value: 'Business Growth Plans'        },
  { label: 'Implementation', value: 'Execution Excellence'         },
]

const useReveal = (delay = 0) => {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => el.classList.add('wu-visible'), delay)
          observer.unobserve(el)
        }
      },
      { threshold: 0.15 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [delay])
  return ref
}

const WhyRow = ({ item, delay }) => {
  const ref = useReveal(delay)
  return (
    <div ref={ref} className="wu-row wu-fade-up">
      <div className="wu-row-top">
        <span className="wu-row-icon"><CrossIcon /></span>
        <span className="wu-row-label">{item.label}</span>
        <span className="wu-row-value">{item.value}</span>
      </div>
      <div className="wu-row-line" />
    </div>
  )
}

const WhyUs = () => {
  const headingRef = useReveal(0)
  const introRef   = useReveal(100)
  const dividerRef = useReveal(150)

  return (
    <section className="wu-section" id="whyus">
      <div className="wu-inner">

        {/* Left: heading */}
        <div className="wu-left">
          <h2 ref={headingRef} className="wu-heading wu-fade-left">
            Why<br />Choose Us
          </h2>
        </div>

        {/* Right: intro + divider + rows */}
        <div className="wu-right">
          <p ref={introRef} className="wu-intro wu-fade-up">
            LeadConsult Experts offers expert consulting services to help businesses thrive and
            succeed in today&apos;s competitive market. Our team of experienced consultants provides
            tailored solutions to enhance business performance, drive growth, and achieve
            strategic goals
          </p>

          <div ref={dividerRef} className="wu-top-divider wu-fade" />

          <div className="wu-rows">
            {items.map((item, i) => (
              <WhyRow key={item.label} item={item} delay={i * 130} />
            ))}
          </div>
        </div>

      </div>
    </section>
  )
}

export default WhyUs
