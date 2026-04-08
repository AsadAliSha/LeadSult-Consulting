import useScrollAnimation from '../hooks/useScrollAnimation'

const About = () => {
  const headingRef   = useScrollAnimation()
  const introRef     = useScrollAnimation()
  const dividerRef   = useScrollAnimation()
  const imageRef     = useScrollAnimation()
  const descRef      = useScrollAnimation()

  return (
    <section className="about-section" id="about">
      <div className="about-container">

        {/* Left: Heading */}
        <div className="about-left">
          <h2 ref={headingRef} className="about-heading anim-fade-left">
            About Us
          </h2>
        </div>

        {/* Right: all content */}
        <div className="about-right">
          <p ref={introRef} className="about-intro anim-fade-up">
            Leadsult Consulting is a leading business consulting firm committed to empowering
            organizations with strategic insights and solutions. We specialize in enhancing
            operational efficiency, driving growth, and maximizing profitability for businesses
            across diverse industries
          </p>

          <div ref={dividerRef} className="about-divider anim-fade anim-delay-2" />

          <div className="about-bottom">
            <div ref={imageRef} className="about-image-wrap anim-fade-left anim-delay-2">
              <img
                src="https://static.wixstatic.com/media/11062b_14dd1a6fcfd5441099cad1b0e3af0a92~mv2.jpg/v1/fill/w_600,h_800,al_c,q_85,usm_0.66_1.00_0.01,enc_auto/Team%20Meeting%20Discussion.jpg"
                alt="Team Meeting Discussion"
                className="about-image"
              />
            </div>
            <p ref={descRef} className="about-desc anim-fade-up anim-delay-3">
              Our team of experienced consultants is dedicated to delivering exceptional results
              by understanding your challenges and goals, crafting customized strategies, and
              implementing effective solutions that propel your business forward
            </p>
          </div>
        </div>

      </div>
    </section>
  )
}

export default About
