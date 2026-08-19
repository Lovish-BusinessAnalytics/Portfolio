import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Sphere, Line } from '@react-three/drei'
import * as THREE from 'three'
import { motion } from 'framer-motion'
import { ArrowDown, Linkedin, Download, Briefcase, FolderOpen } from 'lucide-react'
import './Hero.css'

/* ─── 3D Financial Data Sphere ─────────────────────────── */
function DataNode({ position, size = 0.04, color = '#B8965A' }) {
  const ref = useRef()
  const speed = useMemo(() => Math.random() * 0.5 + 0.2, [])
  const offset = useMemo(() => Math.random() * Math.PI * 2, [])

  useFrame(({ clock }) => {
    if (ref.current) {
      ref.current.position.y = position[1] + Math.sin(clock.elapsedTime * speed + offset) * 0.08
    }
  })

  return (
    <mesh ref={ref} position={position}>
      <sphereGeometry args={[size, 8, 8]} />
      <meshBasicMaterial color={color} transparent opacity={0.85} />
    </mesh>
  )
}

function ConnectionLines({ nodes }) {
  const lines = useMemo(() => {
    const result = []
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const a = new THREE.Vector3(...nodes[i])
        const b = new THREE.Vector3(...nodes[j])
        if (a.distanceTo(b) < 0.9) {
          result.push([nodes[i], nodes[j]])
        }
      }
    }
    return result
  }, [nodes])

  return (
    <>
      {lines.map((pair, i) => (
        <Line
          key={i}
          points={pair}
          color="#B8965A"
          lineWidth={0.5}
          transparent
          opacity={0.15}
        />
      ))}
    </>
  )
}

function FinancialSphere() {
  const groupRef = useRef()

  // Generate nodes on sphere surface
  const nodes = useMemo(() => {
    const pts = []
    const n = 40
    for (let i = 0; i < n; i++) {
      const phi   = Math.acos(-1 + (2 * i) / n)
      const theta = Math.sqrt(n * Math.PI) * phi
      const r = 1.1
      pts.push([
        r * Math.cos(theta) * Math.sin(phi),
        r * Math.sin(theta) * Math.sin(phi),
        r * Math.cos(phi),
      ])
    }
    return pts
  }, [])

  useFrame(({ clock, mouse }) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = clock.elapsedTime * 0.12 + mouse.x * 0.3
      groupRef.current.rotation.x = Math.sin(clock.elapsedTime * 0.08) * 0.1 + mouse.y * 0.1
    }
  })

  return (
    <group ref={groupRef}>
      {/* Core sphere */}
      <Sphere args={[0.8, 48, 48]}>
        <meshStandardMaterial
          color="#0D1929"
          wireframe={false}
          transparent
          opacity={0.6}
          roughness={0.2}
          metalness={0.8}
        />
      </Sphere>

      {/* Wireframe shell */}
      <Sphere args={[0.82, 16, 16]}>
        <meshBasicMaterial
          color="#1A2A44"
          wireframe
          transparent
          opacity={0.4}
        />
      </Sphere>

      {/* Gold ring */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.1, 0.006, 8, 64]} />
        <meshBasicMaterial color="#B8965A" transparent opacity={0.4} />
      </mesh>

      {/* Tilted ring */}
      <mesh rotation={[Math.PI / 3, 0.4, 0]}>
        <torusGeometry args={[1.1, 0.004, 8, 64]} />
        <meshBasicMaterial color="#2A5CAA" transparent opacity={0.25} />
      </mesh>

      {/* Data nodes */}
      {nodes.map((pos, i) => (
        <DataNode
          key={i}
          position={pos}
          size={i % 5 === 0 ? 0.06 : 0.03}
          color={i % 7 === 0 ? '#D4AF6A' : i % 3 === 0 ? '#2A5CAA' : '#B8965A'}
        />
      ))}

      {/* Connection lines */}
      <ConnectionLines nodes={nodes} />
    </group>
  )
}

/* ─── Hero Component ────────────────────────────────────── */
const scrollTo = (id) => {
  const el = document.getElementById(id)
  if (el) el.scrollIntoView({ behavior: 'smooth' })
}

