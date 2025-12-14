import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import About from '../components/About'
import Verticals from '../components/Verticals'
import Services from '../components/Features' /* Features renamed to Services in content but file is Features */
import Methodology from '../components/Methodology'
import Trust from '../components/Trust'
import Contact from '../components/Contact'
import Footer from '../components/Footer'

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
