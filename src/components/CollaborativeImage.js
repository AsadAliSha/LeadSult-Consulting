import { useEffect, useRef } from 'react'
import collaborativeImg from '../assets/Collaborative-image.avif'

const CollaborativeImage = () => {
  const sectionRef = useRef(null)

  /* ── Fade-in + scale on scroll into view ── */
  useEffect(() => {
    const section = sectionRef.current
    if (!section) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          section.classList.add('ci-visible')
          observer.unobserve(section)
        }
      },
      { threshold: 0.08 }
    )
    observer.observe(section)
    return () => observer.disconnect()
  }, [])


  return (
    <section className="ci-section" ref={sectionRef}>
      <div className="ci-img-wrap">
        <img
          src={collaborativeImg}
          alt="Collaborative Team Meeting"
          className="ci-img"
        />
      </div>
    </section>
  )
}

export default CollaborativeImage