export default function Hero() {
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768

  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.12 } }
  }

  const itemVariants = {
    hidden:  { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } }
  }

  return (
    <section id="home" className="hero">
      {/* Background grid */}
      <div className="hero__grid" aria-hidden="true" />

      {/* Ambient orbs */}
      <div className="hero__orb hero__orb--gold"  aria-hidden="true" />
      <div className="hero__orb hero__orb--blue"  aria-hidden="true" />

      <div className="hero__inner">
        {/* Left: Text content */}
        <motion.div
          className="hero__content"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div variants={itemVariants} className="hero__eyebrow">
            <span className="badge badge-blue">MBA · Business Analytics &amp; Finance</span>
          </motion.div>

          <motion.h1 variants={itemVariants} className="hero__name font-display">
            Lovish<br />
            <span className="hero__name--gold">Sehgal</span>
          </motion.h1>

          <motion.div variants={itemVariants} className="hero__tagline-group">
            <div className="hero__tagline-item">
              <span className="hero__tagline-dot" />
              <span>Finance.</span>
            </div>
            <div className="hero__tagline-item">
              <span className="hero__tagline-dot hero__tagline-dot--blue" />
              <span>Analytics.</span>
            </div>
            <div className="hero__tagline-item">
              <span className="hero__tagline-dot" />
              <span>Strategy.</span>
            </div>
          </motion.div>

          <motion.p variants={itemVariants} className="hero__statement">
            Turning financial data into actionable business decisions.
          </motion.p>

          <motion.div variants={itemVariants} className="hero__ctas">
            <button
              className="btn btn-primary"
              onClick={() => scrollTo('experience')}
              id="hero-cta-experience"
            >
              <Briefcase size={15} />
              View Experience
            </button>
            <button
              className="btn btn-outline"
              onClick={() => scrollTo('projects')}
              id="hero-cta-projects"
            >
              <FolderOpen size={15} />
              Explore Projects
            </button>
            <a
              href="/Lovish_Resume.pdf"
              download
              className="btn btn-ghost"
              id="hero-cta-resume"
            >
              <Download size={15} />
              Resume
            </a>
            <a
              href="https://www.linkedin.com/in/lovish-sehgal-/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost"
              id="hero-cta-linkedin"
              aria-label="LinkedIn Profile"
            >
              <Linkedin size={15} />
              LinkedIn
            </a>
          </motion.div>

          {/* Metrics row */}
          <motion.div variants={itemVariants} className="hero__metrics">
            <div className="hero__metric">
              <span className="hero__metric-value">$32B</span>
              <span className="hero__metric-label">Debt portfolio analyzed</span>
            </div>
            <div className="hero__metric-divider" />
            <div className="hero__metric">
              <span className="hero__metric-value">180K+</span>
              <span className="hero__metric-label">Financial records</span>
            </div>
            <div className="hero__metric-divider" />
            <div className="hero__metric">
              <span className="hero__metric-value">8.90</span>
              <span className="hero__metric-label">MBA CGPA</span>
            </div>
          </motion.div>
        </motion.div>

        {/* Right: Portrait + 3D sphere */}
        <motion.div
          className="hero__visual"
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* 3D sphere */}
          {!isMobile && (
            <div className="hero__sphere" aria-hidden="true">
              <Canvas
                camera={{ position: [0, 0, 3], fov: 50 }}
                gl={{ antialias: true, alpha: true }}
                style={{ width: '100%', height: '100%' }}
              >
                <ambientLight intensity={0.4} />
                <pointLight position={[2, 2, 2]} intensity={1} color="#B8965A" />
                <pointLight position={[-2, -1, 1]} intensity={0.5} color="#2A5CAA" />
                <FinancialSphere />
              </Canvas>
            </div>
          )}

          {/* Portrait */}
          <motion.div
            className="hero__portrait-wrapper"
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.4 }}
          >
            <div className="hero__portrait-ring" aria-hidden="true" />
            <div className="hero__portrait-glow" aria-hidden="true" />
            <img
              src="/lovish_photo.jpeg"
              alt="Lovish Sehgal — MBA Business Analytics & Finance"
              className="hero__portrait"
              loading="eager"
            />
            <div className="hero__portrait-badge">
              <span className="hero__portrait-badge-text">National<br/>Champion</span>
              <div className="hero__portrait-badge-dot" />
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.button
        className="hero__scroll-indicator"
        onClick={() => scrollTo('about')}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5, duration: 0.6 }}
        aria-label="Scroll to About section"
      >
        <span className="hero__scroll-text">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ArrowDown size={16} />
        </motion.div>
      </motion.button>
    </section>
  )
}
