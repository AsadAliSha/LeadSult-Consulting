import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const SunburstIcon = () => (
  <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
    <g transform="translate(18,18)">
      {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((angle, i) => (
        <ellipse
          key={i}
          cx="0"
          cy="-11"
          rx="2.2"
          ry="6"
          fill="#F55139"
          transform={`rotate(${angle})`}
        />
      ))}
      <circle cx="0" cy="0" r="5" fill="#F55139" />
    </g>
  </svg>
)

const HamburgerIcon = ({ open }) => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    {open ? (
      <>
        <line x1="4" y1="4" x2="20" y2="20" stroke="#1a1a1a" strokeWidth="2" strokeLinecap="round" />
        <line x1="20" y1="4" x2="4" y2="20" stroke="#1a1a1a" strokeWidth="2" strokeLinecap="round" />
      </>
    ) : (
      <>
        <line x1="3" y1="7" x2="21" y2="7" stroke="#1a1a1a" strokeWidth="2" strokeLinecap="round" />
        <line x1="3" y1="12" x2="21" y2="12" stroke="#1a1a1a" strokeWidth="2" strokeLinecap="round" />
        <line x1="3" y1="17" x2="21" y2="17" stroke="#1a1a1a" strokeWidth="2" strokeLinecap="round" />
      </>
    )}
  </svg>
)

// scroll links (Dashboard page sections)
const scrollLinks = [
  { label: 'About Us',  href: '#about' },
  { label: 'Services',  href: '#services' },
  { label: 'Team',      href: '#team' },
]

const Navbar = () => {
  const navigate = useNavigate()
  const [menuOpen, setMenuOpen] = useState(false)

  const handleScroll = (href) => {
    const id = href.replace('#', '')
    // if not on home page, go home first then scroll
    if (window.location.pathname !== '/') {
      navigate('/')
      setTimeout(() => {
        const el = document.getElementById(id)
        if (el) el.scrollIntoView({ behavior: 'smooth' })
      }, 400)
    } else {
      const el = document.getElementById(id)
      if (el) el.scrollIntoView({ behavior: 'smooth' })
    }
    setMenuOpen(false)
  }

  const handleContact = () => {
    navigate('/contact')
    setMenuOpen(false)
  }

  return (
    <>
      <nav className="leadsult-navbar">
        {/* Brand / logo — click goes to Dashboard */}
        <div className="navbar-brand" onClick={() => navigate('/')}>
          <SunburstIcon />
          <span className="navbar-brand-name">Leadsult Consulting</span>
        </div>

        {/* Desktop links */}
        <ul className="navbar-links">
          {scrollLinks.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className="navbar-link"
                onClick={(e) => { e.preventDefault(); handleScroll(link.href) }}
              >
                {link.label}
              </a>
            </li>
          ))}
          {/* Contact → /contact page */}
          <li>
            <button className="navbar-link navbar-link-btn" onClick={handleContact}>
              Contact
            </button>
          </li>
        </ul>

        {/* Hamburger (mobile) */}
        <button
          className="navbar-hamburger"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Toggle menu"
        >
          <HamburgerIcon open={menuOpen} />
        </button>
      </nav>

      {/* Mobile dropdown */}
      <div className={`navbar-mobile-menu ${menuOpen ? 'navbar-mobile-menu--open' : ''}`}>
        {scrollLinks.map((link) => (
          <a
            key={link.label}
            href={link.href}
            className="navbar-mobile-link"
            onClick={(e) => { e.preventDefault(); handleScroll(link.href) }}
          >
            {link.label}
          </a>
        ))}
        <button className="navbar-mobile-link navbar-link-btn" onClick={handleContact}>
          Contact
        </button>
      </div>
    </>
  )
}

export default Navbar
