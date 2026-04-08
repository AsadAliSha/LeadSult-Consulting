import { useEffect, useRef, useState } from 'react'
import emailjs from '@emailjs/browser'

// ─────────────────────────────────────────────
//  👇 YAHAN APNI 3 VALUES FILL KARO
// ─────────────────────────────────────────────
const EMAILJS_SERVICE_ID  = 'YOUR_SERVICE_ID'   // e.g. service_abc123
const EMAILJS_TEMPLATE_ID = 'YOUR_TEMPLATE_ID'  // e.g. template_xyz789
const EMAILJS_PUBLIC_KEY  = 'YOUR_PUBLIC_KEY'   // e.g. abc123XYZ
// ─────────────────────────────────────────────

/* ── Reveal hook ── */
const useReveal = (delay = 0) => {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => el.classList.add('ct-visible'), delay)
          observer.unobserve(el)
        }
      },
      { threshold: 0, rootMargin: '0px' }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [delay])
  return ref
}

/* ── Globe icon for phone prefix ── */
const GlobeIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
    <path fillRule="evenodd" d="M11.5,19 C11.331,19 11.166,18.985 11,18.975 L11,16.5 C11,16.224 10.776,16 10.5,16 L9.5,16 C9.224,16 9,15.775 9,15.5 L9,12.5 C9,12.366 8.947,12.238 8.852,12.145 L4.804,8.14 C6.04,5.688 8.573,4 11.5,4 C12.76,4 13.946,4.315 14.989,4.866 L15,6.497 C15.001,6.631 14.949,6.757 14.855,6.853 C14.76,6.947 14.634,7 14.5,7 L12.339,7 C12.207,7 12.08,7.053 11.986,7.146 L10.146,8.983 C10.053,9.077 10,9.204 10,9.337 L10,10.5 C10,11.325 10.672,11.999 11.499,12 L15.293,12 L17,13.707 L17,16.582 C15.629,18.064 13.674,19 11.5,19 M4,11.5 C4,10.673 4.14,9.879 4.388,9.135 L8,12.709 L8,15.5 C8,16.327 8.673,17 9.5,17 L10,17 L10,18.849 C6.581,18.152 4,15.122 4,11.5 M19,11.5 C19,12.856 18.632,14.127 18,15.226 L18,13.5 C18,13.367 17.947,13.24 17.854,13.146 L15.854,11.146 C15.76,11.053 15.633,11 15.5,11 L11.5,11 C11.224,11 11,10.775 11,10.5 L11,9.544 L12.546,8 L14.5,8 C14.902,8 15.281,7.843 15.564,7.557 C15.848,7.271 16.003,6.892 16,6.49 L15.993,5.51 C17.814,6.879 19,9.051 19,11.5 M11.5,3 C6.813,3 3,6.813 3,11.5 C3,16.187 6.813,20 11.5,20 C16.187,20 20,16.187 20,11.5 C20,6.813 16.187,3 11.5,3" />
  </svg>
)

/* ── Chevron down icon ── */
const ChevronIcon = () => (
  <svg viewBox="0 0 20 20" fill="currentColor" width="16" height="16">
    <path fillRule="evenodd" d="M15.648,6.645 L16.355,7.352 L11.063,12.646 L11.065,12.649 L10.358,13.356 L10.356,13.353 L10.355,13.355 L9.648,12.648 L9.648,12.645 L4.355,7.352 L5.062,6.645 L10.355,11.938 L15.648,6.645 Z" />
  </svg>
)

