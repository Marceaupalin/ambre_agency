import Navbar from '../../components/Site/Navbar'
import Hero from '../../components/Site/Hero'
import About from '../../components/Site/About'
import Verticals from '../../components/Site/Verticals'
import Services from '../../components/Site/Features' /* Features renamed to Services in content but file is Features */
import Methodology from '../../components/Site/Methodology'
import Trust from '../../components/Site/Trust'
import Contact from '../../components/Site/Contact'
import Footer from '../../components/Site/Footer'

function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Verticals />
      <Services />
      <Methodology />
      <Trust />
      <Contact />
      <Footer />
    </>
  )
}

export default Home
