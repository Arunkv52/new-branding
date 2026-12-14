import Footer from '../layout/Footer'
import Herosection from '../layout/Herosection'
import Navbar from '../layout/Navbar'
import About from '../layout/About'
import Ourapproach from '../layout/Ourapproach'
import Industries from '../layout/Industries'
import Faqs from '../layout/Faqs'
import SplashCursor from '../ui/SplashCursor'
import Partner from '../layout/Partner'
import ScrollIndustry from '../layout/ScrollIndustry'

const Home = () => {
  return (
    <>
      <main>
        <SplashCursor
          rainbow={false}
          size={0.5}
          force={0.3}
          swirl={2}
          trail={1}
          clickSplash
          colorSpeed={1}
          intensity={1}
          momentum={1}
          shading={1}
          glow={0}
          quality='high'
          contained={false}
        />
        <Navbar />
        <Herosection />
        <Partner />
        <ScrollIndustry />
        <Ourapproach />
        <About />
        <Industries />
        <Faqs />
        <Footer />
      </main>
    </>
  )
}

export default Home