/* ── Success checkmark icon ── */
const CheckIcon = () => (
  <svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="32" cy="32" r="32" fill="#e8541a" />
    <path d="M18 32 L27 42 L46 22" stroke="white" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

const Contact = () => {
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    phone: '',
    email: '',
    message: '',
  })
  const [errors, setErrors]     = useState({})
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading]   = useState(false)

  const headingRef = useReveal(0)
  const formRef    = useReveal(150)

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
    // clear field error on change
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: '' })
    }
  }

  const validate = () => {
    const newErrors = {}
    if (!form.firstName.trim()) newErrors.firstName = 'First name is required'
    if (!form.lastName.trim())  newErrors.lastName  = 'Last name is required'
    if (!form.phone.trim())     newErrors.phone     = 'Phone is required'
    if (!form.email.trim())     newErrors.email     = 'Email is required'
    else if (!/\S+@\S+\.\S+/.test(form.email)) newErrors.email = 'Enter a valid email'
    if (!form.message.trim())   newErrors.message   = 'Message is required'
    return newErrors
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const newErrors = validate()
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }
    setLoading(true)

    const templateParams = {
      from_name:  `${form.firstName} ${form.lastName}`,
      from_email: form.email,
      phone:      form.phone,
      message:    form.message,
    }

    emailjs
      .send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, templateParams, EMAILJS_PUBLIC_KEY)
      .then(() => {
        setLoading(false)
        setSubmitted(true)
      })
      .catch(() => {
        setLoading(false)
        setErrors({ submit: 'Something went wrong. Please try again.' })
      })
  }

  const handleReset = () => {
    setSubmitted(false)
    setForm({ firstName: '', lastName: '', phone: '', email: '', message: '' })
    setErrors({})
  }

  return (
    <section className="ct-section">
      <div className="ct-inner">

        {/* ── Left: heading ── */}
        <div className="ct-left">
          <h2 className="ct-heading ct-fade-left" ref={headingRef}>
            Stay<br />Connected
          </h2>
        </div>

        {/* ── Right: form or success ── */}
        <div className="ct-right ct-fade-up" ref={formRef}>

          {submitted ? (
            /* ── Success State ── */
            <div className="ct-success">
              <CheckIcon />
              <h3 className="ct-success-title">Message Sent!</h3>
              <p className="ct-success-msg">
                Thank you, <strong>{form.firstName}</strong>! We&apos;ve received your message and will get back to you shortly.
              </p>
              <button className="ct-submit-btn" onClick={handleReset}>
                Send Another Message
              </button>
            </div>
          ) : (
            /* ── Form ── */
            <form className="ct-form" onSubmit={handleSubmit} noValidate>

              {/* Row 1: First + Last name */}
              <div className="ct-row">
                <div className="ct-field">
                  <label className="ct-label">First name <span className="ct-required">*</span></label>
                  <input
                    className={`ct-input ${errors.firstName ? 'ct-input-error' : ''}`}
                    type="text"
                    name="firstName"
                    value={form.firstName}
                    onChange={handleChange}
                  />
                  {errors.firstName && <span className="ct-error-msg">{errors.firstName}</span>}
                </div>
                <div className="ct-field">
                  <label className="ct-label">Last name <span className="ct-required">*</span></label>
                  <input
                    className={`ct-input ${errors.lastName ? 'ct-input-error' : ''}`}
                    type="text"
                    name="lastName"
                    value={form.lastName}
                    onChange={handleChange}
                  />
                  {errors.lastName && <span className="ct-error-msg">{errors.lastName}</span>}
                </div>
              </div>

              {/* Row 2: Phone */}
              <div className="ct-field">
                <label className="ct-label">Phone <span className="ct-required">*</span></label>
                <div className={`ct-phone-wrap ${errors.phone ? 'ct-input-error' : ''}`}>
                  <button type="button" className="ct-country-btn" aria-label="Select country code">
                    <GlobeIcon />
                    <ChevronIcon />
                  </button>
                  <input
                    className="ct-input ct-phone-input"
                    type="tel"
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                  />
                </div>
                {errors.phone && <span className="ct-error-msg">{errors.phone}</span>}
              </div>

              {/* Row 3: Email */}
              <div className="ct-field">
                <label className="ct-label">Email <span className="ct-required">*</span></label>
                <input
                  className={`ct-input ${errors.email ? 'ct-input-error' : ''}`}
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                />
                {errors.email && <span className="ct-error-msg">{errors.email}</span>}
              </div>

              {/* Row 4: Message */}
              <div className="ct-field">
                <label className="ct-label">Write a message <span className="ct-required">*</span></label>
                <textarea
                  className={`ct-textarea ${errors.message ? 'ct-input-error' : ''}`}
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  rows={5}
                />
                {errors.message && <span className="ct-error-msg">{errors.message}</span>}
              </div>

              {/* Row 5: Submit */}
              <div className="ct-submit-row">
                <button type="submit" className="ct-submit-btn" disabled={loading}>
                  {loading ? 'Sending...' : 'Submit'}
                </button>
              </div>
              {errors.submit && (
                <span className="ct-error-msg">{errors.submit}</span>
              )}

            </form>
          )}
        </div>

      </div>
    </section>
  )
}

export default Contact
