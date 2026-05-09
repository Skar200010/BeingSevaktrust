import Navbar from './components/Navbar'
import HeroSection from './sections/HeroSection'
import MissionTree from './sections/MissionTree'
import ImpactSection from './sections/ImpactSection'
import ProjectsCarousel from './sections/ProjectsCarousel'
import Testimonials from './sections/Testimonials'
import DonationCTA from './sections/DonationCTA'
import VolunteerSection from './sections/VolunteerSection'
import AboutSection from './sections/AboutSection'
import GallerySection from './sections/GallerySection'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <HeroSection />

      <AboutSection />

      <MissionTree />
      <ProjectsCarousel />
      <ImpactSection />
      <Testimonials />

      <DonationCTA />

      <GallerySection />

      <VolunteerSection />

      <Footer />
    </div>
  )
}

export default App
