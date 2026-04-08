import { useEffect, useRef } from 'react'

const Hero = () => {
  const cardRef = useRef(null)

  useEffect(() => {
    const el = cardRef.current
    if (!el) return
    setTimeout(() => el.classList.add('animate-visible'), 200)
  }, [])

  const handleScroll = (id) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="hero-section">
      <div ref={cardRef} className="hero-card anim-fade-up">
        <h1 className="hero-title">
          <span className="hero-title-line">Transform Your</span>
          <span className="hero-title-line">Business, Today</span>
        </h1>
        <div className="hero-bottom">
          <p className="hero-subtitle">
            Comprehensive<br />
            consulting services<br />
            for varied needs
          </p>
          <button
            className="hero-btn"
            onClick={() => handleScroll('contact')}
          >
            Contact Us
          </button>
        </div>
      </div>
    </section>
  )
}

export default Hero
