import { useEffect, useRef } from 'react'

const StarIcon = () => (
  <svg width="26" height="26" viewBox="0 0 26 26" fill="none" xmlns="http://www.w3.org/2000/svg">
    <line x1="13" y1="0" x2="13" y2="26" stroke="#F55139" strokeWidth="1.8" strokeLinecap="round"/>
    <line x1="0"  y1="13" x2="26" y2="13" stroke="#F55139" strokeWidth="1.8" strokeLinecap="round"/>
    <line x1="3"  y1="3"  x2="23" y2="23" stroke="#F55139" strokeWidth="1.8" strokeLinecap="round"/>
    <line x1="23" y1="3"  x2="3"  y2="23" stroke="#F55139" strokeWidth="1.8" strokeLinecap="round"/>
  </svg>
)

const services = [
  {
    title: 'Strategy Consulting',
    desc: 'Our strategic consulting services focus on developing robust strategies that align with your business objectives, ensuring long-term success and competitive advantage.',
    side: 'right',
  },
  {
    title: 'Financial Advisory',
    desc: 'From financial planning to risk management, our financial advisory services provide you with the insights and guidance needed to make informed decisions and optimize your financial performance.',
    side: 'left',
  },
  {
    title: 'Operational Excellence',
    desc: 'Achieve operational excellence with our tailored solutions that streamline processes, enhance productivity, and drive cost efficiencies within your organization.',
    side: 'right',
  },
]

/* Single card with its own IntersectionObserver */
const ServiceCard = ({ title, desc, side, index }) => {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('sc-visible')
          observer.unobserve(el)
        }
      },
      { threshold: 0.2 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      className={`sc-card sc-card--${side}`}
      style={{ transitionDelay: `${index * 0.15}s` }}
    >
      <span className="sc-icon"><StarIcon /></span>
      <h3 className="sc-title">{title}</h3>
      <p className="sc-desc">{desc}</p>
    </div>
  )
}

const Services = () => {
  const headerRef = useRef(null)

  useEffect(() => {
    const el = headerRef.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('sc-visible')
          observer.unobserve(el)
        }
      },
      { threshold: 0.2 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <section className="services-section" id="services">
      <div className="services-wrap">

        {/* Header row */}
        <div ref={headerRef} className="services-header sc-fade-up">
          <h2 className="services-heading">Our Services</h2>
          <p className="services-desc">
            Explore our range of comprehensive consulting services designed to address your
            specific business needs and drive sustainable growth
          </p>
        </div>

        {/* Staggered cards */}
        <div className="services-cards">
          {services.map((s, i) => (
            <ServiceCard key={s.title} {...s} index={i} />
          ))}
        </div>

      </div>
    </section>
  )
}

export default Services
