import { useEffect, useRef } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import Navbar            from './components/Navbar'
import Hero              from './components/Hero'
import About             from './components/About'
import Experience        from './components/Experience'
import Projects          from './components/Projects'
import AnalyticsSection  from './components/AnalyticsSection'
import Skills            from './components/Skills'
import Certifications    from './components/Certifications'
import Achievements      from './components/Achievements'
import Education         from './components/Education'
import Contact           from './components/Contact'
import Footer            from './components/Footer'

/* ─── Scroll Progress Bar ─────────────────────────────── */
function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  })

  return (
    <motion.div
      className="scroll-progress"
      style={{ scaleX, width: '100%' }}
      aria-hidden="true"
    />
  )
}

/* ─── App ────────────────────────────────────────────── */
export default function App() {
  return (
    <>
      <ScrollProgress />
      <Navbar />

      <main>
        <Hero />
        <About />
        <Experience />
        <AnalyticsSection />
        <Projects />
        <Skills />
        <Certifications />
        <Achievements />
        <Education />
        <Contact />
      </main>

      <Footer />
    </>
  )
}
