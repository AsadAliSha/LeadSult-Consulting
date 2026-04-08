import { useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'


const useReveal = (delay = 0) => {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => el.classList.add('footer-visible'), delay)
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

const Footer = () => {
  const navigate = useNavigate()
  const col1Ref = useReveal(0)
  const col2Ref = useReveal(150)
  const col3Ref = useReveal(250)
  const col4Ref = useReveal(350)

  return (
    <footer className="footer-section">
      <div className="footer-inner">

        {/* ── Col 1: Logo + Name + Button ── */}
        <div className="footer-col footer-col1 footer-fade-up" ref={col1Ref}>
          <img
            src="https://static.wixstatic.com/media/c837a6_6ec12524cc8b4e3b8b99e802db850154~mv2.png"
            alt="Leadsult Consulting"
            className="footer-logo-img"
          />
          <button className="footer-cta" onClick={() => navigate('/contact')}>Get in Touch</button>
        </div>

        {/* ── Col 2: Phone + Email + Privacy ── */}
        <div className="footer-col footer-col2 footer-fade-up" ref={col2Ref}>
          <div className="footer-col-top">
            <p className="footer-text">123-456-7890</p>
            <p className="footer-text">info@mysite.com</p>
          </div>
          <div className="footer-col-bottom">
            <a href="#privacy" className="footer-link">Privacy Policy</a>
          </div>
        </div>

        {/* ── Col 3: Address + Accessibility ── */}
        <div className="footer-col footer-col3 footer-fade-up" ref={col3Ref}>
          <div className="footer-col-top">
            <p className="footer-text">500 Terry Francine St.</p>
            <p className="footer-text">San Francisco, CA 94158</p>
          </div>
          <div className="footer-col-bottom">
            <a href="#accessibility" className="footer-link">Accessibility Statement</a>
          </div>
        </div>

        {/* ── Col 4: Copyright ── */}
        <div className="footer-col footer-col4 footer-fade-up" ref={col4Ref}>
          <div className="footer-col-top">
            <p className="footer-text">© 2035 by Leadsult Consulting.</p>
            <p className="footer-text">
              Built on <a href="https://wix.com" className="footer-link" target="_blank" rel="noreferrer">Wix</a>
            </p>
          </div>
        </div>

      </div>
    </footer>
  )
}

export default Footer
