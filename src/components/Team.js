import { useEffect, useRef } from 'react'

const members = [
  {
    name: 'John Doe',
    role: 'Business Consultant',
    img: 'https://static.wixstatic.com/media/11062b_1aed948101c8493681cfa7720da317f7~mv2.jpg/v1/crop/x_0,y_51,w_2511,h_2013/fill/w_541,h_434,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/Portrait%20Of%20Man.jpg',
    desc: 'As a seasoned business consultant, John specializes in strategic planning, market analysis, and performance optimization. With a track record of successful project delivery and client satisfaction, he is committed to driving positive outcomes for our clients.',
  },
  {
    name: 'Jane Smith',
    role: 'Financial Analyst',
    img: 'https://static.wixstatic.com/media/11062b_1af87d153c8e47e685151e4a510ea0e9~mv2.jpg/v1/crop/x_0,y_291,w_1920,h_1540/fill/w_541,h_434,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/Close-Up%20Portrait.jpg',
    desc: 'Jane is a skilled financial analyst with expertise in financial modeling, risk assessment, and investment strategies. Her analytical mindset and attention to detail enable her to provide valuable insights and recommendations to support sound financial decisions.',
  },
  {
    name: 'Alex Wong',
    role: 'Marketing Specialist',
    img: 'https://static.wixstatic.com/media/11062b_491aa8f6f29045ca864b25609981e7cc~mv2.jpeg/v1/fill/w_541,h_434,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/Man%20in%20Striped%20Shirt.jpeg',
    desc: 'Alex brings a creative flair and strategic approach to marketing initiatives. With a focus on digital marketing, branding, and market research, he helps clients enhance their brand presence, reach target audiences, and achieve marketing objectives.',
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
          setTimeout(() => el.classList.add('team-visible'), delay)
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

const MemberRow = ({ name, role, img, desc, delay, isLast }) => {
  const ref = useReveal(delay)
  return (
    <>
      <div ref={ref} className="team-row team-fade-up">
        {/* Left: photo */}
        <div className="team-row-img-wrap">
          <img src={img} alt={name} className="team-row-img" />
        </div>

        {/* Right: dot + name + desc */}
        <div className="team-row-body">
          <div className="team-row-name-wrap">
            <span className="team-row-dot" />
            <h3 className="team-row-name">{name}, <span className="team-row-role">{role}</span></h3>
          </div>
          <p className="team-row-desc">{desc}</p>
        </div>
      </div>
      {!isLast && <div className="team-row-divider" />}
    </>
  )
}

const Team = () => {
  const headingRef = useReveal(0)
  const descRef    = useReveal(150)

  return (
    <section className="team-section" id="team">
      <div className="team-inner">

        {/* Header row: heading left + desc right */}
        <div className="team-header">
          <h2 ref={headingRef} className="team-heading team-fade-left">
            Meet Our<br />Team
          </h2>
          <p ref={descRef} className="team-intro team-fade-up">
            This is the space to describe the team member. Write a brief description of this
            person&apos;s role and responsibilities, or add a short bio with a background
            summary. Highlight their skills and explain what makes them an asset to the team.
          </p>
        </div>

        {/* Full width divider */}
        <div className="team-top-divider" />

        {/* Member rows */}
        <div className="team-members">
          {members.map((m, i) => (
            <MemberRow
              key={m.name}
              {...m}
              delay={i * 180}
              isLast={i === members.length - 1}
            />
          ))}
        </div>

      </div>
    </section>
  )
}

export default Team
