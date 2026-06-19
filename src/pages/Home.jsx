import Loader from '../components/Loader'
import Header from '../components/Header'
import PageSticky from '../components/PageSticky'
import LineBackground from '../components/LineBackground'
import Hero from '../components/Hero'
import MarqueeSection from '../components/MarqueeSection'
import About from '../components/About'
import Benefits from '../components/Benefits'
import Services from '../components/Services'
import Works from '../components/Works'
import Testimonials from '../components/Testimonials'
import FAQ from '../components/FAQ'
import CTA from '../components/CTA'
import Footer from '../components/Footer'

export default function Home() {
  return (
    <>
      <Loader />
      <Header />
      <div className="body-content">
        <PageSticky />
        <div className="page-content">
          <LineBackground />
          <Hero />
          <MarqueeSection />
          <About />
          <Benefits />
          <Services />
          <Works />
          <Testimonials />
          <FAQ />
          <CTA />
        </div>
      </div>
      <Footer />
    </>
  )
}
