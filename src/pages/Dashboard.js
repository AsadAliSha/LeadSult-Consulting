// import BusinessComp from '../components/BusinessComp'
import About from '../components/About'
import Clients from '../components/Clients'
import Testimonials from '../components/Testimonials'
import Contact from '../components/Contact'
import CollaborativeImage from '../components/CollaborativeImage'
import Footer from '../components/Footer'
import Hero from '../components/Hero'
// import IndustriesSection from '../components/IndustriesSection'
import Industries from '../components/Industries'
import Navbar from '../components/Navbar'
import OurNumbers from '../components/OurNumbers'
import Services from '../components/Services'
import Team from '../components/Team'
import WhyUs from '../components/WhyUs'
import '../styles/animations.css'
import '../styles/components/about.css'
import '../styles/components/hero.css'
import '../styles/components/industries.css'
import '../styles/components/ournumbers.css'
import '../styles/components/services.css'
import '../styles/components/clients.css'
import '../styles/components/testimonials.css'
import '../styles/components/contact.css'
import '../styles/components/collaborativeimage.css'
import '../styles/components/footer.css'
import '../styles/components/team.css'
import '../styles/components/whyus.css'

const Dashboard = () => {
  return (
    <div>
      <Navbar />
      <Hero />
      <About />
      <Services />
      <WhyUs />
      <OurNumbers />
      <Industries />
      <Team />
      <Clients />
      <Testimonials />
      <Contact />
      <CollaborativeImage />
      <Footer />
    </div>
  )
}

export default Dashboard
