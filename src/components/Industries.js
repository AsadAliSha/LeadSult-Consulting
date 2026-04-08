import { useEffect, useRef } from 'react'

/* Orange right-pointing arrow icon (SVG rotated 90deg) */
const ArrowIcon = () => (
  <svg
    width="32" height="56"
    viewBox="55.5 20 88.999 160.001"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    style={{ transform: 'rotate(-90deg)' }}
  >
    <path
      d="m144.401 135.073-.094-3.243c-.484.013-12.002.403-23.648 6.459a47.344 47.344 0 0 0-8.023
         5.242c-3.719 3.024-9.343.355-9.343-4.393V20h-6.592v119.089c0 4.748-5.626 7.417-9.344
         4.392a46.94 46.94 0 0 0-8.029-5.242c-11.649-6.04-23.17-6.397-23.654-6.408l-.174
         6.486c.106.003 10.653.362 20.952 5.765 13.434 7.05 20.246 19.135 20.245
         35.919h6.595c-.001-16.732 6.812-28.801 20.25-35.872 10.301-5.42 20.852-5.809
         20.957-5.812l-.098-3.244z"
      fill="#F55139"
    />
  </svg>
)

const industries = [
  {
    title: 'Energy',
    desc: 'Our strategic planning services help businesses set clear objectives, define strategies, and create action plans for success. We work closely with clients to develop customized strategies that align with their goals and drive sustainable growth.',
  },
  {
    title: 'IT',
    desc: 'Our market analysis services involve thorough research and analysis to help businesses understand market trends, competition, and consumer behavior. By providing valuable insights, we assist businesses in making informed decisions and seizing opportunities for growth.',
  },
  {
    title: 'Public Services',
    desc: 'We offer comprehensive financial advisory services to help businesses manage their finances effectively, optimize performance, and achieve financial stability. Our expert guidance and strategic recommendations empower businesses to make sound financial decisions.',
  },
]

const useReveal = (delay = 0) => {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => el.classList.add('ind-visible'), delay)
          observer.unobserve(el)
        }
      },
      { threshold: 0.1 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [delay])
  return ref
}

const IndustryRow = ({ title, desc, delay, isLast }) => {
  const ref = useReveal(delay)
  return (
    <>
      <div ref={ref} className="ind-row ind-fade-up">
        <span className="ind-row-title">{title}</span>
        <span className="ind-row-icon"><ArrowIcon /></span>
        <p className="ind-row-desc">{desc}</p>
      </div>
      {!isLast && <div className="ind-row-line" />}
    </>
  )
}

const Industries = () => {
  const headingRef = useReveal(0)
  const descRef    = useReveal(150)

  return (
    <section className="ind-section" id="industries">
      <div className="ind-inner">

        {/* Top header row */}
        <div className="ind-header">
          <h2 ref={headingRef} className="ind-heading ind-fade-left">
            Industries
          </h2>
          <p ref={descRef} className="ind-intro ind-fade-up">
            Our consulting firm offers a wide range of professional services tailored to meet
            the unique needs of businesses. From strategic planning to market analysis, we
            provide expert guidance and solutions to help businesses thrive and grow
          </p>
        </div>

        {/* Full-width divider */}
        <div className="ind-top-line" />

        {/* Industry rows */}
        <div className="ind-rows">
          {industries.map((item, i) => (
            <IndustryRow
              key={item.title}
              {...item}
              delay={i * 150}
              isLast={i === industries.length - 1}
            />
          ))}
        </div>

      </div>
    </section>
  )
}

export default Industries
