import { MotionConfig } from 'framer-motion'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { Intro } from './components/Intro'
import { Navbar } from './components/Navbar'
import { Process } from './components/Process'
import { Projects } from './components/Projects'
import { Services } from './components/Services'
import { TechStack } from './components/TechStack'
import { WhyAventra } from './components/WhyAventra'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Navbar />
      <main id="main">
        <Hero />
        <Intro />
        <Services />
        <Projects />
        <WhyAventra />
        <TechStack />
        <Process />
        <Contact />
      </main>
      <Footer />
    </MotionConfig>
  )
}
