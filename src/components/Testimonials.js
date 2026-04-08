import { useEffect, useRef } from 'react'

/* ── Starburst icon — exact Wix SVG ── */
const StarIcon = () => (
  <svg
    aria-hidden="true"
    preserveAspectRatio="xMidYMid meet"
    viewBox="20.5 20 160 160"
    xmlns="http://www.w3.org/2000/svg"
    className="tm-star-icon"
  >
    <g>
      <g clipPath="url(#tm-star-clip)">
        <path
          fill="#ffffff"
          d="M118.414 88.143c-6.543 6.543-6.543 17.171 0 23.714l62.086 62.086V180h-6.057l-62.086-62.086c-6.543-6.543-17.171-6.543-23.714 0L26.557 180H20.5v-6.057l62.086-62.086c6.543-6.543 6.543-17.171 0-23.714L20.5 26.057V20h6.057l62.086 62.086c6.543 6.543 17.171 6.543 23.714 0L174.443 20h6.057v6.057z"
        />
        <path fill="#ffffff" d="M104.786 20h-8.572v49.571h8.572z" />
        <path fill="#ffffff" d="M104.786 130.429h-8.572V180h8.572z" />
        <path fill="#ffffff" d="M180.5 95.714h-49.571v8.571H180.5z" />
        <path fill="#ffffff" d="M70.071 95.714H20.5v8.571h49.571z" />
      </g>
      <defs>
        <clipPath id="tm-star-clip">
          <path fill="#ffffff" d="M180.5 20v160h-160V20z" />
        </clipPath>
      </defs>
    </g>
  </svg>
)

const testimonials = [
  {
    quote:
      '"Leadsult Consulting exceeded our expectations with innovative solutions and deep industry knowledge, becoming a true partner in our journey toward business excellence."',
    author: 'David Lee',
  },
  {
    quote:
      '"The expertise and professionalism of the Leadsult Consulting team are unmatched. Their strategic, hands-on guidance has been key to achieving our business goals."',
    author: 'Jane Smith',
  },
  {
    quote:
      '"Partnering with Leadsult Consulting was a game-changer, giving us the strategic insight to overcome challenges and seize new opportunities."',
    author: 'Sophia Patel',
  },
  {
    quote:
      '"I highly recommend Leadsult Consulting. Their commitment to client success and tangible results make them a valuable partner for any business."',
    author: 'Maria Garcia',
  },
]

/* ── Reusable reveal hook ── */
const useReveal = (delay = 0) => {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => el.classList.add('tm-visible'), delay)
          observer.unobserve(el)
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [delay])
  return ref
}

/* Animation class by card index:
   0 → top-left  → fade from left
   1 → top-right → fade from right
   2 → bot-left  → fade from left
   3 → bot-right → fade from right
*/
const cardAnimClass = (i) =>
  i % 2 === 0 ? 'tm-card-from-left' : 'tm-card-from-right'

const TestimonialCard = ({ quote, author, delay, animClass }) => {
  const ref = useReveal(delay)
  return (
    <div className={`tm-card ${animClass}`} ref={ref}>
      <StarIcon />
      <p className="tm-quote">{quote}</p>
      <span className="tm-author">{author}</span>
    </div>
  )
}

const Testimonials = () => {
  const headingRef = useReveal(0)

  return (
    <section className="tm-section">
      <div className="tm-inner">

        {/* ── Left: heading ── */}
        <div className="tm-left">
          <h2 className="tm-heading tm-heading-anim" ref={headingRef}>
            Testimonials
          </h2>
        </div>

        {/* ── Right: 2×2 card grid ── */}
        <div className="tm-grid">
          {testimonials.map((t, i) => (
            <TestimonialCard
              key={i}
              quote={t.quote}
              author={t.author}
              delay={i * 150}
              animClass={cardAnimClass(i)}
            />
          ))}
        </div>

      </div>
    </section>
  )
}

export default Testimonials
